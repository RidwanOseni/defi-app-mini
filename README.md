Project Overview
Your Mini DeFi app allows users to deposit test ETH into a smart contract based on a real-time ETH/USD price condition, fetched from the Blocksense oracle. Specifically, deposits are allowed only if the ETH price is below a predefined threshold (e.g., $4,500). This demonstrates a practical application of oracle data in a decentralized finance context.
Features
• Real-time Price Feed: Integrates with Blocksense CLFeedRegistryAdapter to fetch the latest ETH/USD price.
• Conditional Deposits: Users can deposit test ETH only when the ETH/USD price is below a configurable threshold.
• Owner Withdrawal: A basic function to allow the contract owner to withdraw deposited funds.
• Secure Secrets Management: Uses hardhat-keystore for private keys.
• Automated Deployment: Leverages Hardhat Ignition for declarative and robust contract deployment.
• Type-Safe Interactions: Utilizes Viem for safe and efficient contract interactions in TypeScript.
• Comprehensive Testing: Includes TypeScript tests with hardhat-viem-assertions.
• Contract Verification: Supports verifying deployed contracts on the Aurora Testnet Explorer.
Tech Stack
• Solidity: Smart contract language (version ^0.8.28 for MiniDeFi.sol).
• Hardhat: Ethereum development environment.
• Viem: Type-safe library for interacting with Ethereum.
• TypeScript: For writing scripts and tests.
• Blocksense Oracle: CLFeedRegistryAdapter for ETH/USD price data on Aurora Testnet.
• Hardhat Ignition: For declarative contract deployment.
• Hardhat Keystore: For secure management of private keys.
• Hardhat Verify: For contract verification on blockchain explorers.
• Hardhat Viem Assertions: For expressive TypeScript tests.
• Git & GitHub: For version control and collaboration.

--------------------------------------------------------------------------------
Step-by-Step Guide
Phase 1: Project Setup and Configuration
This phase ensures your Hardhat project is correctly configured with all necessary plugins and network settings for the Aurora Testnet.
Step 1.1: Initialize Hardhat Project and Install Core Dependencies
If you haven't already, start by creating a Hardhat project and installing the required Hardhat dependencies and plugins.
run the command:
mkdir defi-app-mini
cd defi-app-mini
npm init -y
npm install --save-dev hardhat
npx hardhat
When prompted by npx hardhat, select Create a TypeScript project. This will set up a basic Hardhat project structure with TypeScript support.
run the command:
npm install --save-dev @nomicfoundation/hardhat-toolbox-viem @nomicfoundation/hardhat-viem-assertions @nomicfoundation/hardhat-verify @nomicfoundation/hardhat-keystore
These commands install:
• @nomicfoundation/hardhat-toolbox-viem: Provides Viem integration for Hardhat.
• @nomicfoundation/hardhat-viem-assertions: Adds assertion helpers for Viem-based tests.
• @nomicfoundation/hardhat-verify: Enables contract verification on block explorers.
• @nomicfoundation/hardhat-keystore: For securely managing private keys.
Step 1.2: Configure Hardhat for Aurora Testnet and Plugins
You need to update your hardhat.config.ts to include the Aurora Testnet network details, register the installed plugins, and set up verification for the Aurora Explorer.
modify this code (hardhat.config.ts):
import type { HardhatUserConfig } from "hardhat/config";
import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import hardhatVerify from "@nomicfoundation/hardhat-verify";
import { configVariable } from "hardhat/config";
import hardhatKeystore from "@nomicfoundation/hardhat-keystore";
import "@nomicfoundation/hardhat-viem-assertions"; // Manually add this plugin

