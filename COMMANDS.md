# Development Commands Cheatsheet

## Smart Contract Development

### Compilation
```bash
npx hardhat compile                  # Compile contracts
npx hardhat clean                    # Clean artifacts
```

### Testing
```bash
npx hardhat test                     # Run all tests
npx hardhat test test/election.test.js  # Run specific test file
REPORT_GAS=true npx hardhat test    # Run with gas reporting
npx hardhat coverage                 # Generate coverage report
```

### Local Blockchain
```bash
npx hardhat node                     # Start local node (keep running)
```

### Deployment
```bash
# Local
npx hardhat run scripts/deploy.js --network localhost

# Testnet (after configuring .env)
npx hardhat run scripts/deploy.js --network sepolia
npx hardhat run scripts/deploy.js --network mumbai
```

### Contract Verification
```bash
npx hardhat verify --network sepolia CONTRACT_ADDRESS "Election Name"
```

### Hardhat Console
```bash
npx hardhat console --network localhost
```

### Demo Setup
```bash
CONTRACT_ADDRESS=0x... npx hardhat run scripts/setup-demo.js --network localhost
```

## Frontend Development

### Start Development Server
```bash
cd frontend
npm run dev                          # Start on localhost:3000
```

### Build for Production
```bash
cd frontend
npm run build                        # Build to dist/
npm run preview                      # Preview production build
```

### Update Contract ABI
```bash
# After recompiling contract
cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json
```

## Package Management

### Install Dependencies
```bash
# Backend
npm install
npm install --save-dev [package]

# Frontend
cd frontend
npm install
npm install [package]
```

### Update Dependencies
```bash
npm update                           # Update all packages
npm outdated                         # Check for outdated packages
```

## Git Commands

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: E-Voting DApp"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### Regular Workflow
```bash
git status                           # Check status
git add .                            # Stage all changes
git commit -m "Description"          # Commit changes
git push                             # Push to remote
```

### Branching
```bash
git checkout -b feature-name         # Create and switch to new branch
git checkout main                    # Switch back to main
git merge feature-name               # Merge branch into current
```

## MetaMask Management

### Reset Account (if nonce issues)
```
MetaMask → Settings → Advanced → Clear activity tab data
```

### Add Network
- Network Name: Hardhat Local
- RPC URL: http://127.0.0.1:8545
- Chain ID: 31337
- Currency: ETH

### Import Test Account
```
MetaMask → Import Account → Paste private key from Hardhat node
```

## Useful Hardhat Tasks

### Get Accounts
```bash
npx hardhat accounts
```

### Check Balance
```bash
npx hardhat run scripts/check-balance.js
```

### Flatten Contract (for verification)
```bash
npx hardhat flatten contracts/Election.sol > Election_flat.sol
```

## Environment Variables

### Required for Testnet Deployment
```bash
# .env file
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
MUMBAI_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your_private_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key
```

## Troubleshooting Commands

### Clear Hardhat Cache
```bash
npx hardhat clean
rm -rf cache artifacts
npx hardhat compile
```

### Reset Local Node
```bash
# Kill hardhat node and restart
npx hardhat node
```

### Check Contract Size
```bash
npx hardhat size-contracts
```

### Run Hardhat Script
```bash
npx hardhat run scripts/your-script.js --network localhost
```

## Quick Development Workflow

### 1. Start Development
```bash
# Terminal 1: Start blockchain
npx hardhat node

# Terminal 2: Deploy and start frontend
npx hardhat run scripts/deploy.js --network localhost
# Update frontend/src/config.js with contract address
cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json
cd frontend && npm run dev
```

### 2. After Contract Changes
```bash
# Recompile
npx hardhat compile

# Redeploy
npx hardhat run scripts/deploy.js --network localhost

# Update frontend
# 1. Update CONTRACT_ADDRESS in frontend/src/config.js
# 2. Copy new ABI if interface changed
cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json

# Restart frontend (Ctrl+C and npm run dev again)
```

### 3. After Frontend Changes
```bash
# Just save - Vite hot reloads automatically
# No need to restart usually
```

## Production Deployment Checklist

- [ ] All tests passing
- [ ] Contract audited (for production)
- [ ] Environment variables configured
- [ ] Contract deployed to testnet/mainnet
- [ ] Contract verified on Etherscan
- [ ] Frontend config updated with contract address
- [ ] Frontend built for production
- [ ] Frontend deployed to hosting service
- [ ] Documentation updated
- [ ] Security review completed

## Helpful Links

- Hardhat Docs: https://hardhat.org/docs
- Ethers.js Docs: https://docs.ethers.org/
- Solidity Docs: https://docs.soliditylang.org/
- OpenZeppelin: https://docs.openzeppelin.com/
- React Docs: https://react.dev/

---

Save this file for quick reference during development!

