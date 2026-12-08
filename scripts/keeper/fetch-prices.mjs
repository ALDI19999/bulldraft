// Fetch daily closes for the BullDraft universe and write an auditable snapshot.
// Sources (in order): Stooq CSV (primary, free, no key) -> Yahoo chart API
// -> Nasdaq API (lags ~1 day) -> carry previous close (explicitly flagged).
// Pure Node (no deps). Writes data/prices/YYYY-MM-DD.json + .settle.json.
//
// Usage:
//   node scripts/keeper/fetch-prices.mjs [--date YYYY-MM-DD]
//   --date defaults to today (UTC). Previous Friday is computed automatically.
// Exit 0 on success (all 10 tickers resolved), 1 on failure.

import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TICKERS = ["NVDA", "AAPL", "TSLA", "GOOGL", "META", "MSFT", "AMZN", "AMD", "NFLX", "PLTR"];
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT_DIR = join(ROOT, "data", "prices");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);

function ymd(d) {
  return d.toISOString().slice(0, 10);
}
function prevFriday(from) {
  const d = new Date(from);
  do {
    d.setUTCDate(d.getUTCDate() - 1);
  } while (d.getUTCDay() !== 5);
  return d;
}
function isMarketDay(d) {
  const dow = d.getUTCDay();
  return dow >= 1 && dow <= 5; // Mon-Fri
}

const fetchWithTimeout = (url, opts = {}, ms = 15000) =>
  fetch(url, { ...opts, signal: AbortSignal.timeout(ms) });

const today = args.date ? new Date(args.date + "T12:00:00Z") : new Date();
const prevFridayDate = prevFriday(today);
const dateStr = ymd(today);
const prevStr = ymd(prevFridayDate);
const marketOpen = isMarketDay(today);

// --- Histories: each source returns Map(dateStr -> close) -------------------
async function fetchStooqHistory(symbol) {
  const url = `https://stooq.com/q/d/l/?s=${symbol.toLowerCase()}.us&i=d`;
  const res = await fetchWithTimeout(url, { headers: { "User-Agent": "BullDraft-keeper/1.0" } });
  if (!res.ok) throw new Error(`Stooq HTTP ${res.status}`);
  const lines = (await res.text()).trim().split("\n");
  const map = new Map();
  for (let i = 1; i < lines.length; i++) {
    const [date, , , , close] = lines[i].split(",");
    const c = parseFloat(close);
    if (date && Number.isFinite(c) && c > 0) map.set(date, c);
  }
  if (map.size === 0) throw new Error("Stooq empty");
  return map;
}

