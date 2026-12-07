# SUBMIT — BullDraft (Base Stocks Maxxing Season)

**Track:** Programmable Stock Markets ($20.000 Base pool)
**Deadline: 12 Des 2026 23:59 UTC = 13 Des 2026 06:59 WIB. Submit 12 Des (buffer 1 hari).**
**Entrant:** ALDI FERDIANSYAH — masaldie71@gmail.com (solo)

## Checklist submit (urut)

- [ ] Kontrak ter-deploy di Base Sepolia (butuh faucet — lihat docs/DEPLOY.md)
- [ ] Alamat kontrak terverifikasi di Basescan Sepolia (source verified)
- [ ] App live di Netlify + `VITE_CONTRACT_ADDRESS` di-set + smoke test (draft + leaderboard)
- [ ] Keeper GitHub Actions aktif + secrets terpasang (`CONTRACT_ADDRESS`, `KEEPER_KEY`)
- [ ] Video Loom direkam (naskah di bawah, ≤3 menit) — tangan Boy
- [ ] Video di-post di X tag `@buildonbase` — tangan Boy
- [ ] Submission form diisi (link post X + track + info lain) — parent
- [ ] Laporan pra-submit ke obrolan 🚀 — parent

**Form submit:** satu-satunya link form di halaman resmi adalah "Apply Now" →
Google Form `docs.google.com/forms/d/1zotYvkeAtDjR2MKk3qNxyNIAfJ_IPQtzTtjNhOAF8js/viewform`.
Belum terverifikasi apakah itu form submit atau form registrasi saja.
**Parent: konfirmasi via browser SEBELUM 11 Des.**

## Link (isi sesudah deploy)

- App live: (isi)
- Kontrak Base Sepolia: (isi) — Basescan: https://sepolia.basescan.org/address/(isi)
- Repo: https://github.com/aldyferdiansyah3-lang/bulldraft
- Video Loom: (isi)
- Post X: (isi)

## Naskah video Loom (≤3 menit, bahasa Inggris)

**0:00–0:15 — Hook (tampilkan app)**
"BullDraft is a fantasy stock draft on Base. Pick five stocks, ride the week,
top the leaderboard. It costs zero dollars — no trading, no money, no token."

**0:15–0:50 — Demo: draft (tampilkan form + klik 5 ticker + kirim tx)**
"Here is the universe — ten large caps, Nvidia to Palantir. I pick five,
sign one transaction on Base Sepolia, and my squad is locked for the week.
Drafting closes Monday 1:30 PM UTC, thirty minutes before the US market opens."

**0:50–1:35 — Demo: scoring + leaderboard (tampilkan leaderboard + portfolio)**
"Every weekday at 9:05 PM UTC, a keeper fetches real closing prices and settles
the week onchain. Your score is the average return of your five picks.
The leaderboard is public — no wallet needed to view it. Weekends carry
Friday's closes, so there's never a fake number or an unscored gap."

**1:35–2:20 — Kenapa ini berbeda (tampilkan repo + snapshot JSON)**
"Every price is committed as a snapshot in the repo, so any score can be audited.
The keeper pulls from Stooq, Yahoo and Nasdaq in parallel — if one source hangs,
the others still settle. And unlike most entries here, you can play BullDraft
with zero dollars: it's a game, not a trade."

**2:20–2:50 — Kontrak + track (tampilkan Basescan + README)**
"The contract is BullDraft.sol on Base Sepolia — draft, settle, and read-only
views, no funds held. This is our entry for the Programmable Stock Markets track:
custom portfolios as market infrastructure."

**2:50–3:00 — Close**
"Links are below. Draft your five — see you on the board."

## Draft post X (tangan Boy — tag @buildonbase WAJIB)

> 🐂 BullDraft is live on @base Sepolia!
>
> Fantasy stock draft: pick 5 stocks, $0 to play — no trading, no money, no token. Scores settle onchain daily.
>
> Built for @buildonbase Stocks Maxxing Season (Programmable Stock Markets).
>
> Try it: [APP URL]
> Repo: https://github.com/aldyferdiansyah3-lang/bulldraft

Lampirkan video Loom di post yang sama. Jaga post tetap terbit sampai pemenang diumumkan.

## Setup secrets keeper (parent — sekali saja, sesudah deploy)

```bash
cd ~/workspace/stocksmaxxing-kita
# KEEPER_KEY = private key deployer (dari .secrets/deployer.json — JANGAN tampilkan)
gh secret set KEEPER_KEY --repo aldyferdiansyah3-lang/bulldraft \
  --body "$(python3 -c "import json; print(json.load(open('.secrets/deployer.json'))['data'][0]['private_key'])")"
gh secret set CONTRACT_ADDRESS --repo aldyferdiansyah3-lang/bulldraft \
  --body "<alamat kontrak Sepolia>"
```

## Build-in-public (kejar award $6.000 juga)

Post X berkala tag `@buildonbase` sepanjang sisa season (8–12 Des): progress
build, screenshot leaderboard, snapshot harga. Voting rules award belum ditemukan
di halaman resmi — pantau X @buildonbase.
