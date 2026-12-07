#!/usr/bin/env bash
# BullDraft local E2E on Anvil: deploy -> draft 3 squads -> settle with real
# snapshot prices -> leaderboard + portfolios. Exits non-zero on any failure.
set -euo pipefail
export PATH="$HOME/.foundry/bin:$PATH"
cd ~/workspace/stocksmaxxing-kita

RPC=http://127.0.0.1:8546
DEPLOYER=0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
DEPLOY_KEY=0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
ALICE_KEY=0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
BOB_KEY=0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
CAROL_KEY=0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6
ALICE=0x70997970C51812dc3A010C7d01b50e0d17dc79C8
BOB=0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
CAROL=0x90F79bf6EB2c4f870365E785982E1F101E93b906

ADDR=$(forge create src/BullDraft.sol:BullDraft --rpc-url "$RPC" \
  --private-key "$DEPLOY_KEY" --gas-limit 5000000 --broadcast \
  --constructor-args "$DEPLOYER" 2>&1 | grep -o "Deployed to: 0x[a-fA-F0-9]\{40\}" | grep -o "0x[a-fA-F0-9]\{40\}")
echo "CONTRACT=$ADDR"
echo "codesize: $(cast codesize "$ADDR" --rpc-url "$RPC")"
echo "week: $(cast call "$ADDR" 'currentWeek()' --rpc-url "$RPC")"
# Drafts after the Monday 13:30 UTC lock target NEXT week — read it, don't assume.
TARGET=$(cast call "$ADDR" 'draftTargetWeek()' --rpc-url "$RPC")
echo "draft target week: $TARGET"

draft() { # key picks who
  local status
  status=$(cast send "$ADDR" "draftSquad(uint8[5])" "$2" --rpc-url "$RPC" --private-key "$1" --json 2>/dev/null | python3 -c "import json,sys; print(json.load(sys.stdin)['status'])")
  echo "$3 draft: $status"
  [ "$status" = "0x1" ] || exit 1
}
draft "$ALICE_KEY" "[0,1,2,3,4]" alice
draft "$BOB_KEY" "[5,6,7,8,9]" bob
draft "$CAROL_KEY" "[2,6,0,1,3]" carol

SETTLE=$(cast send "$ADDR" "settleWeek(uint16,int256[10],int256[10])" "$TARGET" \
  "[12937,34845,36689,28855,65063,45320,25474,42493,5897,17621]" \
  "[13881,34587,41065,28539,62570,45000,25452,45114,5798,17792]" \
  --rpc-url "$RPC" --private-key "$DEPLOY_KEY" --json 2>/dev/null | python3 -c "import json,sys; print(json.load(sys.stdin)['status'])")
echo "settle week $TARGET: $SETTLE"
[ "$SETTLE" = "0x1" ] || exit 1

echo "--- leaderboard ---"
cast call "$ADDR" "leaderboard(uint16,uint256)(address[],int256[])" "$TARGET" 10 --rpc-url "$RPC"
echo "--- scores alice/bob/carol (expect -232 / -85 / -310) ---"
dec() { python3 -c "import sys; v=int(sys.stdin.read().strip(),16); print(v-(1<<256) if v>=(1<<255) else v)"; }
SA=$(cast call "$ADDR" "getScore(address,uint16)" "$ALICE" "$TARGET" --rpc-url "$RPC" | dec)
SB=$(cast call "$ADDR" "getScore(address,uint16)" "$BOB" "$TARGET" --rpc-url "$RPC" | dec)
SC=$(cast call "$ADDR" "getScore(address,uint16)" "$CAROL" "$TARGET" --rpc-url "$RPC" | dec)
echo "alice: $SA"
echo "bob:   $SB"
echo "carol: $SC"
# cast prints int256 as signed decimal
[ "$SA" = "-232" ] || { echo "FAIL: alice score $SA != -232"; exit 1; }
[ "$SB" = "-85" ] || { echo "FAIL: bob score $SB != -85"; exit 1; }
[ "$SC" = "-310" ] || { echo "FAIL: carol score $SC != -310"; exit 1; }
echo "--- alice portfolio ---"
cast call "$ADDR" "getPortfolio(address,uint16)(bytes32[5],int256[5],int256,bool)" "$ALICE" "$TARGET" --rpc-url "$RPC"
echo "E2E OK"
