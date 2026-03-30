// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CarbonRewards
 * @dev Gamified carbon reward system for eco-friendly actions
 */
contract CarbonRewards is Ownable {
    IERC20 public token;

    struct Action {
        uint256 id;
        string name;
        string description;
        uint256 rewardAmount;
        bool active;
    }

    struct Achievement {
        uint256 actionId;
        address user;
        uint256 timestamp;
        bool verified;
        string evidence;
    }

    mapping(uint256 => Action) public actions;
    uint256 public actionCounter;
    mapping(address => Achievement[]) public userAchievements;
    mapping(address => uint256) public monthlyPoints;
    mapping(address => uint256) public totalRewardsEarned;

    event ActionCreated(
        uint256 indexed actionId,
        string name,
        uint256 rewardAmount
    );

    event AchievementSubmitted(
        uint256 indexed actionId,
        address indexed user,
        uint256 timestamp,
        string evidence
    );

    event AchievementVerified(
        uint256 indexed actionId,
        address indexed user,
        uint256 rewardAmount
    );

    event LeaderboardUpdated(address indexed user, uint256 monthlyPoints);

    constructor(address tokenAddress) {
        token = IERC20(tokenAddress);
        initializeActions();
    }

    /**
     * @dev Initialize default green actions
     */
    function initializeActions() internal {
        createAction("Tree Planting", "Plant a tree", 500);
        createAction("Plastic Cleanup", "Collect and dispose plastic", 300);
        createAction("Bike to Campus", "Commute by bicycle", 100);
        createAction("Paper Reduction", "Go paperless for a week", 250);
        createAction("Water Conservation", "Reduce water usage", 150);
    }

    /**
     * @dev Create new green action (admin)
     */
    function createAction(
        string memory name,
        string memory description,
        uint256 rewardAmount
    ) public onlyOwner returns (uint256) {
        actionCounter++;
        uint256 actionId = actionCounter;

        actions[actionId] = Action({
            id: actionId,
            name: name,
            description: description,
            rewardAmount: rewardAmount,
            active: true
        });

        emit ActionCreated(actionId, name, rewardAmount);
        return actionId;
    }

    /**
     * @dev Submit achievement (user)
     */
    function submitAchievement(uint256 actionId, string memory evidence)
        external
        returns (uint256)
    {
        Action memory action = actions[actionId];
        require(action.active, "Action not active");

        Achievement memory achievement = Achievement({
            actionId: actionId,
            user: msg.sender,
            timestamp: block.timestamp,
            verified: false,
            evidence: evidence
        });

        userAchievements[msg.sender].push(achievement);

        emit AchievementSubmitted(actionId, msg.sender, block.timestamp, evidence);
        return userAchievements[msg.sender].length - 1;
    }

    /**
     * @dev Verify achievement and award tokens (admin)
     */
    function verifyAchievement(address user, uint256 achievementIndex)
        external
        onlyOwner
    {
        require(achievementIndex < userAchievements[user].length, "Invalid achievement");
        
        Achievement storage achievement = userAchievements[user][achievementIndex];
        require(!achievement.verified, "Already verified");

        achievement.verified = true;
        Action memory action = actions[achievement.actionId];

        monthlyPoints[user] += action.rewardAmount;
        totalRewardsEarned[user] += action.rewardAmount;

        require(
            token.transfer(user, action.rewardAmount),
            "Transfer failed"
        );

        emit AchievementVerified(achievement.actionId, user, action.rewardAmount);
        emit LeaderboardUpdated(user, monthlyPoints[user]);
    }

    /**
     * @dev Get user achievements
     */
    function getUserAchievements(address user)
        external
        view
        returns (Achievement[] memory)
    {
        return userAchievements[user];
    }

    /**
     * @dev Get verified achievements count
     */
    function getVerifiedCount(address user) external view returns (uint256) {
        uint256 count = 0;
        Achievement[] memory achievements = userAchievements[user];
        for (uint256 i = 0; i < achievements.length; i++) {
            if (achievements[i].verified) {
                count++;
            }
        }
        return count;
    }

    /**
     * @dev Get action details
     */
    function getAction(uint256 actionId) external view returns (Action memory) {
        return actions[actionId];
    }

    /**
     * @dev Get user monthly points
     */
    function getMonthlyPoints(address user) external view returns (uint256) {
        return monthlyPoints[user];
    }

    /**
     * @dev Reset monthly points (admin, call at month-end)
     */
    function resetMonthlyPoints(address user) external onlyOwner {
        monthlyPoints[user] = 0;
    }
}
