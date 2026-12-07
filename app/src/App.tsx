import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ABI,
  CONTRACT_ADDRESS,
  REPO_URL,
  TICKERS,
  fmtBps,
  fmtUsd,
  getWalletClient,
  isDeployed,
  publicClient,
  shortAddr,
} from "./lib/contract";

type Prices = { closes: bigint[]; prev: bigint[]; settled: boolean };

async function read<T>(functionName: string, args: unknown[] = []): Promise<T> {
  return publicClient.readContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: functionName as never,
    args: args as never,
  }) as Promise<T>;
}

export default function App() {
  const [week, setWeek] = useState<number | null>(null);
  const [targetWeek, setTargetWeek] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [lockTs, setLockTs] = useState<number | null>(null);
  const [prices, setPrices] = useState<Prices | null>(null);
  const [board, setBoard] = useState<{ user: string; score: bigint }[]>([]);
  const [targetBoard, setTargetBoard] = useState<{ user: string; score: bigint }[]>([]);
  // Week shown in the leaderboard card. null = auto: current week, unless it is
  // empty while the draft-target week already has squads — then show that week
  // so a judge landing on the app sees the participants instead of an empty board.
  const [viewWeek, setViewWeek] = useState<number | null>(null);
  const pickedWeekRef = useRef<number | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [myScore, setMyScore] = useState<bigint | null>(null);
  const [myPicks, setMyPicks] = useState<number[] | null>(null);
  const [tx, setTx] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);

  const load = useCallback(async () => {
    if (!isDeployed) return;
    try {
      const w = await read<number>("currentWeek");
      const tw = await read<number>("draftTargetWeek");
      // FIX (H-2, 8 Des): the draft targets week `tw`, NOT the current week.
      // Reading isLocked/lockTimeForWeek for `w` kept Pick + Draft disabled
      // for the whole week after the current week's Monday lock, even though
      // draftSquad() for the target week is open onchain until Mon 13:30 UTC.
      const isL = await read<boolean>("isLocked", [tw]);
      const lt = await read<bigint>("lockTimeForWeek", [tw]);
      setWeek(w);
      setTargetWeek(tw);
      setLocked(isL);
      setLockTs(Number(lt) * 1000);
      const [closes, prev, settled] = await read<[bigint[], bigint[], boolean]>("getPrices", [w]);
      setPrices({ closes, prev, settled });
      const [users, scores] = await read<[string[], bigint[]]>("leaderboard", [w, 10]);
      setBoard(users.map((u, i) => ({ user: u, score: scores[i] })));
      const [tUsers, tScores] = await read<[string[], bigint[]]>("leaderboard", [tw, 10]);
      setTargetBoard(tUsers.map((u, i) => ({ user: u, score: tScores[i] })));
      // Auto-pick the week to display; a manual picker choice (ref) always wins.
      setViewWeek(pickedWeekRef.current ?? (users.length === 0 && tUsers.length > 0 ? tw : w));
      if (account) {
        const [picks, has, score] = await read<[number[], boolean, bigint, boolean]>("getSquad", [account, tw]);
        setMyPicks(has ? picks.map(Number) : null);
        setMyScore(has ? score : null);
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    }
  }, [account]);

  useEffect(() => {
    load();
  }, [load]);

  const connect = async () => {
    const eth = (window as unknown as { ethereum?: { request: (a: unknown) => Promise<string[]> } }).ethereum;
    if (!eth) {
      setErr("No wallet found — install MetaMask and switch to Base Sepolia.");
      return;
    }
    try {
      const [addr] = await eth.request({ method: "eth_requestAccounts" });
      setAccount(addr);
      setErr(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message.slice(0, 300) : String(e));
    }
  };

  const toggle = (i: number) => {
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : s.length < 5 ? [...s, i] : s));
  };

  const pickWeek = (wk: number) => {
    pickedWeekRef.current = wk;
    setViewWeek(wk);
  };

  // Board actually displayed: the picked week's board (defaults to current week).
  const shownBoard = viewWeek === targetWeek ? targetBoard : board;

  const draft = async () => {
    if (!account || selected.length !== 5) return;
    setBusy(true);
    setErr(null);
    setTx(null);
    try {
      const wallet = getWalletClient(account as `0x${string}`);
      const hash = await wallet.writeContract({
        address: CONTRACT_ADDRESS,
        abi: ABI,
        functionName: "draftSquad",
        args: [selected as unknown as [number, number, number, number, number]],
      });
      setTx(hash);
      setMyPicks([...selected]);
      setTimeout(load, 4000);
    } catch (e) {
      setErr(e instanceof Error ? e.message.slice(0, 300) : String(e));
    } finally {
      setBusy(false);
    }
  };

  const lockCountdown = useMemo(() => {
    if (!lockTs) return "—";
    const ms = lockTs - now;
    if (ms <= 0) return "locked — drafting targets next week";
    const d = Math.floor(ms / 86_400_000);
    const h = Math.floor((ms % 86_400_000) / 3_600_000);
    const m = Math.floor((ms % 3_600_000) / 60_000);
    return d > 0 ? `${d}d ${h}h ${m}m to lock` : `${h}h ${m}m to lock`;
  }, [lockTs, now]);

  const change = (i: number) => {
    if (!prices || !prices.settled) return null;
    const c = Number(prices.closes[i]);
    const p = Number(prices.prev[i]);
    if (!p) return null;
    return ((c - p) / p) * 100;
  };

  return (
    <div className="page">
      <header>
        <div>
          <h1>🐂 BullDraft</h1>
          <p className="sub">Fantasy stock draft on Base — pick 5 stocks, ride the week, top the board.</p>
        </div>
        <div className="badges">
          <span className="badge">Base Sepolia</span>
          <span className="badge">Week #{week ?? "—"}</span>
          <span className="badge">{locked ? "🔒 Locked" : `⏳ ${lockCountdown}`}</span>
        </div>
      </header>

      {!isDeployed && (
        <div className="notice">
          Smart contract deploys soon — the draft board opens the moment it lands on Base Sepolia.
          Track progress on <a href={REPO_URL}>GitHub</a>.
        </div>
      )}
      {err && <div className="error">{err}</div>}

      <section className="card">
        <h2>Universe — 10 stocks</h2>
        <p className="muted">
          Scores are average % returns vs last Friday&rsquo;s close, settled onchain every weekday 21:05 UTC.
          {prices?.settled ? " Prices below are the latest settle." : " No settle yet this week — prices appear after the first keeper run."}
        </p>
        <table>
          <thead>
            <tr><th>#</th><th>Ticker</th><th>Close</th><th>Prev Fri</th><th>Change</th><th>Draft</th></tr>
          </thead>
          <tbody>
            {TICKERS.map((t, i) => {
              const ch = change(i);
              return (
                <tr key={t} className={selected.includes(i) ? "picked" : ""}>
                  <td>{i + 1}</td>
                  <td><strong>{t}</strong></td>
                  <td>{prices?.settled ? fmtUsd(prices.closes[i]) : "—"}</td>
                  <td>{prices?.settled ? fmtUsd(prices.prev[i]) : "—"}</td>
                  <td className={ch === null ? "" : ch >= 0 ? "up" : "down"}>
                    {ch === null ? "—" : `${ch >= 0 ? "+" : ""}${ch.toFixed(2)}%`}
                  </td>
                  <td>
                    <button
                      className={selected.includes(i) ? "btn-picked" : ""}
                      onClick={() => toggle(i)}
                      disabled={!isDeployed || locked}
                    >
                      {selected.includes(i) ? "✓ Picked" : "Pick"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <div className="grid">
        <section className="card">
          <h2>Your squad — week #{targetWeek ?? "—"}</h2>
          {myPicks ? (
            <>
              <p className="picks">{myPicks.map((i) => TICKERS[i]).join(" · ")}</p>
              <p className="score">Score: <strong>{myScore !== null ? fmtBps(myScore) : "—"}</strong></p>
            </>
          ) : (
            <p className="muted">No squad yet for this week. Pick 5 tickers above.</p>
          )}
          <div className="actions">
            {!account ? (
              <button onClick={connect} disabled={!isDeployed}>Connect wallet</button>
            ) : (
              <button onClick={draft} disabled={!isDeployed || selected.length !== 5 || busy || locked}>
                {busy ? "Drafting…" : locked ? "Locked — next week" : `Draft my squad (${selected.length}/5)`}
              </button>
            )}
            {account && <span className="muted">{shortAddr(account)}</span>}
          </div>
          {tx && (
            <p className="muted">
              Draft sent: <a href={`https://sepolia.basescan.org/tx/${tx}`}>{shortAddr(tx)}</a>
            </p>
          )}
          <p className="muted small">
            Drafting is free except testnet gas. Drafting for a week closes Monday 13:30 UTC;
            after that, drafts target next week. You can re-draft before the lock.
          </p>
        </section>

        <section className="card">
          <h2>Leaderboard — week #{viewWeek ?? week ?? "—"}</h2>
          {targetWeek !== null && week !== null && targetWeek !== week && (
            <div className="week-picker">
              <button
                className={viewWeek === week ? "chip chip-on" : "chip"}
                onClick={() => pickWeek(week)}
              >
                Week #{week} · {board.length} {board.length === 1 ? "squad" : "squads"}
              </button>
              <button
                className={viewWeek === targetWeek ? "chip chip-on" : "chip"}
                onClick={() => pickWeek(targetWeek)}
              >
                Week #{targetWeek} · drafting · {targetBoard.length} {targetBoard.length === 1 ? "squad" : "squads"}
              </button>
            </div>
          )}
          {shownBoard.length === 0 ? (
            <p className="muted">No squads yet in week #{viewWeek ?? week ?? "—"}. Be the first.</p>
          ) : (
            <ol className="board">
              {shownBoard.map((row, i) => (
                <li key={row.user} className={row.user.toLowerCase() === account?.toLowerCase() ? "me" : ""}>
                  <span className="rank">#{i + 1}</span>
                  <span className="addr">{shortAddr(row.user)}</span>
                  <span className={Number(row.score) >= 0 ? "up" : "down"}>{fmtBps(row.score)}</span>
                </li>
              ))}
            </ol>
          )}
          <p className="muted small">
            Scores settle onchain daily. Weekend: Friday&rsquo;s closes are carried — no fake data.
          </p>
        </section>
      </div>

      <section className="card">
        <h2>How it works</h2>
        <ol className="steps">
          <li><strong>Draft</strong> — pick any 5 of the 10 stocks before Monday 13:30 UTC.</li>
          <li><strong>Settle</strong> — a keeper fetches real closes (Stooq → Yahoo → Nasdaq) and settles every weekday 21:05 UTC. Every price is committed as a snapshot in the repo.</li>
          <li><strong>Win</strong> — highest average return takes the week. Fantasy points only — no money, no trading, no token.</li>
        </ol>
        <p className="muted small">
          Contract: {isDeployed ? <a href={`https://sepolia.basescan.org/address/${CONTRACT_ADDRESS}`}>{shortAddr(CONTRACT_ADDRESS)}</a> : "deploying soon"} ·{" "}
          <a href={`${REPO_URL}/tree/main/data/prices`}>Price snapshots</a> ·{" "}
          <a href={REPO_URL}>Source code</a>
        </p>
        <p className="muted small">
          Disclaimer: BullDraft is a fantasy game. Scores are points, not money. It is not a security,
          not investment advice, and confers no rights in any underlying public company.
          Built for Base Stocks Maxxing Season (Programmable Stock Markets track).
        </p>
      </section>
    </div>
  );
}
