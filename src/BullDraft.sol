// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title BullDraft — Fantasy Stock Draft on Base
/// @notice Weekly fantasy draft of 10 large-cap US stocks. Players draft 5 tickers;
///         the keeper settles daily closes onchain; scores are average % returns in bps.
///         No funds, no trading, no token — fantasy points only. Built for Base
///         Stocks Maxxing Season (Programmable Stock Markets track).
/// @dev Prices are in US cents (e.g. NVDA $185.42 -> 18542). Scores in basis points
///      (100 bps = 1%). Weeks are Monday-anchored ISO-style weeks:
///      weekId = (daysSinceEpoch + 3) / 7, so weekId increments every Monday 00:00 UTC.
///      Drafting for week W closes Monday 13:30 UTC of week W (30 min before US
///      market open at 14:30 UTC); after that, drafts target week W+1.
contract BullDraft {
    // ------------------------------------------------------------------------
    // Constants
    // ------------------------------------------------------------------------
    uint8 public constant UNIVERSE_SIZE = 10;
    uint8 public constant SQUAD_SIZE = 5;
    /// @dev Monday 13:30 UTC, in seconds after Monday 00:00 UTC.
    uint256 public constant LOCK_SECONDS_AFTER_MONDAY = 13 hours + 30 minutes;
    uint256 public constant SECONDS_PER_DAY = 86400;

    bytes32[UNIVERSE_SIZE] public tickers;

    // ------------------------------------------------------------------------
    // Roles
    // ------------------------------------------------------------------------
    address public owner;
    address public keeper;

    // ------------------------------------------------------------------------
    // State
    // ------------------------------------------------------------------------
    /// @dev weekId => player => picks (0..9 indexes into tickers)
    mapping(uint16 => mapping(address => uint8[SQUAD_SIZE])) private _squads;
    mapping(uint16 => mapping(address => bool)) public hasSquad;
    mapping(uint16 => address[]) private _participants;
    mapping(uint16 => mapping(address => bool)) private _isParticipant;

    /// @dev weekId => closes in cents, prev-week Friday closes in cents
    mapping(uint16 => int256[UNIVERSE_SIZE]) private _closes;
    mapping(uint16 => int256[UNIVERSE_SIZE]) private _prevCloses;
    mapping(uint16 => bool) public settled;
    mapping(uint16 => uint256) public settledAt;
    mapping(uint16 => mapping(address => int256)) private _scores;
    mapping(uint16 => mapping(address => bool)) public scored;

    // ------------------------------------------------------------------------
    // Events
    // ------------------------------------------------------------------------
    event SquadDrafted(uint16 indexed weekId, address indexed player, uint8[SQUAD_SIZE] picks);
    event WeekSettled(uint16 indexed weekId, uint256 settledAt);
    event WeekUnsealed(uint16 indexed weekId);
    event KeeperChanged(address indexed oldKeeper, address indexed newKeeper);
    event OwnershipTransferred(address indexed oldOwner, address indexed newOwner);

    // ------------------------------------------------------------------------
    // Errors
    // ------------------------------------------------------------------------
    error NotOwner();
    error NotKeeper();
    error InvalidPick();
    error DuplicatePick();
    error AlreadySettled();
    error NotSettled();
    error InvalidPrice();

    // ------------------------------------------------------------------------
    // Constructor
    // ------------------------------------------------------------------------
    constructor(address keeper_) {
        owner = msg.sender;
        keeper = keeper_;
        tickers = [
            bytes32("NVDA"),
            bytes32("AAPL"),
            bytes32("TSLA"),
            bytes32("GOOGL"),
            bytes32("META"),
            bytes32("MSFT"),
            bytes32("AMZN"),
            bytes32("AMD"),
            bytes32("NFLX"),
            bytes32("PLTR")
        ];
        emit KeeperChanged(address(0), keeper_);
    }

    // ------------------------------------------------------------------------
    // Modifiers
    // ------------------------------------------------------------------------
    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    modifier onlyKeeper() {
        if (msg.sender != keeper) revert NotKeeper();
        _;
    }

    // ------------------------------------------------------------------------
    // Week math (Monday-anchored)
    // ------------------------------------------------------------------------
    /// @notice Days since Unix epoch for a timestamp.
    function _day(uint256 ts) internal pure returns (int256) {
        return int256(ts / SECONDS_PER_DAY);
    }

    /// @notice Monday-anchored week id. 1970-01-01 was a Thursday, so +3 aligns to Monday.
    function currentWeek() public view returns (uint16) {
        return uint16(uint256((_day(block.timestamp) + 3) / 7));
    }

    /// @notice Monday 13:30 UTC timestamp of a given week (the draft lock).
    function lockTimeForWeek(uint16 weekId) public pure returns (uint256) {
        int256 mondayDay = int256(uint256(weekId)) * 7 - 3;
        require(mondayDay >= 0, "week 0 has no Monday");
        return uint256(mondayDay) * SECONDS_PER_DAY + LOCK_SECONDS_AFTER_MONDAY;
    }

    /// @notice True once the draft lock for a week has passed.
    function isLocked(uint16 weekId) public view returns (bool) {
        return block.timestamp >= lockTimeForWeek(weekId);
    }

    /// @notice The week a new draft targets: current week before its Monday lock,
    ///         otherwise next week.
    function draftTargetWeek() public view returns (uint16) {
        uint16 w = currentWeek();
        if (block.timestamp >= lockTimeForWeek(w)) return w + 1;
        return w;
    }

    // ------------------------------------------------------------------------
    // Drafting
    // ------------------------------------------------------------------------
    /// @notice Draft (or re-draft) a 5-ticker squad for the target week.
    /// @dev Re-drafting before the lock overwrites the previous squad.
    function draftSquad(uint8[SQUAD_SIZE] calldata picks) external {
        for (uint8 i = 0; i < SQUAD_SIZE; i++) {
            if (picks[i] >= UNIVERSE_SIZE) revert InvalidPick();
            for (uint8 j = i + 1; j < SQUAD_SIZE; j++) {
                if (picks[i] == picks[j]) revert DuplicatePick();
            }
        }
        uint16 weekId = draftTargetWeek();
        _squads[weekId][msg.sender] = picks;
        hasSquad[weekId][msg.sender] = true;
        if (!_isParticipant[weekId][msg.sender]) {
            _isParticipant[weekId][msg.sender] = true;
            _participants[weekId].push(msg.sender);
        }
        emit SquadDrafted(weekId, msg.sender, picks);
    }

    // ------------------------------------------------------------------------
    // Settlement (keeper only)
    // ------------------------------------------------------------------------
    /// @notice Settle a week with daily closes + previous Friday closes (cents).
    /// @dev Scores are recomputed for every participant. Reverts if already settled;
    ///      the owner can `unsealWeek` first to allow a corrected re-settle.
    function settleWeek(
        uint16 weekId,
        int256[UNIVERSE_SIZE] calldata closes_,
        int256[UNIVERSE_SIZE] calldata prevCloses_
    ) external onlyKeeper {
        if (settled[weekId]) revert AlreadySettled();
        for (uint8 i = 0; i < UNIVERSE_SIZE; i++) {
            if (closes_[i] <= 0 || prevCloses_[i] <= 0) revert InvalidPrice();
        }
        _closes[weekId] = closes_;
        _prevCloses[weekId] = prevCloses_;
        _computeScores(weekId);
        settled[weekId] = true;
        settledAt[weekId] = block.timestamp;
        emit WeekSettled(weekId, block.timestamp);
    }

    /// @notice Owner escape hatch: allow a corrected re-settle of a week.
    function unsealWeek(uint16 weekId) external onlyOwner {
        settled[weekId] = false;
        emit WeekUnsealed(weekId);
    }

    function _computeScores(uint16 weekId) internal {
        address[] storage players = _participants[weekId];
        for (uint256 p = 0; p < players.length; p++) {
            address player = players[p];
            int256 totalBps = 0;
            uint8[SQUAD_SIZE] storage picks = _squads[weekId][player];
            for (uint8 i = 0; i < SQUAD_SIZE; i++) {
                uint8 t = picks[i];
                int256 retBps = ((_closes[weekId][t] - _prevCloses[weekId][t]) * 10000) / _prevCloses[weekId][t];
                totalBps += retBps;
            }
            _scores[weekId][player] = totalBps / int256(uint256(SQUAD_SIZE));
            scored[weekId][player] = true;
        }
    }

    // ------------------------------------------------------------------------
    // Views
    // ------------------------------------------------------------------------
    function getSquad(address player, uint16 weekId)
        external
        view
        returns (uint8[SQUAD_SIZE] memory picks, bool has, int256 scoreBps, bool isScored)
    {
        return (_squads[weekId][player], hasSquad[weekId][player], _scores[weekId][player], scored[weekId][player]);
    }

    /// @notice Full portfolio view: symbols, per-pick returns (bps), total score.
    function getPortfolio(address player, uint16 weekId)
        external
        view
        returns (
            bytes32[SQUAD_SIZE] memory symbols,
            int256[SQUAD_SIZE] memory returnsBps,
            int256 scoreBps,
            bool isScored
        )
    {
        uint8[SQUAD_SIZE] storage picks = _squads[weekId][player];
        for (uint8 i = 0; i < SQUAD_SIZE; i++) {
            uint8 t = picks[i];
            symbols[i] = tickers[t];
            if (settled[weekId]) {
                returnsBps[i] = ((_closes[weekId][t] - _prevCloses[weekId][t]) * 10000) / _prevCloses[weekId][t];
            }
        }
        return (symbols, returnsBps, _scores[weekId][player], scored[weekId][player]);
    }

    function participants(uint16 weekId) external view returns (address[] memory) {
        return _participants[weekId];
    }

    function getPrices(uint16 weekId)
        external
        view
        returns (int256[UNIVERSE_SIZE] memory closes_, int256[UNIVERSE_SIZE] memory prevCloses_, bool isSettled)
    {
        return (_closes[weekId], _prevCloses[weekId], settled[weekId]);
    }

    function getScore(address player, uint16 weekId) external view returns (int256) {
        return _scores[weekId][player];
    }

    /// @notice Leaderboard sorted by score descending. View-only; `limit` capped at 100.
    function leaderboard(uint16 weekId, uint256 limit)
        external
        view
        returns (address[] memory users, int256[] memory scores)
    {
        address[] storage players = _participants[weekId];
        uint256 n = players.length;
        if (limit == 0 || limit > n) limit = n;
        if (limit > 100) limit = 100;
        users = new address[](n);
        scores = new int256[](n);
        for (uint256 i = 0; i < n; i++) {
            users[i] = players[i];
            scores[i] = _scores[weekId][players[i]];
        }
        // Insertion sort descending (n is small; view-only so gas is offchain).
        for (uint256 i = 1; i < n; i++) {
            address u = users[i];
            int256 s = scores[i];
            uint256 j = i;
            while (j > 0 && scores[j - 1] < s) {
                users[j] = users[j - 1];
                scores[j] = scores[j - 1];
                j--;
            }
            users[j] = u;
            scores[j] = s;
        }
        // Trim to limit.
        address[] memory topUsers = new address[](limit);
        int256[] memory topScores = new int256[](limit);
        for (uint256 i = 0; i < limit; i++) {
            topUsers[i] = users[i];
            topScores[i] = scores[i];
        }
        return (topUsers, topScores);
    }

    // ------------------------------------------------------------------------
    // Admin
    // ------------------------------------------------------------------------
    function setKeeper(address newKeeper) external onlyOwner {
        address old = keeper;
        keeper = newKeeper;
        emit KeeperChanged(old, newKeeper);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        address old = owner;
        owner = newOwner;
        emit OwnershipTransferred(old, newOwner);
    }
}
