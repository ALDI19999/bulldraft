import { createPublicClient, createWalletClient, custom, http } from "viem";
import { baseSepolia } from "viem/chains";

// Deployed Base Sepolia contract (docs/DEPLOY.md). Hardcoded fallback so a
// host build without VITE_CONTRACT_ADDRESS can never ship a dead zero-address app.
export const CONTRACT_ADDRESS = (import.meta.env.VITE_CONTRACT_ADDRESS ??
  "0xdc20ca86EC95A47457Dfe5582c1aE5Cd3B0A4483") as `0x${string}`;

export const TICKERS = ["NVDA", "AAPL", "TSLA", "GOOGL", "META", "MSFT", "AMZN", "AMD", "NFLX", "PLTR"];
export const RPC_URL = "https://sepolia.base.org";
export const REPO_URL = "https://github.com/ALDI19999/bulldraft";

export const ABI = [
  { name: "tickers", type: "function", stateMutability: "view", inputs: [{ type: "uint8" }], outputs: [{ type: "bytes32" }] },
  { name: "currentWeek", type: "function", stateMutability: "view", inputs: [], outputs: [{ type: "uint16" }] },
  { name: "draftTargetWeek", type: "function", stateMutability: "view", inputs: [], outputs: [{ type: "uint16" }] },
  { name: "lockTimeForWeek", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "uint256" }] },
  { name: "isLocked", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "bool" }] },
  { name: "draftSquad", type: "function", stateMutability: "nonpayable", inputs: [{ name: "picks", type: "uint8[5]" }], outputs: [] },
  { name: "getSquad", type: "function", stateMutability: "view", inputs: [{ type: "address" }, { type: "uint16" }], outputs: [{ type: "uint8[5]" }, { type: "bool" }, { type: "int256" }, { type: "bool" }] },
  { name: "getPortfolio", type: "function", stateMutability: "view", inputs: [{ type: "address" }, { type: "uint16" }], outputs: [{ type: "bytes32[5]" }, { type: "int256[5]" }, { type: "int256" }, { type: "bool" }] },
  { name: "leaderboard", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }, { type: "uint256" }], outputs: [{ type: "address[]" }, { type: "int256[]" }] },
  { name: "getPrices", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "int256[10]" }, { type: "int256[10]" }, { type: "bool" }] },
  { name: "settled", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "bool" }] },
  { name: "settledAt", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "uint256" }] },
  { name: "participants", type: "function", stateMutability: "view", inputs: [{ type: "uint16" }], outputs: [{ type: "address[]" }] },
] as const;

export const publicClient = createPublicClient({
  chain: baseSepolia,
  transport: http(RPC_URL),
});

export function getWalletClient(account: `0x${string}`) {
  return createWalletClient({
    account,
    chain: baseSepolia,
    transport: custom((window as unknown as { ethereum: unknown }).ethereum as never),
  });
}

export const isDeployed = CONTRACT_ADDRESS !== "0x0000000000000000000000000000000000000000";

export function shortAddr(a: string) {
  return `${a.slice(0, 6)}…${a.slice(-4)}`;
}

export function fmtUsd(cents: bigint | number) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export function fmtBps(bps: bigint | number) {
  const v = Number(bps) / 100;
  return `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`;
}
