# BullDraft — Fantasy Stock Draft on Base

**Base Stocks Maxxing Season** · Track: **Programmable Stock Markets** · Built during the Quest Period (5 Nov – 12 Dec 2026)

Draft 5 stocks. Watch them move. Climb the leaderboard. **$0 to play — no trading, no money, no token.**

## How it works

1. **Draft** — Pick any 5 tickers from a 10-stock universe
   (NVDA, AAPL, TSLA, GOOGL, META, MSFT, AMZN, AMD, NFLX, PLTR).
   Drafting for a week closes Monday 13:30 UTC (30 min before the US market opens);
   after that, drafts target next week.
2. **Settle** — Every weekday at 21:05 UTC (after market close) a keeper fetches
   real closing prices and settles the week onchain. Scores are the average
   % return of your 5 picks, in basis points.
3. **Weekend** — Markets are closed, so Friday's closes are carried explicitly
   (no fake data, no unscored gap).
4. **Leaderboard** — Public, read-only, no wallet needed to view.

## Contracts

- `src/BullDraft.sol` — draft, settle, views (`getSquad`, `getPortfolio`,
  `participants`, `leaderboard`, `getPrices`). No funds held, no payable functions.
- Network: **Base Sepolia** (testnet is explicitly not judged less favorably —
  Official Rules §5).
- Deployer/keeper wallet: fresh project wallet, address in `docs/DEPLOY.md`.
  Private key is never committed.

## Keeper (price oracle)

`scripts/keeper/fetch-prices.mjs` (pure Node, no deps) fetches closes from
**Stooq → Yahoo → Nasdaq → carry**, validates all 10 tickers, and writes an
auditable snapshot to `data/prices/YYYY-MM-DD.json` (+ `.settle.json` with the
exact onchain args). GitHub Actions (`.github/workflows/keeper.yml`) runs it
daily at 21:05 UTC and settles onchain on market days.

Why Stooq first: Yahoo rate-limits GitHub runner IPs (HTTP 429) and Nasdaq lags
~1 day — the layered fallback handles both.

## App

`app/` — Vite + React + viem. Draft from your wallet (MetaMask), view the live
leaderboard and daily prices without connecting.

```bash
cd app && npm install && npm run dev
```

## Tests

```bash
forge test   # 18 tests: drafting, lock boundary, settlement math,
             # leaderboard order, views, access control, weekend carry
```

## Deploy

```bash
forge script script/Deploy.s.sol --rpc-url base-sepolia --broadcast
```

## Disclaimer

BullDraft is a fantasy game. Scores are points, not money. It is not a security,
not investment advice, and confers no rights in any underlying public company.
It does not enable trading of any kind.

## Links

- **Live app: https://bulldraft.vercel.app**
- **Contract (Base Sepolia): [`0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483`](https://sepolia.basescan.org/address/0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483)**
- Repo: https://github.com/ALDI19999/bulldraft
- Competition: https://www.base.org/stocksmaxxing
- Rules: https://www.base.org/stocksmaxxing/rules
- Bedah (Indonesian, in-depth): [docs/BEDAH.md](docs/BEDAH.md)
