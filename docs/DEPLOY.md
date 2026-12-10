# DEPLOY — BullDraft

## Wallet proyek (baru, khusus entri ini)

- **Deployer + keeper:** `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`
- Private key: hanya di `~/workspace/stocksmaxxing-kita/.secrets/deployer.json`
  (chmod 600, gitignored) dan GitHub Secret `KEEPER_KEY`.
  **TIDAK PERNAH ditampilkan di laporan/chat/commit.**
- Jaringan: Base Sepolia (chain id 84532), RPC `https://sepolia.base.org`.

## Status faucet (selesai 8 Des 2026)

- Google Cloud Sepolia faucet mengirim **0,05 ETH ke Ethereum Sepolia** (bukan Base
  Sepolia) — TX `0x217f6d37f56ec29932a4727fdf63126b8effb5ef5c985ab1d493438eee227d4c`.
- Dijembatani ke Base Sepolia via L1StandardBridge resmi
  (`0xfd0Bf71F60660E2f608ed56e1659C450eB113120`): 0,01 ETH dulu (test, TX
  `0x04eb194b0f970fb81cbcc634903e0d219252010f0640940714ed3542d4d38ea2`) lalu
  0,039 ETH (TX `0xda8181f2c50856fa15d73bb7f8eaedfca0eb186dcd5cfd95a0ac4c916dc22634`).
- **Saldo akhir Base Sepolia: 0,04898 ETH** (cukup untuk deploy + keeper seminggu).
  Faucet PoW pk910 menolak via API (`INVALID_CAPTCHA`) — tidak dipakai.

## Kontrak

- Alamat kontrak: **`0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483`**
- TX deploy: `0x80be490c5b34385ef17fc3a6f62e886703a97ca229fee614a233878aca70dceb` (status 1, 8 Des 2026 ~03:57 WIB / 7 Des 20:57 UTC; gas 3.200.446 × 0,006 gwei ≈ 0,0000192 ETH; owner = keeper = `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`)
- Basescan Sepolia: https://sepolia.basescan.org/address/0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483
- Keeper: alamat yang sama dengan deployer (bisa diubah via `setKeeper`).
- **Deploy dijalankan dari workspace ini via forge script** (artefak
  `broadcast/Deploy.s.sol/84532/run-1796677004664.json`) begitu bridge 0,01 ETH
  mendarat. Bytecode on-chain **cocok persis** dengan build lokal (commit 9cdb6df).
  Views terverifikasi live: `draftTargetWeek`=2972, `currentWeek`=2971,
  `getSquad`/`getPortfolio`/`leaderboard`/`getPrices` semua callable.
- **Keeper manual pertama (8 Des 2026 04:07 WIB / 7 Des 21:07 UTC):** harga Senin
  7 Des diambil live (Yahoo; Stooq 403 untuk NVDA, fallback jalan) →
  `settleWeek(2971, ...)` TX `0x1acefd755d1ec3909fde6888553d3a2d46e1749fec85980a2bdbab9cdfa3cd87`
  (status 1). `getPrices(2971)` on-chain = closes [13087, 34946, 36812, 28775,
  65060, 45857, 25526, 42869, 5898, 17756] sen, `settled`=true.
- **Test squad (week 2972):** `draftSquad([0,1,2,3,4])` = NVDA/AAPL/TSLA/GOOGL/META,
  TX `0xa2a4c5c69c3a3c8a89df776a273c8eddbbf30ef4e25ea6882514b4267aecdb20`
  (status 1). `leaderboard(2972, 10)` = [deployer, 0]. Snapshot harga
  `data/prices/2026-12-07.json` + `.settle.json` ter-commit di repo.
- GitHub Secrets `CONTRACT_ADDRESS` + `KEEPER_KEY` sudah di-set (8 Des 2026
  21:08 UTC); keeper cron 21:05 UTC siap jalan mulai 8 Des 21:05 UTC.
  **Perbaikan keeper 8 Des 04:1x WIB:** `settleWeek` revert bila minggu sudah
  di-settle — padahal game berjanji settle SETIAP hari kerja. Workflow kini
  memanggil `unsealWeek` dulu bila `settled==true`, lalu `settleWeek` lagi.
  Jalur re-settle harian sudah dibuktikan live: unseal TX
  `0xf44e11507d595dbdfc24cbd801995ae4c51f1bf9f198e1117e79fa04d03af523` +
  re-settle TX `0x5307eb5c908e57c6d6c1387c289e3035746c2f1c6def2a5f61ede6b4e9434ef1`
  (keduanya status 1; harga week 2971 tetap sama).
  Verifikasi source di Basescan masih TODO (butuh API key Etherscan/Basescan).

