const hre = require("hardhat");

async function main() {
  console.log("🔍 Verifying Contract Deployment...\n");

  const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  
  try {
    // Try to get contract
    const Election = await hre.ethers.getContractFactory("Election");
    const election = await Election.attach(contractAddress);

    // Test contract calls
    console.log("📋 Contract Information:");
    console.log("  Address:", contractAddress);
    
    const owner = await election.owner();
    console.log("  Owner:", owner);
    
    const name = await election.electionName();
    console.log("  Election Name:", name);
    
    const state = await election.state();
    console.log("  State:", state === 0n ? "Created" : state === 1n ? "Voting" : "Ended");
    
    const candidatesCount = await election.candidatesCount();
    console.log("  Candidates Count:", candidatesCount.toString());
    
    const votersCount = await election.getVotersCount();
    console.log("  Registered Voters:", votersCount.toString());

    console.log("\n✅ Contract is working correctly!");
    console.log("\n📝 What to check in your browser:");
    console.log("  1. Open Browser Console (F12)");
    console.log("  2. Check what network MetaMask is connected to");
    console.log("  3. It should be: Hardhat Local (Chain ID: 31337)");
    console.log("  4. RPC URL should be: http://127.0.0.1:8545");
    console.log("\n⚠️  Your current address:", "0xBd56a601a7e64b7384d0709914Ba0a29AA0390e8");
    console.log("  This is NOT a Hardhat test account!");
    console.log("\n✨ Solution:");
    console.log("  1. In MetaMask, make sure you're on 'Hardhat Local' network");
    console.log("  2. Switch to one of the Hardhat test accounts, or");
    console.log("  3. Import a Hardhat test account using private key:");
    console.log("     Admin: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80");
    console.log("     Voter1: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d");

  } catch (error) {
    console.error("❌ Error connecting to contract:");
    console.error(error.message);
    console.log("\n🔧 This might mean:");
    console.log("  1. Hardhat node is not running");
    console.log("  2. Contract not deployed");
    console.log("  3. Wrong network selected");
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

