// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SpendingPolicy
 * @dev Enforces spending limits per user
 */
contract SpendingPolicy is Ownable {
    struct Policy {
        address user;
        uint256 dailyLimit;
        uint256 weeklyLimit;
        uint256 monthlyLimit;
        bool active;
    }

    struct SpendingRecord {
        uint256 amount;
        uint256 timestamp;
    }

    mapping(address => Policy) public policies;
    mapping(address => SpendingRecord[]) public spendingHistory;
    mapping(address => bool) public exempted; // Admin/vendor exempted from limits

    event PolicyCreated(address indexed user, uint256 dailyLimit, uint256 weeklyLimit, uint256 monthlyLimit);
    event PolicyUpdated(address indexed user, uint256 dailyLimit, uint256 weeklyLimit);
    event SpendingRecorded(address indexed user, uint256 amount, uint256 timestamp);
    event PolicyViolation(address indexed user, string reason, uint256 amount);

    /**
     * @dev Create spending policy for user
     */
    function createPolicy(
        address user,
        uint256 dailyLimit,
        uint256 weeklyLimit,
        uint256 monthlyLimit
    ) external onlyOwner {
        require(user != address(0), "Invalid user address");
        
        policies[user] = Policy({
            user: user,
            dailyLimit: dailyLimit,
            weeklyLimit: weeklyLimit,
            monthlyLimit: monthlyLimit,
            active: true
        });

        emit PolicyCreated(user, dailyLimit, weeklyLimit, monthlyLimit);
    }

    /**
     * @dev Check if spending amount is allowed
     */
    function canSpend(address user, uint256 amount) external view returns (bool) {
        if (exempted[user]) return true;
        
        Policy memory policy = policies[user];
        if (!policy.active) return true;

        uint256 dailySpent = getDailySpending(user);
        uint256 weeklySpent = getWeeklySpending(user);
        uint256 monthlySpent = getMonthlySpending(user);

        if (dailySpent + amount > policy.dailyLimit) return false;
        if (weeklySpent + amount > policy.weeklyLimit) return false;
        if (monthlySpent + amount > policy.monthlyLimit) return false;

        return true;
    }

    /**
     * @dev Record a spending transaction
     */
    function recordSpending(address user, uint256 amount) external {
        require(amount > 0, "Amount must be greater than 0");
        
        spendingHistory[user].push(SpendingRecord({
            amount: amount,
            timestamp: block.timestamp
        }));

        emit SpendingRecorded(user, amount, block.timestamp);
    }

    /**
     * @dev Get daily spending
     */
    function getDailySpending(address user) public view returns (uint256) {
        uint256 spent = 0;
        uint256 today = (block.timestamp / 1 days) * 1 days;
        
        SpendingRecord[] memory records = spendingHistory[user];
        for (uint256 i = records.length > 0 ? records.length - 1 : 0; i < records.length; i--) {
            if (records[i].timestamp >= today) {
                spent += records[i].amount;
            } else {
                break;
            }
        }
        
        return spent;
    }

    /**
     * @dev Get weekly spending
     */
    function getWeeklySpending(address user) public view returns (uint256) {
        uint256 spent = 0;
        uint256 weekAgo = block.timestamp - (7 days);
        
        SpendingRecord[] memory records = spendingHistory[user];
        for (uint256 i = 0; i < records.length; i++) {
            if (records[i].timestamp >= weekAgo) {
                spent += records[i].amount;
            }
        }
        
        return spent;
    }

    /**
     * @dev Get monthly spending
     */
    function getMonthlySpending(address user) public view returns (uint256) {
        uint256 spent = 0;
        uint256 monthAgo = block.timestamp - (30 days);
        
        SpendingRecord[] memory records = spendingHistory[user];
        for (uint256 i = 0; i < records.length; i++) {
            if (records[i].timestamp >= monthAgo) {
                spent += records[i].amount;
            }
        }
        
        return spent;
    }

    /**
     * @dev Exempt user from spending limits
     */
    function setExemption(address user, bool exempt) external onlyOwner {
        exempted[user] = exempt;
    }
}
