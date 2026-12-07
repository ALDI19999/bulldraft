# DEPLOY — BullDraft

## Wallet proyek (baru, khusus entri ini)

- **Deployer + keeper:** `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`
- Private key: hanya di `~/workspace/stocksmaxxing-kita/.secrets/deployer.json`
  (chmod 600, gitignored) dan GitHub Secret `KEEPER_KEY`.
  **TIDAK PERNAH ditampilkan di laporan/chat/commit.**
- Jaringan: Base Sepolia (chain id 84532), RPC `https://sepolia.base.org`.

## Status faucet

- Saldo awal: 0 ETH (dicek 8 Des 2026, Base Sepolia chain 84532).
- **Faucet PoW pk910 dicoba via API 8 Des: MENOLAK — `INVALID_CAPTCHA: captcha token missing`.**
  Faucet ini hidup (saldo ~9,26 ETH) tapi butuh captcha browser — tidak bisa via curl.
- Faucet lain (Coinbase / Alchemy / QuickNode / Google Cloud) semuanya butuh
  login browser + captcha/akun.
- **BUTUH BROWSER (parent/Boy):** buka salah satu faucet di atas, minta Sepolia ETH ke
  `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`. Butuh ±0,05 ETH untuk deploy + keeper seminggu.

## Kontrak

- Alamat kontrak: **`0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483`**
- TX deploy: `0x80be490c5b34385ef17fc3a6f62e886703a97ca229fee614a233878aca70dceb` (status 1, 8 Des 2026 ~03:57 WIB / 7 Des 20:57 UTC; biaya ~0,000046 ETH; owner = keeper = `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`)
- Basescan Sepolia: https://sepolia.basescan.org/address/0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483
- Keeper: alamat yang sama dengan deployer (bisa diubah via `setKeeper`).
- **Dideploy 8 Des 2026 oleh run pantau-juara** sesudah faucet terisi 0,0025 ETH (blocker R4 selesai). GitHub Secrets `CONTRACT_ADDRESS` + `KEEPER_KEY` sudah di-set; keeper cron 21:05 UTC siap jalan. Verifikasi source di Basescan masih TODO (butuh API key).

## App

- URL live: (isi sesudah deploy Netlify)
- Repo: https://github.com/aldyferdiansyah3-lang/bulldraft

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
