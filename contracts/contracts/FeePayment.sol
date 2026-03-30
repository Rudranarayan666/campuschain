// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title FeePayment
 * @dev Handles fee payments for various university services
 */
contract FeePayment is Ownable {
    IERC20 public token;

    enum FeeCategory {
        TUITION,
        HOSTEL,
        LIBRARY,
        CANTEEN,
        EVENT
    }

    struct Receipt {
        uint256 id;
        address student;
        FeeCategory category;
        uint256 amount;
        uint256 timestamp;
        string transactionHash;
    }

    mapping(uint256 => Receipt) public receipts;
    mapping(address => uint256[]) public studentReceipts;
    uint256 public receiptCounter;
    uint256 public totalCollected;

    event FeePaymentRecorded(
        uint256 indexed receiptId,
        address indexed student,
        FeeCategory category,
        uint256 amount,
        uint256 timestamp
    );

    constructor(address tokenAddress) {
        token = IERC20(tokenAddress);
    }

    /**
     * @dev Pay fee for a specific category
     */
    function payFee(
        FeeCategory category,
        uint256 amount,
        string memory txHash
    ) external returns (uint256) {
        require(amount > 0, "Amount must be greater than 0");
        require(token.transferFrom(msg.sender, address(this), amount), "Transfer failed");

        receiptCounter++;
        uint256 receiptId = receiptCounter;

        receipts[receiptId] = Receipt({
            id: receiptId,
            student: msg.sender,
            category: category,
            amount: amount,
            timestamp: block.timestamp,
            transactionHash: txHash
        });

        studentReceipts[msg.sender].push(receiptId);
        totalCollected += amount;

        emit FeePaymentRecorded(
            receiptId,
            msg.sender,
            category,
            amount,
            block.timestamp
        );

        return receiptId;
    }

    /**
     * @dev Get receipts for a student
     */
    function getStudentReceipts(address student)
        external
        view
        returns (Receipt[] memory)
    {
        uint256[] memory receiptIds = studentReceipts[student];
        Receipt[] memory studentReceiptList = new Receipt[](receiptIds.length);

        for (uint256 i = 0; i < receiptIds.length; i++) {
            studentReceiptList[i] = receipts[receiptIds[i]];
        }

        return studentReceiptList;
    }

    /**
     * @dev Withdraw collected fees (admin only)
     */
    function withdrawFees(uint256 amount) external onlyOwner {
        require(
            token.balanceOf(address(this)) >= amount,
            "Insufficient balance"
        );
        require(token.transfer(msg.sender, amount), "Withdrawal failed");
    }
}
