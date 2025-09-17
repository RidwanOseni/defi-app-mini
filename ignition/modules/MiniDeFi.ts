import { buildModule } from "@nomicfoundation/hardhat-ignition/modules"; // Import buildModule [22]

// Define constant addresses from parameters.txt [5, 21]
const CL_FEED_REGISTRY_ADAPTER_ADDRESS = "0xfc05C4BC7C9D2F131CA8c3571C3f07c47D92738f";
const ETH_BASE_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";
const USD_QUOTE_ADDRESS = "0x0000000000000000000000000000000000000348";

export default buildModule("MiniDeFiModule", (m) => { // Module ID "MiniDeFiModule" [22]
  const miniDeFi = m.contract( // Deploy the MiniDeFi contract [20]
    "MiniDeFi", // Contract name
    [ // Constructor arguments for MiniDeFi.sol
      CL_FEED_REGISTRY_ADAPTER_ADDRESS,
      ETH_BASE_ADDRESS,
      USD_QUOTE_ADDRESS
    ]
  );

  return { miniDeFi }; // Return the deployed contract Future [23]
});