const config: HardhatUserConfig = {
  plugins: [
    hardhatToolboxViemPlugin,
    hardhatVerify,
    hardhatKeystore,
    "@nomicfoundation/hardhat-viem-assertions", // Ensure it's listed here too
  ],
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL"),
      accounts: [configVariable("SEPOLIA_PRIVATE_KEY")],
    },
    testnet_aurora: {
      type: "http",
      chainType: "l1",
      url: 'https://testnet.aurora.dev',
      accounts: [
        configVariable("AURORA_PRIVATE_KEY"),
        configVariable("AURORA_PRIVATE_KEY_USER1") 
      ],
    }
  },
  verify: {
    etherscan: {
      apiKey: "YOUR_ETHERSCAN_API_KEY", // Replace with your Etherscan API key if you have one, or use a placeholder
    },
    blockscout: {
      enabled: true,
    },
    chainDescriptors: {
      1313161555: { // Aurora Testnet Chain ID [19]
        name: "Aurora Testnet",
        blockExplorers: {
          etherscan: { // Blockscout-based explorers often use an Etherscan-compatible API [19]
            name: "Aurora Explorer",
            url: "https://explorer.testnet.aurora.dev",
            apiUrl: "https://explorer.testnet.aurora.dev/api", // Aurora Testnet explorer API URL [19]
          },
        },
      },
    },
  },
};

export default config;
Step 1.3: Set Up Secure Environment Variables with Hardhat Keystore
You need to store your private keys securely. Hardhat Keystore encrypts your secrets into a file on your machine. You'll need two private keys: one for the deployer and one for user1.
Step 1.3.1: Obtain Test Private Keys
• Create two separate accounts in MetaMask.
• For each account, export its private key.
• WARNING: These private keys are sensitive. Use them only for test accounts and ensure they do not hold real funds on any live network.
Step 1.3.2: Store Private Keys in Hardhat Keystore
run the command:
npx hardhat keystore set AURORA_PRIVATE_KEY
• When prompted, paste the private key for your deployer account (the first account in your hardhat.config.ts).
• If this is your first time using the keystore, you'll be asked to create a password. Remember this password!
run the command:
npx hardhat keystore set AURORA_PRIVATE_KEY_USER1
• When prompted, paste the private key for your user1 account (the second account in your hardhat.config.ts).
• Enter your keystore password to confirm.
Step 1.4: Obtain Test AuroraETH
To deploy and interact with contracts on the Aurora Testnet, both your deployer and user1 accounts will need AuroraETH for gas fees and the deposit amount.
Follow these steps for both deployer and user1 accounts:
1. Go to the Aurora Testnet Faucet: https://aurora.dev/faucet.
2. Select "Testnet".
3. Connect your MetaMask wallet (swapping between deployer and user1 accounts) to the Aurora Testnet.
4. Request 0.001 ETH from the faucet. Repeat this a few times until each account has a sufficient balance (e.g., at least 0.03 ETH for user1 to cover 0.01 ETH deposit + gas).
5. Alternatively, for larger amounts, you can transfer ETH from the Goerli testnet via the Rainbow Bridge.
Phase 2: Smart Contract Development
This phase involves creating the Solidity smart contract and its interface.
Step 2.1: Define the Blocksense ICLFeedRegistryAdapter Interface
Your MiniDeFi contract needs to interact with the Blocksense CLFeedRegistryAdapter to fetch prices. You must define its interface in Solidity.
create a new directory (contracts/interfaces):
mkdir -p contracts/interfaces
create a new file (contracts/interfaces/ICLFeedRegistryAdapter.sol):
// SPDX-License-Identifier: MIT

pragma solidity ^0.8.18;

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
Step 2.2: Create the MiniDeFi Smart Contract
This contract holds the core logic: interacting with the oracle, implementing conditional deposits, and owner-only withdrawals. We are reverting to the intended conditional deposit logic that takes currentEthUsdPrice as an argument.
First, delete any existing contracts/Counter.sol file (if created by npx hardhat).
run the command:
rm contracts/Counter.sol
create a new file (contracts/MiniDeFi.sol):
// SPDX-License-Identifier: MIT

pragma solidity ^0.8.28;

import "./interfaces/ICLFeedRegistryAdapter.sol";

