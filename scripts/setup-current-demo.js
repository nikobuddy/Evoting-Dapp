const hre = require("hardhat");

async function main() {
  console.log("Setting up demo election...\n");

  // Use the deployed contract address
  const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
  
  const Election = await hre.ethers.getContractFactory("Election");
  const election = await Election.attach(contractAddress);

  const [admin, voter1, voter2, voter3] = await hre.ethers.getSigners();

  // Add candidates
  console.log("1. Adding candidates...");
  let tx = await election.addCandidate("Alice Johnson");
  await tx.wait();
  console.log("  ✓ Added: Alice Johnson");

  tx = await election.addCandidate("Bob Smith");
  await tx.wait();
  console.log("  ✓ Added: Bob Smith");

  tx = await election.addCandidate("Charlie Davis");
  await tx.wait();
  console.log("  ✓ Added: Charlie Davis");

  // Register voters
  console.log("\n2. Registering voters...");
  const voters = [voter1.address, voter2.address, voter3.address];
  tx = await election.registerVoters(voters);
  await tx.wait();
  console.log(`  ✓ Registered ${voters.length} voters`);
  voters.forEach((addr, i) => console.log(`    - Voter ${i+1}: ${addr}`));

  // Start voting
  console.log("\n3. Starting election...");
  tx = await election.startVoting();
  await tx.wait();
  console.log("  ✓ Voting started!");

  console.log("\n✅ Demo setup complete!");
  console.log("\n📋 Summary:");
  console.log("  - Contract: " + contractAddress);
  console.log("  - Admin: " + admin.address);
  console.log("  - Candidates: 3");
  console.log("  - Registered Voters: 3");
  console.log("  - Status: Voting Open");
  console.log("\n🎯 Now you can:");
  console.log("  1. Refresh the frontend");
  console.log("  2. Connect with voter accounts to cast votes");
  console.log("  3. End voting as admin to see winner");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

