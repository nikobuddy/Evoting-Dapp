const hre = require("hardhat");

async function main() {
  console.log("Deploying Election contract...");

  // Get the contract factory
  const Election = await hre.ethers.getContractFactory("Election");
  
  // Deploy the contract
  const electionName = "Presidential Election 2024";
  const election = await Election.deploy(electionName);

  await election.waitForDeployment();

  const address = await election.getAddress();
  console.log(`Election contract deployed to: ${address}`);
  console.log(`Election name: ${electionName}`);
  
  // Optional: Add some initial setup
  console.log("\n--- Deployment Summary ---");
  console.log(`Contract Address: ${address}`);
  console.log(`Network: ${hre.network.name}`);
  console.log(`Deployer: ${(await hre.ethers.getSigners())[0].address}`);
  console.log("\nSave this address for frontend configuration!");
  
  // Save deployment info to a file for frontend
  const fs = require("fs");
  const deploymentInfo = {
    address: address,
    network: hre.network.name,
    electionName: electionName,
    deployedAt: new Date().toISOString()
  };
  
  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );
  console.log("\nDeployment info saved to deployment-info.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