## App

- URL live/submit resmi: **https://bulldraft.vercel.app** (Vercel, lihat
  bagian Produksi Vercel di bawah). Netlify lama
  https://bulldraft.netlify.app (site ID
  `45303b41-3d01-4bef-88d0-1bf420de1ff2`, tim mas-aldie) hanya historis —
  jangan dipakai di post/form.
- `VITE_CONTRACT_ADDRESS` = `0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483`
  (ter-embed di bundle live `index-Bf2RiaWZ.js` — terverifikasi via curl).
- Deploy 8 Des 2026 ~04:0x WIB: build lokal + `netlify deploy --prod --dir app/dist
  --no-build`. **Catatan:** deploy pertama tanpa `--no-build` men-trigger build
  Netlify tanpa env var sehingga bundle live berisi alamat nol — selalu pakai
  `--no-build` sesudah build lokal, atau set env var di situs via API.
- **SSO login tim dimatikan** (`sso_login=false` via API) — situs sempat 401;
  sekarang publik (200).
- Smoke: home 200, bundle JS ter-load + parse OK, semua view kontrak yang
  dipakai app terverifikasi on-chain. **Render penuh di browser belum
  terverifikasi dari VM ini** (browser headless terblokir proxy egress) —
  parent cek sekali via browser live sebelum rekam Loom.
- **Leaderboard week picker (8 Des 2026, commit berikut):** leaderboard kini
  memuat minggu berjalan + minggu target draft, dan otomatis menampilkan
  minggu target (2972, 1 squad) bila minggu berjalan (2971) kosong — juri
  tidak lagi melihat board kosong. Picker manual di atas daftar; pilihan
  manual dipertahankan saat reload. Tidak ada perubahan kontrak/keeper.
- **PERBAIKAN DRAFT-LOCK (8 Des 2026, commit `0cccccd` — CELAH KRITIS):**
  `locked`/`lockTs` di app dibaca untuk `currentWeek` (2971, terkunci sejak
  Sen 7 Des 13:30 UTC) padahal `draftSquad()` menarget `draftTargetWeek`
  (2972, terbuka s/d Sen 14 Des 13:30 UTC). Akibat: tombol Pick + "Draft my
  squad" MATI TOTAL selama jendela submit 8–12 Des — juri DAN Boy tidak bisa
  draft via UI sama sekali (kontrak sendiri menerima draft — `isLocked(2972)`
  = false, terverifikasi on-chain). Fix: baca `isLocked`/`lockTimeForWeek`
  untuk minggu target; countdown tampil dalam hari bila >24 jam. Build hijau,
  Forge 18/18, CI hijau. **REDEPLOY BELUM JALAN (butuh PAT parent) — live
  masih bundle lama; verifikasi tombol Pick aktif sesudah redeploy.**
- Repo: https://github.com/ALDI19999/bulldraft

## Cara deploy (ulang)

```bash
export PATH="$HOME/.foundry/bin:$PATH"
cd ~/workspace/stocksmaxxing-kita
forge script script/Deploy.s.sol --rpc-url base-sepolia \
  --account bulldraft-deployer --sender 0x38320A9F78f369aa310fD994A54f99aA17d23bAb \
  --broadcast
```

Catatan: `--account bulldraft-deployer` memakai keystore Foundry lokal.
Bila keystore belum dibuat: `cast wallet import bulldraft-deployer --private-key <dari .secrets>`
lalu hapus jejak key dari history shell.

## Settle manual 8 Des 2026 (close) + redeploy tertahan kredit

- **Settle manual jalan 9 Des 2026 04:13 WIB / 8 Des 21:13 UTC** (GitHub Actions
  mati, akun utama tersuspend): closes 8 Des Yahoo semua ticker
  [12986, 35405, 36470, 28455, 66062, 47688, 25943, 41896, 5946, 18442] sen,
  prev Friday 4 Des cocok snapshot 7 Des. Week 2971 sudah settled → `unsealWeek`
  TX `0xdda7ab4e7a15a8ffc1ca982b389e883f42f35507e5e762aa853556ee4219849c` lalu
  `settleWeek` TX `0x7b0a128890e849fdd2e748711cb76aa1e2e977cc0b26e16dfb57bbee4a767158`
  (keduanya status 1). Verifikasi RPC: `settled(2971)=true`,
  `settledAt=1796764389` (8 Des 21:13:09 UTC), `getPrices(2971)` cocok snapshot
  `data/prices/2026-12-08.*`; leaderboard 2971 kosong, 2972 = [deployer, 0].