async function fetchYahooHistory(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=1mo&interval=1d`;
  const res = await fetchWithTimeout(url, { headers: { "User-Agent": "Mozilla/5.0 BullDraft-keeper/1.0" } });
  if (!res.ok) throw new Error(`Yahoo HTTP ${res.status}`);
  const j = await res.json();
  const r = j?.chart?.result?.[0];
  const closes = r?.indicators?.quote?.[0]?.close;
  const stamps = r?.timestamp;
  if (!closes || !stamps) throw new Error("Yahoo bad payload");
  const map = new Map();
  for (let i = 0; i < closes.length; i++) {
    if (Number.isFinite(closes[i]) && closes[i] > 0) {
      map.set(new Date(stamps[i] * 1000).toISOString().slice(0, 10), closes[i]);
    }
  }
  if (map.size === 0) throw new Error("Yahoo empty");
  return map;
}

async function fetchNasdaqHistory(symbol) {
  const url =
    `https://api.nasdaq.com/api/quote/${symbol}/historical?assetclass=stocks&fromdate=2000-01-01&todate=${dateStr}`;
  const res = await fetchWithTimeout(url, {
    headers: { "User-Agent": "Mozilla/5.0 BullDraft-keeper/1.0", Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Nasdaq HTTP ${res.status}`);
  const j = await res.json();
  const rows = j?.data?.tradesTable?.rows;
  if (!Array.isArray(rows) || rows.length === 0) throw new Error("Nasdaq no rows");
  const map = new Map();
  for (const row of rows) {
    const close = parseFloat(String(row.close).replace(/[$,]/g, ""));
    if (Number.isFinite(close) && close > 0) {
      // Nasdaq dates look like "12/04/2026" — normalize to ISO.
      const parts = String(row.date).split("/");
      const iso = parts.length === 3 ? `${parts[2]}-${parts[0].padStart(2, "0")}-${parts[1].padStart(2, "0")}` : row.date;
      map.set(iso, close);
    }
  }
  if (map.size === 0) throw new Error("Nasdaq empty");
  return map;
}

/// Pick the close for `target` from a history map: exact date, else latest date <= target.
function pickFromHistory(map, target) {
  if (map.has(target)) return { close: map.get(target), asOf: target };
  let best = null;
  for (const d of map.keys()) {
    if (d <= target && (best === null || d > best)) best = d;
  }
  if (best === null) return null;
  return { close: map.get(best), asOf: best };
}

function carryClose(symbol) {
  for (let back = 1; back <= 10; back++) {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - back);
    const p = join(OUT_DIR, `${ymd(d)}.json`);
    if (!existsSync(p)) continue;
    try {
      const snap = JSON.parse(readFileSync(p, "utf8"));
      const entry = snap.prices?.[symbol];
      if (entry && entry.close > 0) return { close: entry.close, asOf: snap.date };
    } catch {
      // ignore corrupt snapshot, keep walking back
    }
  }
  return null;
}

const historyCache = new Map(); // `${source}:${symbol}` -> Map
const deadSources = new Set(); // sources that failed once this run — skip them after
/// Race all sources in parallel (each with its own timeout) and take the
/// highest-priority success. A hung source (Stooq times out from some networks)
/// must never block the others.
async function resolveClose(symbol, target) {
  const sources = [
    ["stooq", fetchStooqHistory],
    ["yahoo", fetchYahooHistory],
    ["nasdaq", fetchNasdaqHistory],
  ];
  const attempts = sources.map(async ([name, fn]) => {
    const key = `${name}:${symbol}`;
    // A cached history stays usable even if a later symbol's fetch failed:
    // one flaky socket must not discard data already fetched this run.
    if (deadSources.has(name) && !historyCache.has(key)) return null;
    try {
      if (!historyCache.has(key)) {
        // Retry transient socket failures before declaring a source dead.
        let lastErr;
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            historyCache.set(key, await fn(symbol));
            lastErr = null;
            break;
          } catch (e) {
            lastErr = e;
          }
        }
        if (lastErr) throw lastErr;
      }
      const picked = pickFromHistory(historyCache.get(key), target);
      if (picked) return { symbol, close: picked.close, source: name, asOf: picked.asOf };
      console.warn(`  ${symbol}: ${name} has no data <= ${target}`);
      return null;
    } catch (e) {
      console.warn(`  ${symbol}: ${name} failed (${e.message})`);
      deadSources.add(name);
      return null;
    }
  });
  const results = await Promise.all(attempts);
  for (const r of results) if (r) return r; // priority order: stooq > yahoo > nasdaq
  const carried = carryClose(symbol);
  if (carried) return { symbol, close: carried.close, source: "carried", asOf: carried.asOf };
  throw new Error(`${symbol}: all sources failed for ${target}`);
}

async function main() {
  console.log(`BullDraft keeper — ${dateStr} (prev Friday ${prevStr}, market ${marketOpen ? "OPEN" : "CLOSED"})`);
  mkdirSync(OUT_DIR, { recursive: true });

  // Baseline first: previous Friday closes (latest trading day <= Friday).
  const prevCloses = {};
  const prevMeta = {};
  for (const t of TICKERS) {
    const r = await resolveClose(t, prevStr);
    prevCloses[t] = r.close;
    prevMeta[t] = r;
    console.log(`  ${t} prev Fri: $${r.close} (${r.source}, ${r.asOf})`);
  }

  const prices = {};
  if (!marketOpen) {
    console.log("Weekend: carrying Friday closes, no onchain settle.");
    for (const t of TICKERS) {
      prices[t] = { close: prevCloses[t], source: "carried-weekend", asOf: prevMeta[t].asOf };
    }
  } else {
    for (const t of TICKERS) {
      const r = await resolveClose(t, dateStr);
      prices[t] = { close: r.close, source: r.source, asOf: r.asOf };
      console.log(`  ${t}: $${r.close} (${r.source}, ${r.asOf})`);
    }
  }

  for (const t of TICKERS) {
    if (!prices[t] || !(prices[t].close > 0) || !prevCloses[t] || !(prevCloses[t] > 0)) {
      throw new Error(`Validation failed for ${t}`);
    }
  }

  const toCents = (v) => Math.round(v * 100);
  const snapshot = {
    date: dateStr,
    prevFriday: prevStr,
    marketOpen,
    weekId: Math.floor((Math.floor(today.getTime() / 86400000) + 3) / 7),
    prices,
    prevCloses: Object.fromEntries(TICKERS.map((t) => [t, prevCloses[t]])),
    prevClosesMeta: prevMeta,
    note: marketOpen
      ? "Daily settle snapshot. Sources per ticker; 'carried' means all live sources failed and the last known close was reused."
      : "Weekend carry: Friday closes reused, no onchain settle.",
  };
  const settle = {
    date: dateStr,
    weekId: snapshot.weekId,
    closes: TICKERS.map((t) => toCents(prices[t].close)),
    prevCloses: TICKERS.map((t) => toCents(prevCloses[t])),
    tickers: TICKERS,
  };
  writeFileSync(join(OUT_DIR, `${dateStr}.json`), JSON.stringify(snapshot, null, 2) + "\n");
  writeFileSync(join(OUT_DIR, `${dateStr}.settle.json`), JSON.stringify(settle, null, 2) + "\n");
  console.log(`Wrote data/prices/${dateStr}.json + .settle.json`);
  console.log(`Closes (cents): [${settle.closes.join(", ")}]`);
  console.log(`Prev   (cents): [${settle.prevCloses.join(", ")}]`);
}

main().catch((e) => {
  console.error("KEEPER FAILED:", e.message);
  process.exit(1);
});
