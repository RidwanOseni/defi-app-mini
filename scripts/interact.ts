import { network } from "hardhat";
import { parseEther, Address } from "viem"; // Import Address type from viem

async function main() {
    const { viem } = await network.connect();

    // Define the placeholder string as a dummy valid address.
    const UNUPDATED_ADDRESS_PLACEHOLDER: Address = "0x0000000000000000000000000000000000000000";

    // Set this to the actual address of your deployed MiniDeFi contract.
    const MINI_DEFI_CONTRACT_ADDRESS = "0x2e87c81eC65C153c5326EbD05691a6CD830040F3"; // Your actual deployed address

    if (!MINI_DEFI_CONTRACT_ADDRESS || (MINI_DEFI_CONTRACT_ADDRESS as Address) === UNUPDATED_ADDRESS_PLACEHOLDER) {
        console.error("Please update MINI_DEFI_CONTRACT_ADDRESS with your deployed contract's address.");
        process.exit(1);
    }

    // Get a type-safe Viem contract instance
    const miniDeFi = await viem.getContractAt(
        "MiniDeFi",
        MINI_DEFI_CONTRACT_ADDRESS
    );

    // Get public client to read chain state
    const publicClient = await viem.getPublicClient();

    // Get wallet clients for sending transactions
    const [deployer, user1] = await viem.getWalletClients();

    console.log("--- Interaction with MiniDeFi Contract ---");

    // 1. Get the latest ETH/USD price (this call is outside the deposit transaction context)
    const latestPrice = await miniDeFi.read.getLatestEthUsdPrice(); // Call view function

    // First, retrieve the address of the CLFeedRegistryAdapter from the MiniDeFi contract
    const clFeedRegistryAdapterAddress = await miniDeFi.read.clFeedRegistryAdapter();
    
    // Then, retrieve the base and quote asset addresses
    const ethBaseAddress = await miniDeFi.read.ethBaseAddress();
    const usdQuoteAddress = await miniDeFi.read.usdQuoteAddress();

    // Create a Viem contract instance for the ICLFeedRegistryAdapter using its address
    const clFeedRegistry = await viem.getContractAt(
        "ICLFeedRegistryAdapter",
        clFeedRegistryAdapterAddress
    );

    // Now call the decimals function on the clFeedRegistry instance
    const decimals = await clFeedRegistry.read.decimals([ethBaseAddress, usdQuoteAddress]);

    const formattedPrice = Number(latestPrice) / (10 ** Number(decimals));
    const priceThreshold = Number(await miniDeFi.read.PRICE_THRESHOLD()) / (10 ** Number(decimals));

    console.log(`Latest ETH/USD Price from Blocksense Oracle: $${formattedPrice.toFixed(2)}`);
    console.log(`Deposit Price Threshold: $${priceThreshold.toFixed(2)}`);

    // 2. Attempt a deposit
    const depositAmount = parseEther("0.01"); // Using 0.01 ETH for deposit

    try {
        console.log("\nAttempting deposit..."); // Updated message, no "price condition" for now

        // Send a transaction to the simplified deposit function (no arguments)
        const tx = await miniDeFi.write.deposit({
            value: depositAmount,
            account: user1.account.address, // Deposit from user1's account
            gasLimit: 1_000_000n, // Keep high gas limit
            gasPrice: 1_000_000_000n // Explicitly set gas price to 1 Gwei
        });

        console.log(`Deposit transaction sent by ${user1.account.address}: ${tx}`);

        const receipt = await publicClient.waitForTransactionReceipt({ hash: tx });
        console.log("Deposit transaction confirmed. Status:", receipt.status === 'success' ? 'Success' : 'Failed');

        console.log(`Contract ETH Balance: ${await publicClient.getBalance({ address: miniDeFi.address })} wei`);

    } catch (error: any) {
        console.error(`Deposit failed: ${error.message}`);
    }

    // 3. Check contract balance
    const contractBalance = await miniDeFi.read.getContractBalance();
    console.log(`\nCurrent contract ETH balance: ${contractBalance} wei`);

    // 4. (Optional) Owner withdrawal demonstration
    // This part assumes 'deployer' is the owner of the contract.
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