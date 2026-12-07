// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../src/BullDraft.sol";

contract BullDraftTest is Test {
    BullDraft public draft;
    address public keeper = address(0xBEEF);
    address public alice = address(0xA11CE);
    address public bob = address(0xB0B);
    address public carol = address(0xCA901);

    // Mon 2026-12-07 00:00 UTC = 1796601600 (verified via `date -d`).
    uint256 constant MON_DEC7_00_00 = 1796601600;
    uint256 constant MON_DEC7_13_29 = 1796650140;
    uint256 constant MON_DEC7_13_30 = 1796650200;
    uint256 constant TUE_DEC8_12_00 = 1796731200;

    // Prev Friday closes (cents) and Friday closes (cents).
    int256[10] prevCloses;
    int256[10] closes;

    function setUp() public {
        draft = new BullDraft(keeper);
        prevCloses = [
            int256(18500), // NVDA
            int256(27500), // AAPL
            int256(42000), // TSLA
            int256(31000), // GOOGL
            int256(65000), // META
            int256(49000), // MSFT
            int256(24000), // AMZN
            int256(23000), // AMD
            int256(110000), // NFLX
            int256(18000) // PLTR
        ];
        closes = [
            int256(20350), // NVDA +10%
            int256(27500), // AAPL +0%
            int256(39900), // TSLA -5%
            int256(31620), // GOOGL +2%
            int256(65650), // META +1%
            int256(49000), // MSFT +0%
            int256(23520), // AMZN -2%
            int256(23920), // AMD +4%
            int256(110000), // NFLX +0%
            int256(19800) // PLTR +10%
        ];
    }

    // ---- week math ---------------------------------------------------------
    function test_CurrentWeek_MonDec7() public {
        vm.warp(MON_DEC7_00_00);
        assertEq(draft.currentWeek(), 2971);
    }

    function test_LockBoundary() public {
        vm.warp(MON_DEC7_13_29);
        assertFalse(draft.isLocked(draft.currentWeek()));
        assertEq(draft.draftTargetWeek(), 2971);
        vm.warp(MON_DEC7_13_30);
        assertTrue(draft.isLocked(draft.currentWeek()));
        assertEq(draft.draftTargetWeek(), 2972);
    }

    function test_DraftTuesdayTargetsNextWeek() public {
        vm.warp(TUE_DEC8_12_00);
        assertEq(draft.currentWeek(), 2971);
        assertEq(draft.draftTargetWeek(), 2972);
    }

    // ---- drafting ----------------------------------------------------------
    function test_DraftStoresPicks() public {
        vm.warp(MON_DEC7_00_00);
        vm.prank(alice);
        draft.draftSquad([uint8(0), 1, 2, 3, 4]);
        (uint8[5] memory picks, bool has, int256 score, bool isScored) =
            draft.getSquad(alice, 2971);
        assertTrue(has);
        assertEq(picks[0], 0);
        assertEq(picks[4], 4);
        assertEq(score, 0);
        assertFalse(isScored);
    }

    function test_DraftRejectsDuplicates() public {
        vm.warp(MON_DEC7_00_00);
        vm.prank(alice);
        vm.expectRevert(BullDraft.DuplicatePick.selector);
        draft.draftSquad([uint8(0), 0, 2, 3, 4]);
    }

    function test_DraftRejectsOutOfRange() public {
        vm.warp(MON_DEC7_00_00);
        vm.prank(alice);
        vm.expectRevert(BullDraft.InvalidPick.selector);
        draft.draftSquad([uint8(0), 1, 2, 3, 10]);
    }

    function test_RedraftBeforeLockOverwrites() public {
        vm.warp(MON_DEC7_00_00);
        vm.prank(alice);
        draft.draftSquad([uint8(0), 1, 2, 3, 4]);
        vm.prank(alice);
        draft.draftSquad([uint8(5), 6, 7, 8, 9]);
        (uint8[5] memory picks, bool has,,) = draft.getSquad(alice, 2971);
        assertTrue(has);
        assertEq(picks[0], 5);
        // Still one participant, not two.
        assertEq(draft.participants(2971).length, 1);
    }

    // ---- settlement --------------------------------------------------------
    function _draftThree() internal {
        vm.warp(MON_DEC7_00_00);
        vm.prank(alice);
        draft.draftSquad([uint8(0), 1, 2, 3, 4]); // +1000, 0, -500, +200, +100 => 160 bps
        vm.prank(bob);
        draft.draftSquad([uint8(5), 6, 7, 8, 9]); // 0, -200, +400, 0, +1000 => 240 bps
        vm.prank(carol);
        draft.draftSquad([uint8(2), 6, 0, 1, 3]); // -500, -200, +1000, 0, +200 => 100 bps
    }

    function test_SettleComputesScores() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        assertTrue(draft.settled(2971));
        assertEq(draft.getScore(alice, 2971), 160);
        assertEq(draft.getScore(bob, 2971), 240);
        assertEq(draft.getScore(carol, 2971), 100);
    }

    function test_SettleOnlyKeeper() public {
        _draftThree();
        vm.prank(alice);
        vm.expectRevert(BullDraft.NotKeeper.selector);
        draft.settleWeek(2971, closes, prevCloses);
    }

    function test_SettleTwiceReverts_ThenUnsealResettle() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        vm.prank(keeper);
        vm.expectRevert(BullDraft.AlreadySettled.selector);
        draft.settleWeek(2971, closes, prevCloses);
        // Owner unseals; keeper re-settles with flat prices -> all scores 0.
        draft.unsealWeek(2971);
        vm.prank(keeper);
        draft.settleWeek(2971, prevCloses, prevCloses);
        assertEq(draft.getScore(alice, 2971), 0);
        assertEq(draft.getScore(bob, 2971), 0);
    }

    function test_SettleRejectsZeroPrice() public {
        _draftThree();
        int256[10] memory bad = closes;
        bad[0] = 0;
        vm.prank(keeper);
        vm.expectRevert(BullDraft.InvalidPrice.selector);
        draft.settleWeek(2971, bad, prevCloses);
    }

    function test_UnsealOnlyOwner() public {
        vm.prank(alice);
        vm.expectRevert(BullDraft.NotOwner.selector);
        draft.unsealWeek(2971);
    }

    // ---- views -------------------------------------------------------------
    function test_LeaderboardOrder() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        (address[] memory users, int256[] memory scores) = draft.leaderboard(2971, 10);
        assertEq(users.length, 3);
        assertEq(users[0], bob);
        assertEq(scores[0], 240);
        assertEq(users[1], alice);
        assertEq(scores[1], 160);
        assertEq(users[2], carol);
        assertEq(scores[2], 100);
    }

    function test_LeaderboardLimit() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        (address[] memory users, int256[] memory scores) = draft.leaderboard(2971, 2);
        assertEq(users.length, 2);
        assertEq(users[0], bob);
        assertEq(scores[0], 240);
    }

    function test_GetPortfolio() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        (bytes32[5] memory symbols, int256[5] memory rets, int256 score, bool isScored) =
            draft.getPortfolio(alice, 2971);
        assertEq(symbols[0], bytes32("NVDA"));
        assertEq(symbols[1], bytes32("AAPL"));
        assertEq(symbols[2], bytes32("TSLA"));
        assertEq(symbols[3], bytes32("GOOGL"));
        assertEq(symbols[4], bytes32("META"));
        assertEq(rets[0], 1000);
        assertEq(rets[1], 0);
        assertEq(rets[2], -500);
        assertEq(rets[3], 200);
        assertEq(rets[4], 100);
        assertEq(score, 160);
        assertTrue(isScored);
    }

    function test_GetPrices() public {
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, closes, prevCloses);
        (int256[10] memory c, int256[10] memory p, bool s) = draft.getPrices(2971);
        assertTrue(s);
        assertEq(c[0], 20350);
        assertEq(p[0], 18500);
    }

    function test_WeekendCarryFlatScoresZero() public {
        // Weekend: keeper settles with closes == prev closes (Friday carried).
        _draftThree();
        vm.prank(keeper);
        draft.settleWeek(2971, prevCloses, prevCloses);
        assertEq(draft.getScore(alice, 2971), 0);
        assertEq(draft.getScore(bob, 2971), 0);
        assertEq(draft.getScore(carol, 2971), 0);
    }

    function test_SetKeeperOnlyOwner() public {
        address newKeeper = address(0xCAFE);
        vm.prank(alice);
        vm.expectRevert(BullDraft.NotOwner.selector);
        draft.setKeeper(newKeeper);
        draft.setKeeper(newKeeper);
        assertEq(draft.keeper(), newKeeper);
    }
}
