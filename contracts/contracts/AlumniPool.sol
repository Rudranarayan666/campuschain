// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AlumniPool
 * @dev Alumni donation pool with student DAO voting
 */
contract AlumniPool is Ownable {
    IERC20 public token;

    struct Proposal {
        uint256 id;
        address proposer;
        string description;
        uint256 requestedAmount;
        uint256 votesFor;
        uint256 votesAgainst;
        uint256 startTime;
        uint256 endTime;
        bool executed;
        uint256 totalVoters;
    }

    struct Vote {
        address voter;
        bool support;
        uint256 weight;
    }

    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => Vote[]) public votes;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    uint256 public proposalCounter;
    uint256 public poolBalance;

    uint256 public constant VOTING_PERIOD = 7 days;
    uint256 public constant QUORUM_PERCENT = 30; // 30% minimum participation
    uint256 public constant APPROVAL_PERCENT = 51; // 51% majority needed

    event DonationReceived(address indexed donor, uint256 amount);
    event ProposalCreated(
        uint256 indexed proposalId,
        address indexed proposer,
        string description,
        uint256 requestedAmount
    );
    event VoteCasted(
        uint256 indexed proposalId,
        address indexed voter,
        bool support,
        uint256 weight
    );
    event ProposalExecuted(uint256 indexed proposalId, uint256 amount);
    event ProposalRejected(uint256 indexed proposalId);

    constructor(address tokenAddress) {
        token = IERC20(tokenAddress);
    }

    /**
     * @dev Alumni donation
     */
    function donate(uint256 amount) external {
        require(amount > 0, "Amount must be greater than 0");
        require(token.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        
        poolBalance += amount;
        emit DonationReceived(msg.sender, amount);
    }

    /**
     * @dev Create proposal (students only)
     */
    function createProposal(string memory description, uint256 requestedAmount)
        external
        returns (uint256)
    {
        require(requestedAmount > 0, "Amount must be greater than 0");
        require(requestedAmount <= poolBalance, "Insufficient pool balance");

        proposalCounter++;
        uint256 proposalId = proposalCounter;

        proposals[proposalId] = Proposal({
            id: proposalId,
            proposer: msg.sender,
            description: description,
            requestedAmount: requestedAmount,
            votesFor: 0,
            votesAgainst: 0,
            startTime: block.timestamp,
            endTime: block.timestamp + VOTING_PERIOD,
            executed: false,
            totalVoters: 0
        });

        emit ProposalCreated(proposalId, msg.sender, description, requestedAmount);
        return proposalId;
    }

    /**
     * @dev Vote on proposal
     */
    function vote(uint256 proposalId, bool support, uint256 weight) external {
        Proposal storage proposal = proposals[proposalId];
        require(block.timestamp < proposal.endTime, "Voting closed");
        require(!hasVoted[proposalId][msg.sender], "Already voted");
        require(weight > 0, "Weight must be greater than 0");

        hasVoted[proposalId][msg.sender] = true;
        votes[proposalId].push(Vote({
            voter: msg.sender,
            support: support,
            weight: weight
        }));

        if (support) {
            proposal.votesFor += weight;
        } else {
            proposal.votesAgainst += weight;
        }
        proposal.totalVoters++;

        emit VoteCasted(proposalId, msg.sender, support, weight);
    }

    /**
     * @dev Execute proposal if voting passed
     */
    function executeProposal(uint256 proposalId) external onlyOwner {
        Proposal storage proposal = proposals[proposalId];
        require(block.timestamp >= proposal.endTime, "Voting still active");
        require(!proposal.executed, "Already executed");

        // Check quorum
        uint256 totalVotes = proposal.votesFor + proposal.votesAgainst;
        require(totalVotes > 0, "No votes cast");

        // Check approval percentage
        uint256 approvalPercent = (proposal.votesFor * 100) / totalVotes;
        require(approvalPercent >= APPROVAL_PERCENT, "Proposal rejected: insufficient approval");

        proposal.executed = true;
        poolBalance -= proposal.requestedAmount;

        require(
            token.transfer(proposal.proposer, proposal.requestedAmount),
            "Transfer failed"
        );

        emit ProposalExecuted(proposalId, proposal.requestedAmount);
    }

    /**
     * @dev Get proposal details
     */
    function getProposal(uint256 proposalId) external view returns (Proposal memory) {
        return proposals[proposalId];
    }

    /**
     * @dev Get pool balance
     */
    function getPoolBalance() external view returns (uint256) {
        return poolBalance;
    }
}
