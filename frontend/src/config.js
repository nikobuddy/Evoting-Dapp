// Configuration for the deployed contract
// Update these values after deploying the contract

export const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

// Network configuration
export const NETWORKS = {
  hardhat: {
    chainId: "0x7a69", // 31337 in hex
    chainName: "Hardhat Local",
    rpcUrl: "http://127.0.0.1:8545"
  },
  localhost: {
    chainId: "0x7a69",
    chainName: "Localhost",
    rpcUrl: "http://127.0.0.1:8545"
  },
  sepolia: {
    chainId: "0xaa36a7", // 11155111 in hex
    chainName: "Sepolia Testnet",
    rpcUrl: "https://rpc.sepolia.org"
  },
  mumbai: {
    chainId: "0x13881", // 80001 in hex
    chainName: "Mumbai Testnet",
    rpcUrl: "https://rpc-mumbai.maticvigil.com"
  }
};

// Election states
export const ElectionState = {
  0: "Created",
  1: "Voting",
  2: "Ended"
};

