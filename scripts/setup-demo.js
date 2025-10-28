const hre = require("hardhat");

async function main() {
  // Get signers
  const [admin, voter1, voter2, voter3] = await hre.ethers.getSigners();

  console.log("Setting up demo election...");
  console.log("Admin address:", admin.address);

  // Get deployed contract address (you need to update this after deployment)
  const contractAddress = process.env.CONTRACT_ADDRESS || "YOUR_CONTRACT_ADDRESS";
  
  if (contractAddress === "YOUR_CONTRACT_ADDRESS") {
    console.error("Please set CONTRACT_ADDRESS environment variable");
    process.exit(1);
  }

  const Election = await hre.ethers.getContractFactory("Election");
  const election = await Election.attach(contractAddress);

  // Add candidates
  console.log("\n1. Adding candidates...");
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

  // Start voting
  console.log("\n3. Starting election...");
  tx = await election.startVoting();
  await tx.wait();
  console.log("  ✓ Voting started!");

  // Cast votes
  console.log("\n4. Casting votes...");
  tx = await election.connect(voter1).vote(1);
  await tx.wait();
  console.log("  ✓ Voter 1 voted for Alice");

  tx = await election.connect(voter2).vote(2);
  await tx.wait();
  console.log("  ✓ Voter 2 voted for Bob");

  tx = await election.connect(voter3).vote(1);
  await tx.wait();
  console.log("  ✓ Voter 3 voted for Alice");

  // Display results
  console.log("\n5. Current results:");
  const candidates = await election.getAllCandidates();
  candidates.forEach(c => {
    console.log(`  ${c.name}: ${c.voteCount} votes`);
  });

  console.log("\n✓ Demo setup complete!");
  console.log("\nYou can now:");
  console.log("  - View the election in the frontend");
  console.log("  - End voting (as admin)");
  console.log("  - See the winner");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

