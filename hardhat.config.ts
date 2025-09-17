import type { HardhatUserConfig } from "hardhat/config";
import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import hardhatVerify from "@nomicfoundation/hardhat-verify";
import { configVariable } from "hardhat/config";
import hardhatKeystore from "@nomicfoundation/hardhat-keystore";

const config: HardhatUserConfig = {
  plugins: [
    hardhatToolboxViemPlugin,
    hardhatVerify,
    hardhatKeystore,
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
      // This is the crucial change: include both private keys.
      // The first one will be 'deployer', the second will be 'user1'.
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
  },
  chainDescriptors: {
    1313161555: { // Aurora Testnet Chain ID
      name: "Aurora Testnet",
      blockExplorers: {
        etherscan: { // Blockscout-based explorers often use an Etherscan-compatible API
          name: "Aurora Explorer",
          url: "https://explorer.testnet.aurora.dev",
          apiUrl: "https://explorer.testnet.aurora.dev/api", // Aurora Testnet explorer API URL
        },
      },
    },
  },
};

export default config;