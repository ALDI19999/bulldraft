// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Script.sol";
import "../src/BullDraft.sol";

/// @notice Deploy BullDraft to Base Sepolia (or any EVM chain).
/// @dev Usage:
///      forge script script/Deploy.s.sol --rpc-url base-sepolia \
///        --account bulldraft-deployer --sender <addr> --broadcast
///      The deployer is also the initial keeper; change later via setKeeper().
contract Deploy is Script {
    function run() external returns (BullDraft) {
        address keeper = vm.envOr("KEEPER_ADDRESS", msg.sender);
        vm.startBroadcast();
        BullDraft bull = new BullDraft(keeper);
        vm.stopBroadcast();
        console.log("BullDraft deployed at:", address(bull));
        console.log("keeper:", keeper);
        return bull;
    }
}
