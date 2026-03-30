// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CampusToken
 * @dev ERC-20 token for university campus transactions
 * Minting restricted to admin, transfers allowed for all
 */
contract CampusToken is ERC20, ERC20Burnable, Ownable {
    event TokensMinted(address indexed recipient, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);

    constructor() ERC20("CampusToken", "CPT") {
        // Initial supply can be minted after deployment
    }

    /**
     * @dev Mint new tokens (admin only)
     */
    function mint(address to, uint256 amount) public onlyOwner {
        require(to != address(0), "Cannot mint to zero address");
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }

    /**
     * @dev Batch mint tokens to multiple recipients
     */
    function batchMint(
        address[] calldata recipients,
        uint256[] calldata amounts
    ) public onlyOwner {
        require(
            recipients.length == amounts.length,
            "Arrays length mismatch"
        );

        for (uint256 i = 0; i < recipients.length; i++) {
            mint(recipients[i], amounts[i]);
        }
    }

    /**
     * @dev Burn tokens (anyone can burn their own tokens)
     */
    function burn(uint256 amount) public override {
        _burn(msg.sender, amount);
        emit TokensBurned(msg.sender, amount);
    }

    /**
     * @dev Get token decimals
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }
}