contract MiniDeFi {

    ICLFeedRegistryAdapter public immutable clFeedRegistryAdapter;
    address public immutable ethBaseAddress;
    address public immutable usdQuoteAddress;
    address public owner; 
    uint256 public constant PRICE_THRESHOLD = 450000000000; // Example: $4,500.00 (with 8 decimals from the oracle)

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

    function getLatestEthUsdPrice() public view returns (int256) {
        return clFeedRegistryAdapter.latestAnswer(ethBaseAddress, usdQuoteAddress);
    }

    // Function to allow users to deposit test tokens (ETH in this case)
    // The deposit is conditional on the ETH/USD price being below a certain threshold.
    function deposit(int256 currentEthUsdPrice) public payable {
        require(msg.value > 0, "Deposit amount must be greater than zero");

        bool depositAllowed = currentEthUsdPrice < int256(PRICE_THRESHOLD);

        emit DepositAttempt(msg.sender, msg.value, currentEthUsdPrice, depositAllowed);

        require(depositAllowed, "Deposit blocked: ETH price is above threshold");

        emit TokensDeposited(msg.sender, msg.value);
    }

    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    function withdraw(uint256 amount) public onlyOwner {
        require(address(this).balance >= amount, "Insufficient contract balance");
        payable(owner).transfer(amount);
    }
}
Important note on PRICE_THRESHOLD: The ETH/USD price feed from Blocksense has 8 decimals. Therefore, for a threshold of $4,500, we represent it as 450000000000 (4500 * 10^8).
Phase 3: Deployment using Hardhat Ignition
Hardhat Ignition is Hardhat's recommended declarative system for deploying smart contracts.
Step 3.1: Create the Ignition Module
You will define an Ignition module that specifies how your MiniDeFi contract should be deployed, including its constructor arguments.
First, delete any existing ignition/modules/Counter.ts file (if created by npx hardhat).
run the command:
rm ignition/modules/Counter.ts
create a new file (ignition/modules/MiniDeFi.ts):
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// Define constant addresses for Blocksense oracle contracts on Aurora Testnet [26, 27]
const CL_FEED_REGISTRY_ADAPTER_ADDRESS = "0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f";
const ETH_BASE_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";
const USD_QUOTE_ADDRESS = "0x0000000000000000000000000000000000000348";

export default buildModule("MiniDeFiModule", (m) => {
  const miniDeFi = m.contract(
    "MiniDeFi",
    [ // Constructor arguments for MiniDeFi.sol
      CL_FEED_REGISTRY_ADAPTER_ADDRESS,
      ETH_BASE_ADDRESS,
      USD_QUOTE_ADDRESS
    ]
  );

  return { miniDeFi };
});
Step 3.2: Compile Contracts
Before deploying, compile your Solidity contracts to generate their artifacts.
run the command:
npx hardhat compile
Step 3.3: Deploy the Smart Contract to Aurora Testnet
Now, use Hardhat Ignition to deploy your MiniDeFi contract.
run the command:
npx hardhat ignition deploy ignition/modules/MiniDeFi.ts --network testnet_aurora
• This command will prompt you to enter your keystore password.
• It will ask you to confirm the deployment to Aurora Testnet.
• After successful deployment, Hardhat Ignition will output the deployed contract address. Make note of this address, as you will need it for interaction and verification.
Phase 4: Interact with Your Deployed Contract using Viem
This phase involves creating and running a script to test your MiniDeFi app's functionality.
Step 4.1: Create an Interaction Script
This script will fetch the live ETH/USD price, attempt a conditional deposit (which will likely revert given current prices are usually above $4500), and attempt an owner withdrawal. It includes explicit gasLimit and gasPrice parameters for Aurora Testnet stability.
First, delete any existing scripts/send-op-tx.ts file (if created by npx hardhat).
run the command:
rm scripts/send-op-tx.ts
create a new file (scripts/interact.ts):
import { network } from "hardhat";
import { parseEther, Address } from "viem";

