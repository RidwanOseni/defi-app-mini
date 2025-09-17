// SPDX-License-Identifier: MIT

pragma solidity ^0.8.28;

import "./interfaces/ICLFeedRegistryAdapter.sol";

contract MiniDeFi {

    ICLFeedRegistryAdapter public immutable clFeedRegistryAdapter;
    address public immutable ethBaseAddress;
    address public immutable usdQuoteAddress;
    address public owner; 
    uint256 public constant PRICE_THRESHOLD = 450000000000; // Example: $4,500.00 (with 8 decimals from the oracle)

    // Event to log deposit attempts and outcomes
    event DepositAttempt(address indexed depositor, uint256 amount, int256 ethUsdPrice, bool allowed);
    event TokensDeposited(address indexed depositor, uint256 amount);

    constructor(
        address _clFeedRegistryAdapter,
        address _ethBaseAddress,
        address _usdQuoteAddress
    ) {
        require(_clFeedRegistryAdapter != address(0), "Invalid CLFeedRegistryAdapter address");
        require(_ethBaseAddress != address(0), "Invalid ETH base address");
        require(_usdQuoteAddress != address(0), "Invalid USD quote address");
        owner = msg.sender; 
        clFeedRegistryAdapter = ICLFeedRegistryAdapter(_clFeedRegistryAdapter);
        ethBaseAddress = _ethBaseAddress;
        usdQuoteAddress = _usdQuoteAddress;
    }

    // Function to get the latest ETH/USD price from Blocksense oracle
    function getLatestEthUsdPrice() public view returns (int256) {
        return clFeedRegistryAdapter.latestAnswer(ethBaseAddress, usdQuoteAddress);
    }

    // Diagnostic deposit function: Temporarily accept ETH without any conditions or arguments
    function deposit() public payable { // No arguments, no internal price check
        require(msg.value > 0, "Deposit amount must be greater than zero"); // Keep this basic check
        // All other internal logic (price check, emit events with price, etc.) temporarily removed
        emit TokensDeposited(msg.sender, msg.value); // Keep minimal event
    }

    // Function to retrieve the contract's ETH balance
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }

    // A simple withdrawal function for the contract owner
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    function withdraw(uint256 amount) public onlyOwner {
        require(address(this).balance >= amount, "Insufficient contract balance");
        payable(owner).transfer(amount);
    }
}