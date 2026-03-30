// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ScholarshipVault
 * @dev Manages automated scholarship disbursement based on criteria
 */
contract ScholarshipVault is Ownable {
    IERC20 public token;

    struct Scholarship {
        uint256 id;
        address student;
        uint256 amount;
        uint256 minCGPA; // In basis points (e.g., 350 = 3.50)
        uint256 minAttendance; // In percent (e.g., 75)
        bool released;
        uint256 releaseDate;
    }

    mapping(uint256 => Scholarship) public scholarships;
    uint256 public scholarshipCounter;
    uint256 public totalAllocated;

    event ScholarshipCreated(
        uint256 indexed id,
        address indexed student,
        uint256 amount
    );

    event ScholarshipReleased(
        uint256 indexed id,
        address indexed student,
        uint256 amount,
        uint256 timestamp
    );

    constructor(address tokenAddress) {
        token = IERC20(tokenAddress);
    }

    /**
     * @dev Create a scholarship
     */
    function createScholarship(
        address student,
        uint256 amount,
        uint256 minCGPA,
        uint256 minAttendance
    ) external onlyOwner returns (uint256) {
        scholarshipCounter++;
        uint256 scholarshipId = scholarshipCounter;

        scholarships[scholarshipId] = Scholarship({
            id: scholarshipId,
            student: student,
            amount: amount,
            minCGPA: minCGPA,
            minAttendance: minAttendance,
            released: false,
            releaseDate: 0
        });

        totalAllocated += amount;

        emit ScholarshipCreated(scholarshipId, student, amount);
        return scholarshipId;
    }

    /**
     * @dev Release scholarship (oracle verified)
     */
    function releaseScholarship(uint256 scholarshipId) external onlyOwner {
        Scholarship storage scholarship = scholarships[scholarshipId];
        require(!scholarship.released, "Already released");
        require(scholarship.student != address(0), "Invalid scholarship");

        scholarship.released = true;
        scholarship.releaseDate = block.timestamp;

        require(token.transfer(scholarship.student, scholarship.amount), "Transfer failed");

        emit ScholarshipReleased(
            scholarshipId,
            scholarship.student,
            scholarship.amount,
            block.timestamp
        );
    }

    /**
     * @dev Get scholarship details
     */
    function getScholarship(uint256 scholarshipId)
        external
        view
        returns (Scholarship memory)
    {
        return scholarships[scholarshipId];
    }

    /**
     * @dev Get vault balance
     */
    function getVaultBalance() external view returns (uint256) {
        return token.balanceOf(address(this));
    }
}