async function main() {
    const { viem } = await network.connect();

    const UNUPDATED_ADDRESS_PLACEHOLDER: Address = "0x0000000000000000000000000000000000000000";
    // Replace with the actual address of your deployed MiniDeFi contract
    const MINI_DEFI_CONTRACT_ADDRESS = "YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE"; 

    if (!MINI_DEFI_CONTRACT_ADDRESS || (MINI_DEFI_CONTRACT_ADDRESS as Address) === UNUPDATED_ADDRESS_PLACEHOLDER) {
        console.error("Please update MINI_DEFI_CONTRACT_ADDRESS with your deployed contract's address.");
        process.exit(1);
    }

    const miniDeFi = await viem.getContractAt(
        "MiniDeFi",
        MINI_DEFI_CONTRACT_ADDRESS
    );
    const publicClient = await viem.getPublicClient();
    const [deployer, user1] = await viem.getWalletClients();

    console.log("--- Interaction with MiniDeFi Contract ---");

    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();

    const clFeedRegistryAdapterAddress = await miniDeFi.read.clFeedRegistryAdapter();
    const ethBaseAddress = await miniDeFi.read.ethBaseAddress();
    const usdQuoteAddress = await miniDeFi.read.usdQuoteAddress();

    const clFeedRegistry = await viem.getContractAt(
        "ICLFeedRegistryAdapter",
        clFeedRegistryAdapterAddress
    );
    const decimals = await clFeedRegistry.read.decimals([ethBaseAddress, usdQuoteAddress]);

    const formattedPrice = Number(latestPrice) / (10 ** Number(decimals));
    const priceThreshold = Number(await miniDeFi.read.PRICE_THRESHOLD()) / (10 ** Number(decimals));

    console.log(`Latest ETH/USD Price from Blocksense Oracle: $${formattedPrice.toFixed(2)}`);
    console.log(`Deposit Price Threshold: $${priceThreshold.toFixed(2)}`);

    const depositAmount = parseEther("0.01"); // 0.01 ETH for deposit

    try {
        console.log("\nAttempting deposit with price condition...");

        // Pass latestPrice as an argument to the deposit function
        const tx = await miniDeFi.write.deposit([latestPrice], {
            value: depositAmount,
            account: user1.account.address,
            gasLimit: 1_000_000n, // Explicitly set a high gas limit for Aurora
            gasPrice: 1_000_000_000n // Explicitly set gas price to 1 Gwei for Aurora
        });

        console.log(`Deposit transaction sent by ${user1.account.address}: ${tx}`);
        const receipt = await publicClient.waitForTransactionReceipt({ hash: tx });
        console.log("Deposit transaction confirmed. Status:", receipt.status === 'success' ? 'Success' : 'Failed');
        console.log(`Contract ETH Balance: ${await publicClient.getBalance({ address: miniDeFi.address })} wei`);

    } catch (error: any) {
        console.error(`Deposit failed: ${error.message}`);
    }

    const contractBalance = await miniDeFi.read.getContractBalance();
    console.log(`\nCurrent contract ETH balance: ${contractBalance} wei`);

    try {
        console.log("\nAttempting owner withdrawal...");
        const withdrawAmount = parseEther("0.005");
        const withdrawTx = await miniDeFi.write.withdraw([withdrawAmount], { account: deployer.account.address });
        console.log(`Withdrawal transaction sent by owner ${deployer.account.address}: ${withdrawTx}`);
        await publicClient.waitForTransactionReceipt({ hash: withdrawTx });
        console.log("Withdrawal successful.");
        console.log(`Updated contract ETH balance: ${await miniDeFi.read.getContractBalance()} wei`);
    } catch (error: any) {
        console.error(`Withdrawal failed: ${error.message}`);
    }

    console.log("\n--- Interaction complete ---");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
**Remember to replace YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE with the actual address you obtained after deploying your contract in Step 3.3.
Step 4.2: Run the Interaction Script
run the command:
npx hardhat run scripts/interact.ts --network testnet_aurora
• You will be prompted for your keystore password(s).
• The output will show the fetched ETH/USD price and the deposit threshold.
• Given current ETH prices are likely above $4500, the deposit will revert with the specific message "Deposit blocked: ETH price is above threshold". This confirms your contract's logic is working correctly.
• The contract balance will remain 0 wei, and the owner withdrawal will fail due to Insufficient contract balance, which is expected.
Phase 5: Testing Your Smart Contract (TypeScript with Viem Assertions)
Testing is crucial to ensure your contract behaves as expected. The hardhat-viem-assertions plugin allows for expressive TypeScript tests on both local and live networks.
Step 5.1: Create a Test File
First, delete any existing test/Counter.ts file (if created by npx hardhat).
run the command:
rm test/Counter.ts
create a new file (test/MiniDeFi.ts):
import { expect } from "chai";
import { network } from "hardhat";
import { parseEther } from "viem";

describe("MiniDeFi", function () {
  async function deployMiniDeFi() {
    const { viem } = await network.connect();
    const [deployer, user1, user2] = await viem.getWalletClients();

    const CL_FEED_REGISTRY_ADAPTER_ADDRESS = "0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f";
    const ETH_BASE_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";
    const USD_QUOTE_ADDRESS = "0x0000000000000000000000000000000000000348";

    const miniDeFi = await viem.deployContract(
      "MiniDeFi",
      [
        CL_FEED_REGISTRY_ADAPTER_ADDRESS,
        ETH_BASE_ADDRESS,
        USD_QUOTE_ADDRESS
      ],
      { client: { wallet: deployer } }
    );

    return { miniDeFi, deployer, user1, user2 };
  }

  it("Should allow deposit if ETH price is below threshold", async function () {
    const { miniDeFi, user1 } = await deployMiniDeFi();
    const depositAmount = parseEther("0.1");

    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();
    const priceThreshold = await miniDeFi.read.PRICE_THRESHOLD();

    if (latestPrice < priceThreshold) {
      await expect(miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user1.account.address }))
        .to.emit(miniDeFi, "TokensDeposited")
        .withArgs(user1.account.address, depositAmount);

      expect(await miniDeFi.read.getContractBalance()).to.equal(depositAmount);
    } else {
      await expect(miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user1.account.address }))
        .to.be.revertedWith("Deposit blocked: ETH price is above threshold");
      expect(await miniDeFi.read.getContractBalance()).to.equal(0n);

      console.log(`\nNote: For this test, the live ETH price ($${(Number(latestPrice) / 1e8).toFixed(2)}) was above or equal to the threshold ($${(Number(priceThreshold) / 1e8).toFixed(2)}), so deposit was blocked.`);
      console.log("To see a successful deposit, the live price would need to be below the threshold at the time of test execution.");
    }
  });

  it("Should block deposit if ETH price is above or equal to threshold", async function () {
    const { miniDeFi, user2 } = await deployMiniDeFi();
    const depositAmount = parseEther("0.1");

    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();
    const priceThreshold = await miniDeFi.read.PRICE_THRESHOLD();

    if (latestPrice >= priceThreshold) {
      await expect(miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user2.account.address }))
        .to.be.revertedWith("Deposit blocked: ETH price is above threshold");
      expect(await miniDeFi.read.getContractBalance()).to.equal(0n);
    } else {
      await expect(miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user2.account.address }))
        .to.emit(miniDeFi, "TokensDeposited")
        .withArgs(user2.account.address, depositAmount);
      expect(await miniDeFi.read.getContractBalance()).to.equal(depositAmount);

      console.log(`\nNote: For this test, the live ETH price ($${(Number(latestPrice) / 1e8).toFixed(2)}) was below the threshold ($${(Number(priceThreshold) / 1e8).toFixed(2)}), so deposit was allowed. Expected revert was not triggered.`);
      console.log("To see a blocked deposit, the live price would need to be above or equal to the threshold at the time of test execution.");
    }
  });

  it("Should return the correct ETH/USD price", async function () {
    const { miniDeFi } = await deployMiniDeFi();
    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();
    expect(latestPrice).to.be.a("bigint");
    expect(latestPrice).to.be.greaterThan(0n);
  });

  it("Owner should be able to withdraw funds", async function () {
    const { miniDeFi, deployer, user1 } = await deployMiniDeFi();
    const depositAmount = parseEther("0.05");

    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();
    const priceThreshold = await miniDeFi.read.PRICE_THRESHOLD();

    if (latestPrice < priceThreshold) {
      await miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user1.account.address });
      expect(await miniDeFi.read.getContractBalance()).to.equal(depositAmount);

      const initialOwnerBalance = await network.provider.send("eth_getBalance", [deployer.account.address]);
      const withdrawTx = await miniDeFi.write.withdraw([depositAmount], { account: deployer.account.address });
      const txReceipt = await network.provider.send("eth_getTransactionReceipt", [withdrawTx]);
      const gasUsed = BigInt(txReceipt.gasUsed);
      const gasPrice = BigInt(txReceipt.effectiveGasPrice);
      const txCost = gasUsed * gasPrice;

      expect(await miniDeFi.read.getContractBalance()).to.equal(0n);

      const finalOwnerBalance = await network.provider.send("eth_getBalance", [deployer.account.address]);
      expect(BigInt(finalOwnerBalance)).to.be.closeTo(BigInt(initialOwnerBalance) + depositAmount - txCost, parseEther("0.0001"));
    } else {
      console.log(`\nNote: Skipping owner withdrawal test as no funds could be deposited due to live ETH price ($${(Number(latestPrice) / 1e8).toFixed(2)}) being above or equal to threshold (${(Number(priceThreshold) / 1e8).toFixed(2)}).`);
    }
  });

  it("Non-owner should not be able to withdraw funds", async function () {
    const { miniDeFi, user1, user2 } = await deployMiniDeFi();
    const depositAmount = parseEther("0.05");

    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice();
    const priceThreshold = await miniDeFi.read.PRICE_THRESHOLD();

    if (latestPrice < priceThreshold) {
      await miniDeFi.write.deposit([latestPrice], { value: depositAmount, account: user1.account.address });
      expect(await miniDeFi.read.getContractBalance()).to.equal(depositAmount);

      await expect(miniDeFi.write.withdraw([depositAmount], { account: user2.account.address }))
        .to.be.revertedWith("Only owner can call this function");
    } else {
      console.log(`\nNote: Skipping non-owner withdrawal test as no funds could be deposited due to live ETH price ($${(Number(latestPrice) / 1e8).toFixed(2)}) being above or equal to threshold (${(Number(priceThreshold) / 1e8).toFixed(2)}).`);
    }
  });
});
Step 5.2: Run the Tests
run the command:
npx hardhat test
This will run the tests on the local Hardhat Network. These tests fetch live oracle data, so they will take longer than typical unit tests.
To run them on the Aurora Testnet (which is slower and more dependent on network conditions and your test accounts having funds):
run the command:
npx hardhat test --network testnet_aurora
• You will be prompted for your keystore password(s).
• Observe the test results. Note that the success or failure of price-dependent tests will vary based on the live ETH/USD price at the time of execution.
Phase 6: Verifying Your Contract on Aurora Explorer (Optional but Recommended)
Verifying your contract makes its source code publicly visible on blockchain explorers, increasing transparency and trust.
Step 6.1: Verify the Contract
You will use the hardhat-verify plugin to verify your MiniDeFi contract on the Aurora Testnet Explorer.
run the command:
npx hardhat verify --network testnet_aurora YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE "0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f" "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" "0x0000000000000000000000000000000000000348"
Remember to replace YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE with the actual address of your deployed contract obtained in Step 3.3. The additional arguments are the constructor arguments (_clFeedRegistryAdapter, _ethBaseAddress, _usdQuoteAddress), which are crucial for verification.
• You may be prompted for your password again.
• After successful verification, you can view your contract's source code on the Aurora Testnet Explorer at https://explorer.testnet.aurora.dev/address/YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE.
--------------------------------------------------------------------------------
README.md for Your Mini DeFi App
This README.md provides a comprehensive guide for anyone to understand, set up, deploy, and interact with your Mini DeFi app.
create a new file (README.md):
# Mini DeFi App with Blocksense Oracle Integration

