// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title EventTicketing
 * @dev NFT-based event ticketing system
 */
contract EventTicketing is ERC721, Ownable {
    using Counters for Counters.Counter;

    IERC20 public token;
    Counters.Counter private tokenIdCounter;

    struct Event {
        uint256 eventId;
        string name;
        uint256 date;
        uint256 price;
        uint256 capacity;
        uint256 ticketsSold;
        bool active;
    }

    mapping(uint256 => Event) public events;
    mapping(uint256 => uint256) public eventCounter;
    mapping(uint256 => bool) public tokenUsed;

    event EventCreated(
        uint256 indexed eventId,
        string name,
        uint256 price,
        uint256 capacity
    );

    event TicketPurchased(
        uint256 indexed eventId,
        address indexed buyer,
        uint256 tokenId,
        uint256 price
    );

    event TicketVerified(uint256 indexed tokenId, address indexed holder);

    constructor(address tokenAddress) ERC721("CampusChainTicket", "CCT") {
        token = IERC20(tokenAddress);
    }

    /**
     * @dev Create a new event
     */
    function createEvent(
        string memory name,
        uint256 date,
        uint256 price,
        uint256 capacity
    ) external onlyOwner returns (uint256) {
        uint256 eventId = eventCounter[0] + 1;
        eventCounter[0] = eventId;

        events[eventId] = Event({
            eventId: eventId,
            name: name,
            date: date,
            price: price,
            capacity: capacity,
            ticketsSold: 0,
            active: true
        });

        emit EventCreated(eventId, name, price, capacity);
        return eventId;
    }

    /**
     * @dev Buy ticket for an event
     */
    function buyTicket(uint256 eventId, uint256 quantity)
        external
        returns (uint256[] memory)
    {
        Event storage evt = events[eventId];
        require(evt.active, "Event not active");
        require(
            evt.ticketsSold + quantity <= evt.capacity,
            "Not enough tickets"
        );

        uint256 totalPrice = evt.price * quantity;
        require(
            token.transferFrom(msg.sender, address(this), totalPrice),
            "Payment failed"
        );

        uint256[] memory tokenIds = new uint256[](quantity);

        for (uint256 i = 0; i < quantity; i++) {
            tokenIdCounter.increment();
            uint256 tokenId = tokenIdCounter.current();
            _safeMint(msg.sender, tokenId);
            tokenIds[i] = tokenId;
            evt.ticketsSold++;

            emit TicketPurchased(eventId, msg.sender, tokenId, evt.price);
        }

        return tokenIds;
    }

    /**
     * @dev Verify ticket at gate
     */
    function verifyTicket(uint256 tokenId) external returns (bool) {
        require(ownerOf(tokenId) != address(0), "Invalid ticket");
        require(!tokenUsed[tokenId], "Ticket already used");

        tokenUsed[tokenId] = true;
        emit TicketVerified(tokenId, ownerOf(tokenId));
        return true;
    }

    /**
     * @dev Get event details
     */
    function getEvent(uint256 eventId)
        external
        view
        returns (Event memory)
    {
        return events[eventId];
    }
}
