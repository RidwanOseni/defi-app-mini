// SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;

// IChainlinkAggregator defines the standard Chainlink aggregator interface.
interface IChainlinkAggregator {
    function decimals() external view returns (uint8);
    function description() external view returns (string memory);
    function version() external view returns (uint256);
    function getRoundData(uint80 _roundId)
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );
    function latestRoundData()
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );
}

// ICLFeedRegistryAdapter extends the functionality of IChainlinkFeedRegistry.sol
// It allows querying Blocksense data feeds using base and quote asset addresses
interface ICLFeedRegistryAdapter {
    function decimals(address base, address quote) external view returns (uint8);
    function description(address base, address quote) external view returns (string memory);
    function getFeed(address base, address quote) external view returns (IChainlinkAggregator feed);
    function getRoundData(address base, address quote, uint80 roundId)
        external
        view
        returns (
            uint80 roundId_,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );
    function latestAnswer(address base, address quote) external view returns (int256 answer);
    function latestRound(address base, address quote) external view returns (uint256 roundId);
    function latestRoundData(address base, address quote)
        external
        view
        returns (
            uint80 roundId,
            int256 answer,
            uint256 startedAt,
            uint256 updatedAt,
            uint80 answeredInRound
        );
}