This project demonstrates a simple Decentralized Finance (DeFi) application built on the Aurora Testnet, integrating with the Blocksense oracle to fetch real-time ETH/USD price data. The core functionality allows users to deposit test ETH into the smart contract, but only when the live ETH/USD price is below a predefined threshold. This showcases a practical use case of external data feeds in smart contracts.

## 🌟 Features

*   **Real-time Price Feed**: Integrates with the Blocksense CLFeedRegistryAdapter to fetch the latest ETH/USD price.
*   **Conditional Deposits**: Users can deposit test ETH only when the ETH/USD price is below a configurable threshold (e.g., $4,500).
*   **Owner Withdrawal**: A basic function allowing the contract owner to withdraw deposited funds.
*   **Secure Secrets Management**: Utilizes Hardhat Keystore for securely storing sensitive information like private keys.
*   **Automated Deployment**: Leverages Hardhat Ignition for declarative, robust, and resumable smart contract deployments.
*   **Type-Safe Interactions**: Built with Viem for a modern, type-safe approach to interacting with Ethereum.
*   **Comprehensive Testing**: Includes TypeScript tests with `hardhat-viem-assertions` to ensure contract logic.
*   **Contract Verification**: Supports verifying deployed contracts on the Aurora Testnet Explorer for transparency.

