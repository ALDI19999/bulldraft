# PAKET LOOM H-2 — BullDraft (siap rekam satu take, ≤3 menit)

**Status paket: SIAP.** Semua shot di bawah sudah diverifikasi bekerja live
(kecuali yang ditandai — lihat catatan). Rekaman adalah tangan Boy.
**PENTING: shot draft (Shot 2) baru bisa jalan SESUDAH redeploy perbaikan
draft-lock (commit `0cccccd`) ter-deploy live + terverifikasi — lihat
"Pre-flight" di bawah. Jangan rekam Shot 2 sebelum itu.**

## Pre-flight (cek sebelum tekan Record)

1. **Redeploy sudah live?** Buka https://bulldraft.netlify.app — bundle harus
   `index-BMY9YhvF.js` (bukan `index-DdHwioTy.js`). Perintah redeploy (parent):
   `NETLIFY_AUTH_TOKEN=<PAT bulldraft-deploy> npx -y netlify-cli@27.23.1 deploy --prod --dir app/dist --no-build`
2. **Tombol Pick aktif?** Tanpa wallet pun tombol Pick harus sudah tidak greyed-out
   permanen (dulu mati total karena bug lock — sudah diperbaiki; verifikasi visual
   1× sesudah redeploy).
3. **Dompet Boy:** MetaMask di jaringan **Base Sepolia**, berisi sedikit Sepolia ETH
   untuk gas draft (biaya receh, <0,000001 ETH — tapi tanpa saldo, tx gagal).
   Bila dompet Boy kosong: parent kirim 0,001 ETH dari wallet proyek ke alamat
   Boy (butuh alamatnya), ATAU ganti Shot 2 dengan varian tanpa tx (lihat bawah).
4. **Tab siap dibuka:** (a) app, (b) repo `github.com/aldyferdiansyah3-lang/bulldraft/tree/main/data/prices`,
   (c) Basescan alamat kontrak (cek dari browser Boy — dari VM tidak bisa di-fetch).

## Shot list final (satu take, bahasa Inggris)

### Shot 1 — 0:00–0:15 · Hook (tampilkan app home)
**Terverifikasi live:** home 200, render penuh, 0 error, badge "Base Sepolia",
Week #2971, leaderboard default minggu #2972 berisi 1 peserta.
> "BullDraft is a fantasy stock draft on Base. Pick five stocks, ride the week,
> top the leaderboard. It costs zero dollars — no trading, no money, no token."

### Shot 2 — 0:15–0:50 · Demo draft (klik 5 ticker + kirim tx)
**Terverifikasi live:** tabel Universe 10 saham + harga settle Senin 7 Des
(NVDA $130.87, AAPL $349.46, TSLA $368.12, GOOGL $287.75, META $650.60,
MSFT $458.57, AMZN $255.26, AMD $428.69, NFLX $58.98, PLTR $177.56) —
cocok persis dengan `getPrices(2971)` on-chain. Tombol Pick + "Draft my squad"
**aktif sesudah redeploy fix** (sebelum fix: mati total — bug sudah diperbaiki
commit `0cccccd`, CI hijau).
> "Here is the universe — ten large caps, Nvidia to Palantir. I pick five,
> sign one transaction on Base Sepolia, and my squad is locked for the week.
> Drafting closes Monday 1:30 PM UTC, thirty minutes before the US market opens."
**Aksi di layar:** Connect wallet → klik 5 Pick (mis. NVDA, AAPL, TSLA, GOOGL,
META) → klik "Draft my squad (5/5)" → konfirmasi MetaMask → tunjukkan
"Draft sent" + "Your squad — week #2972" berisi 5 ticker.
**Varian tanpa tx (bila dompet Boy belum terisi gas):** klik 5 Pick, tunjukkan
tombol "Draft my squad (5/5)" aktif, lalu potong ke leaderboard dan katakan
"the test squad is already on the board — week #2972". Jangan pura-pura tx
terkirim bila tidak.

### Shot 3 — 0:50–1:35 · Scoring + leaderboard (tampilkan leaderboard + squad)
**Terverifikasi live:** leaderboard default minggu #2972 (1 peserta
0x3832…3bAb, +0.00%), pemilih minggu "Week #2971 · 0 squads" /
"Week #2972 · drafting · 1 squad", `settled(2971)=true` on-chain.
> "Every weekday at 9:05 PM UTC, a keeper fetches real closing prices and settles
> the week onchain. Your score is the average return of your five picks.
> The leaderboard is public — no wallet needed to view it. Weekends carry
> Friday's closes, so there's never a fake number or an unscored gap."
**Aksi di layar:** klik chip "Week #2971 · 0 squads" (tampilkan board kosong)
lalu kembali ke "Week #2972 · drafting · 1 squad" (tampilkan peserta).

### Shot 4 — 1:35–2:20 · Kenapa berbeda (tampilkan repo + snapshot JSON)
**Terverifikasi remote:** `data/prices/2026-12-07.json` +
`2026-12-07.settle.json` ada di main; README ada. Isi settle.json:
closes `[13087, 34946, 36812, 28775, 65060, 45857, 25526, 42869, 5898, 17756]`
sen — sama persis dengan on-chain.
> "Every price is committed as a snapshot in the repo, so any score can be audited.
> The keeper pulls from Stooq, Yahoo and Nasdaq in parallel — if one source hangs,
> the others still settle. And unlike most entries here, you can play BullDraft
> with zero dollars: it's a game, not a trade."
**Aksi di layar:** buka tab repo → `data/prices/` → buka `2026-12-07.settle.json`
→ tunjukkan angka closes.

### Shot 5 — 2:20–2:50 · Kontrak + track (tampilkan Basescan + README)
**Terverifikasi:** alamat kontrak `0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483`
(Base Sepolia), TX deploy `0x80be490c…` status 1, owner = keeper =
`0x38320A9F78f369aa310fD994A54f99aA17d23bAb`. Halaman Basescan sendiri
**belum terverifikasi dari VM** (proxy memblokir) — cek dari browser Boy saat
rekam; tautannya ada di footer app ("Contract: 0xdc20…4483").
> "The contract is BullDraft.sol on Base Sepolia — draft, settle, and read-only
> views, no funds held. This is our entry for the Programmable Stock Markets track:
> custom portfolios as market infrastructure."

### Shot 6 — 2:50–3:00 · Close
> "Links are below. Draft your five — see you on the board."

## Yang TIDAK boleh ada di video

- Jangan klaim traksi/pengguna yang tidak ada (leaderboard berisi 1 peserta tes —
  sebutkan apa adanya bila ditanya, jangan dibesar-besarkan).
- Jangan klaim rubrik/split hadiah (tidak diterbitkan resmi).
- Jangan tampilkan private key / seed / token apa pun di layar.
- Jangan sebut proyek orang lain (DraftStocks/HasanAsgap) — bukan entri kita.
