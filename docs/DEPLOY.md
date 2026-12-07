# DEPLOY — BullDraft

## Wallet proyek (baru, khusus entri ini)

- **Deployer + keeper:** `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`
- Private key: hanya di `~/workspace/stocksmaxxing-kita/.secrets/deployer.json`
  (chmod 600, gitignored) dan GitHub Secret `KEEPER_KEY`.
  **TIDAK PERNAH ditampilkan di laporan/chat/commit.**
- Jaringan: Base Sepolia (chain id 84532), RPC `https://sepolia.base.org`.

## Status faucet

- Saldo awal: 0 ETH (dicek 8 Des 2026).
- Faucet dicoba: (isi sesudah percobaan — Chainlink/QuickNode/Alchemy/Coinbase).
- Bila semua faucet tanpa-auth mentok → butuh browser (parent/Boy).

## Kontrak

- Alamat kontrak: (isi sesudah deploy)
- TX deploy: (isi sesudah deploy)
- Basescan Sepolia: https://sepolia.basescan.org/address/<alamat>
- Keeper: alamat yang sama dengan deployer (bisa diubah via `setKeeper`).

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