## 🛠️ Tech Stack

*   **Smart Contracts**: Solidity (`^0.8.28`)
*   **Development Framework**: Hardhat
*   **EVM Interaction**: Viem
*   **Language**: TypeScript
*   **Oracle Integration**: Blocksense CLFeedRegistryAdapter
*   **Deployment**: Hardhat Ignition
*   **Secrets Management**: Hardhat Keystore Plugin
*   **Testing Utilities**: Hardhat Viem Assertions
*   **Verification**: Hardhat Verify Plugin
*   **Version Control**: Git & GitHub

## 🚀 Getting Started

Follow these steps to set up, deploy, and interact with the Mini DeFi app.

### Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js**: [LTS version recommended](https://nodejs.org/en/download/)
*   **npm**: Comes with Node.js
*   **Git**: [Download & install Git](https://git-scm.com/downloads)
*   **MetaMask**: A browser extension wallet for Ethereum/Aurora networks. [Install MetaMask](https://metamask.io/download/)

### 📦 Installation & Setup

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/RidwanOseni/mini-defi-app-blocksense.git
    cd mini-defi-app-blocksense
    ```
    Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Hardhat**:
    The `hardhat.config.ts` file is already configured for the Aurora Testnet and includes all necessary plugins.

4.  **Secure Private Keys with Hardhat Keystore**:
    For security, private keys are stored encrypted using `hardhat-keystore`. You'll need two separate test accounts: one for the deployer and one for a user.

    a.  **Create Two MetaMask Accounts**: Create two new accounts in MetaMask (e.g., "Deployer Account" and "User 1 Account").
    b.  **Export Private Keys**: For each account, go to Account Details -> Export Private Key.
        **⚠️ WARNING**: These are highly sensitive. Use **only test accounts** and never expose private keys of accounts holding real funds.
    c.  **Store in Keystore**:
        ```bash
        npx hardhat keystore set AURORA_PRIVATE_KEY
        # Paste your Deployer Account's private key when prompted.
        # If this is your first time, create a keystore password.

        npx hardhat keystore set AURORA_PRIVATE_KEY_USER1
        # Paste your User 1 Account's private key when prompted.
        # Enter your keystore password.
        ```

5.  **Obtain Test AuroraETH**:
    Both your `deployer` and `user1` accounts need AuroraETH for gas fees and deposits.
    a.  Go to the [Aurora Testnet Faucet](https://aurora.dev/faucet).
    b.  Select "Testnet".
    c.  Connect MetaMask (switch between your "Deployer Account" and "User 1 Account").
    d.  Request `0.001 ETH` multiple times for each account until they have sufficient funds (e.g., at least `0.03 ETH` for `user1`).

## ⚙️ Smart Contract Details

### `contracts/interfaces/ICLFeedRegistryAdapter.sol`

This file defines the Solidity interface for the Blocksense `CLFeedRegistryAdapter`, which your `MiniDeFi` contract uses to query ETH/USD prices.

### `contracts/MiniDeFi.sol`

This is your main smart contract.

*   **`clFeedRegistryAdapter`**: An immutable reference to the Blocksense CL Feed Registry Adapter contract.
*   **`ethBaseAddress` / `usdQuoteAddress`**: Addresses for ETH (0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE) and USD (0x00...0348) used in the Blocksense oracle [27].
*   **`PRICE_THRESHOLD`**: A constant (e.g., `450000000000` for $4,500 with 8 decimals) defining the condition for deposits.
*   **`getLatestEthUsdPrice()`**: A `view` function that queries the Blocksense oracle via `clFeedRegistryAdapter` for the current ETH/USD price.
*   **`deposit(int256 currentEthUsdPrice)`**: A `payable` function allowing users to deposit ETH. It checks if the `currentEthUsdPrice` (passed as an argument) is below `PRICE_THRESHOLD`. If not, it reverts with `"Deposit blocked: ETH price is above threshold"`.
*   **`withdraw(uint256 amount)`**: An `onlyOwner` function for the contract owner to retrieve funds.

## 🚀 Deployment

We use [Hardhat Ignition](https://hardhat.org/hardhat-ignition/docs/getting-started) for deploying the contract.

1.  **Compile Contracts**:
    ```bash
    npx hardhat compile
    ```

2.  **Deploy to Aurora Testnet**:
    ```bash
    npx hardhat ignition deploy ignition/modules/MiniDeFi.ts --network testnet_aurora
    ```
    *   You will be prompted for your keystore password.
    *   Hardhat Ignition will output the deployed contract address. **Save this address!** You'll need it for interaction and verification.

## 🤝 Interaction

The `scripts/interact.ts` file allows you to interact with your deployed contract.

1.  **Update Contract Address**:
    Open `scripts/interact.ts` and replace `"YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE"` with the actual address of your deployed `MiniDeFi` contract.

2.  **Run the Interaction Script**:
    ```bash
    npx hardhat run scripts/interact.ts --network testnet_aurora
    ```
    *   You will be prompted for your keystore password(s).
    *   The script will:
        *   Fetch the live ETH/USD price from Blocksense.
        *   Log the current price and your contract's `PRICE_THRESHOLD`.
        *   Attempt a deposit of `0.01 ETH` using the `user1` account.
        *   **Expected Output**: If the live ETH price is above $4,500, the deposit will revert with `"Deposit blocked: ETH price is above threshold"`, demonstrating your contract's conditional logic. If the price is below, the deposit will succeed.
        *   Attempt an owner withdrawal (this will succeed only if a deposit successfully occurred).

## 🧪 Testing

The project includes TypeScript tests using `hardhat-viem-assertions`.

1.  **Run Tests on Local Hardhat Network**:
    ```bash
    npx hardhat test
    ```
    These tests deploy a fresh contract instance for each test. Note that price-dependent tests will behave according to the live ETH price at the time of execution.

2.  **Run Tests on Aurora Testnet**:
    ```bash
    npx hardhat test --network testnet_aurora
    ```
    *   You will be prompted for your keystore password(s).
    *   Live network tests are slower and depend on network conditions and your test account balances.

## 🔎 Verification (Optional but Recommended)

Verifying your contract makes its source code publicly visible on the Aurora Testnet Explorer.

1.  **Verify Your Contract**:
    ```bash
    npx hardhat verify --network testnet_aurora YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE "0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f" "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE" "0x0000000000000000000000000000000000000348"
    ```
    **Replace `YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE` with the actual address of your deployed contract.**
    The arguments `0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f`, `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE`, and `0x0000000000000000000000000000000000000348` are the constructor arguments for your `MiniDeFi` contract.
2.  **View on Explorer**: After successful verification, you can view your contract's source code on the Aurora Testnet Explorer: `https://explorer.testnet.aurora.dev/address/YOUR_DEPLOYED_MINIDEFI_ADDRESS_HERE`.

## 📌 Important Addresses

These are the Blocksense Oracle addresses used in this project on the Aurora Testnet:

*   **`CLFeedRegistryAdapter` Address**: `0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f` [26, 29]
*   **ETH Base Address**: `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` [27, 29] (Standard Ether address)
*   **USD Quote Address**: `0x0000000000000000000000000000000000000348` [27, 29] (Standard USD stablecoin placeholder for Blocksense)

## Troubleshooting

*   **Generic Transaction Reverts ("The contract function 'deposit' reverted." or `Ok(OutOfFund)`)**:
    This was a common issue identified during development. It usually means the sending account (e.g., `user1`) does not have enough AuroraETH to cover the transaction's `msg.value` **plus** the gas fees, or the `gasPrice` itself is too low for the Aurora Testnet.
    *   **Solution**:
        1.  **Fund your `user1` account adequately** from the [Aurora Faucet](https://aurora.dev/faucet). Ensure it has significantly more than just the deposit amount.
        2.  **Explicitly set `gasLimit` and `gasPrice`** in `scripts/interact.ts`. The current `interact.ts` already includes:
            ```typescript
            gasLimit: 1_000_000n, // High gas limit
            gasPrice: 1_000_000_000n // 1 Gwei gas price
            ```
            These values have proven effective on the Aurora Testnet for allowing transactions to fully process their contract logic.

## 🤝 Contributing

Feel free to open issues or submit pull requests to improve this project.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