- **Perbaikan keeper:** satu kegagalan socket memasukkan sumber ke deadSources
  dan membuang cache yang sudah berhasil → semua harga carried basi. Kini cache
  tetap dipakai + retry 3x per sumber sebelum dinyatakan mati.
- **Redeploy Netlify TERTAHAN (bukan gagal bundle):** PAT segar dibuat
  (`bulldraft-deploy-2026-12-09`, kedaluwarsa 16 Des 2026), `netlify deploy
  --prod --dir app/dist --no-build` ditolak **403 "Account credit usage exceeded
  - new deploys are blocked until credits are added"** (tim mas-aldie Free).
  Live https://bulldraft.netlify.app tetap 200 bundle lama `index-qc0A2ng6.js`
  (footer masih `aldyferdiansyah3-lang/bulldraft`); dist lokal
  `index-DR2s6Kat.js` sudah berisi `ALDI19999/bulldraft` dan siap deploy begitu
  kredit kembali / tim di-upgrade (butuh keputusan+modal Boy, tidak dikeluarkan
  otomatis).

## Produksi Vercel (10 Des 2026 — jalur aman milik Boy)

- Netlify redeploy terblokir kredit (403) dan footer live tidak stabil/404;
  produksi dipindah ke Vercel tim Boy `acme-1160` (akun
  aldyferdiansyah3@gmail.com, Hobby, tanpa modal baru).
- Project `bulldraft` (`prj_OjblxjMm4Fj4SMqJdFu1rKxuVfSH`), deployment
  produksi `dpl_D8QDZsSM69txy6wuEJRFTgn9DZGE` READY, alias
  https://bulldraft.vercel.app + https://bulldraft-acme-1160.vercel.app.
- Source deploy dari `app/` lokal; `REPO_URL=https://github.com/ALDI19999/bulldraft`
  dan fallback kontrak Base Sepolia kini hardcoded agar build host tanpa
  env var tidak pernah menghasilkan app alamat-nol.
- URL submit resmi kini https://bulldraft.vercel.app. Netlify lama jangan
  dipakai di post/form sampai redeploy terverifikasi footer ALDI19999.
- **Audit 10 Des 2026 01:0x WIB:** judul tab live masih "app" — diperbaiki
  (title + meta description + OG/Twitter di `app/index.html`), build lokal
  hijau, deploy produksi Vercel baru `dpl_4RSRE3jjLxSgAPcMFiUu6sgBNMHs`
  READY, alias https://bulldraft.vercel.app 200 dengan judul
  "BullDraft — Fantasy Stock Draft on Base", bundle `index-D2sJ_Z88.js`
  berisi `ALDI19999/bulldraft` + alamat kontrak, tanpa repo lama.
  On-chain saat audit: currentWeek 2971 settled=true, draftTargetWeek 2972
  isLocked=false.

## Settle manual 9 Des 2026 (close) — 10 Des 07:58 WIB

- Keeper cron tidak jalan (snapshot 9 Des hilang, on-chain masih closes 8 Des).
  Harga 9 Des diambil live via `fetch-prices.mjs --date=2026-12-09`: Yahoo
  semua ticker asOf 2026-12-09 (Stooq 403), prev Friday 4 Des cocok persis
  snapshot sebelumnya, Nasdaq lag-1 mengonfirmasi closes 8 Des.
- Closes (sen): [13282, 35227, 34902, 28254, 65117, 45789, 25755, 43785,
  5994, 18841]; prev: [13881, 34587, 41065, 28539, 62570, 45000, 25452,
  45114, 5798, 17792]. Snapshot `data/prices/2026-12-09.*`.
- Week 2971 sudah settled → `unsealWeek` TX
  `0x79932995c0b628706e942e07771cc8ddc0395e0570b5e3890dfd4fb6b9bc66b0`
  (block 69712277, success) lalu `settleWeek` TX
  `0x16a42504ea789af37dba132c56deb6a6303636886b07e9f9532432c80a504b70`
  (block 69712281, success), ditandatangani kunci proyek keeper sah
  `0x38320A9F78f369aa310fD994A54f99aA17d23bAb` (Base Sepolia, testnet).
- Verifikasi RPC: `settled(2971)=true`, `settledAt=1796864325`
  (10 Des 2026 00:58:45 UTC / 07:58:45 WIB), `getPrices(2971)` cocok
  snapshot 9 Des persis; leaderboard 2971 kosong, 2972 = [deployer, 0];
  saldo keeper 0,048973 ETH.
