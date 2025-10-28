# E-Voting DApp 🗳️

A decentralized voting application built on Ethereum blockchain using Solidity smart contracts and React frontend.

![E-Voting DApp](https://img.shields.io/badge/Blockchain-Ethereum-blue)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-orange)
![Hardhat](https://img.shields.io/badge/Hardhat-Latest-yellow)
![React](https://img.shields.io/badge/React-18.2-blue)

## 📋 Features

### Smart Contract
- **Admin Controls**: Create elections, add candidates, register voters, start/end voting
- **Voter Registration**: Admin can register voters individually or in bulk
- **Secure Voting**: One vote per registered voter, votes recorded on-chain
- **Election States**: Created → Voting → Ended lifecycle
- **Transparent Results**: Public vote counts and winner determination
- **Access Control**: Admin-only functions using OpenZeppelin's Ownable

### Frontend DApp
- **MetaMask Integration**: Connect wallet and interact with smart contract
- **Admin Dashboard**: Full election management interface
- **Voter Interface**: Clean UI for casting votes
- **Real-time Updates**: Live election status and vote counts
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Network Detection**: Displays current network and account

## 🛠️ Tech Stack

- **Smart Contract**: Solidity 0.8.20
- **Development Framework**: Hardhat
- **Testing**: Mocha, Chai, Ethers.js
- **Frontend**: React 18 + Vite
- **Web3 Library**: Ethers.js v6
- **Styling**: Custom CSS with modern design
- **Wallet**: MetaMask

## 📁 Project Structure

```
evoting-dapp/
├── contracts/
│   └── Election.sol          # Main voting smart contract
├── scripts/
│   └── deploy.js             # Deployment script
├── test/
│   └── election.test.js      # Contract tests
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── AdminPanel.jsx
│   │   │   ├── VoterPanel.jsx
│   │   │   └── ElectionStatus.jsx
│   │   ├── utils/            # Utility functions
│   │   │   ├── web3.js
│   │   │   └── ElectionABI.json
│   │   ├── App.jsx           # Main App component
│   │   ├── config.js         # Contract address config
│   │   ├── index.css         # Styles
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── hardhat.config.js
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (v16 or higher)
   ```bash
   node --version
   npm --version
   ```

2. **MetaMask** browser extension
   - Install from [metamask.io](https://metamask.io/download/)

3. **Git**
   ```bash
   git --version
   ```

### Installation

1. **Clone the repository** (or navigate to project folder)
   ```bash
   cd evoting-dapp
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## 💻 Local Development

### Step 1: Compile Smart Contract

```bash
npx hardhat compile
```

This compiles the Solidity contract and generates artifacts in `artifacts/` directory.

### Step 2: Run Tests

```bash
npx hardhat test
```

Expected output:
```
  Election Contract
    Deployment
      ✔ Should set the right election name
      ✔ Should set the right owner
      ...
  [All tests passing]
```

### Step 3: Start Local Blockchain

Open a new terminal and run:

```bash
npx hardhat node
```

This starts a local Ethereum network on `http://127.0.0.1:8545`. Keep this terminal running.

### Step 4: Deploy Contract to Local Network

In a new terminal:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Important**: Copy the deployed contract address from the output:
```
Election contract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### Step 5: Configure Frontend

Edit `frontend/src/config.js`:

```javascript
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Paste your address here
```

### Step 6: Copy Contract ABI

After compilation, copy the ABI:

```bash
cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json
```

Or manually copy the `abi` array from `artifacts/contracts/Election.sol/Election.json` to `frontend/src/utils/ElectionABI.json`.

### Step 7: Configure MetaMask

1. Open MetaMask
2. Click network dropdown → Add Network → Add network manually
3. Enter the following:
   - **Network Name**: Hardhat Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH
4. Click "Save"

5. Import a test account:
   - Copy a private key from the Hardhat node output
   - In MetaMask: Account menu → Import Account → Paste private key
   - **⚠️ Never use these keys on mainnet!**

### Step 8: Start Frontend

```bash
cd frontend
npm run dev
```

The app will open at `http://localhost:3000`.

### Step 9: Use the DApp

1. **Connect Wallet**: Click "Connect Wallet" button
2. **As Admin** (the deployer account):
   - Add candidates
   - Register voters (use other MetaMask account addresses)
   - Start the election
3. **Switch MetaMask accounts** to a registered voter
4. **Cast votes**
5. **As Admin**: End the election to see results

## 🌐 Deploying to Testnet

### Step 1: Get Testnet ETH

Choose a testnet (Sepolia recommended):

- **Sepolia Faucet**: https://sepoliafaucet.com/
- **Mumbai (Polygon)**: https://faucet.polygon.technology/

### Step 2: Set Up RPC Provider

Sign up for a free RPC provider:
- [Alchemy](https://www.alchemy.com/)
- [Infura](https://infura.io/)
- [QuickNode](https://www.quicknode.com/)

### Step 3: Configure Environment Variables

Create `.env` file in project root:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_private_key_here
```

**⚠️ Security**: Never commit `.env` to version control!

### Step 4: Deploy to Testnet

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Step 5: Verify Contract (Optional)

Get Etherscan API key from [etherscan.io](https://etherscan.io/apis), then:

```bash
npx hardhat verify --network sepolia DEPLOYED_CONTRACT_ADDRESS "Election Name"
```

### Step 6: Update Frontend Config

Update `frontend/src/config.js` with the testnet contract address.

### Step 7: Deploy Frontend

Deploy to hosting services:

**Vercel**:
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

**Netlify**:
```bash
cd frontend
npm run build
# Deploy dist/ folder to Netlify
```

**GitHub Pages**:
```bash
# Update vite.config.js base path
# Build and push dist/ to gh-pages branch
```

## 📊 Contract API

### Admin Functions

```solidity
addCandidate(string name)           // Add a candidate
registerVoter(address voter)        // Register single voter
registerVoters(address[] voters)    // Bulk register voters
startVoting()                       // Start election
endVoting()                         // End election
```

### Voter Functions

```solidity
vote(uint candidateId)              // Cast a vote
```

### View Functions

```solidity
getAllCandidates()                  // Get all candidates
getCandidate(uint id)               // Get specific candidate
getElectionStats()                  // Get election statistics
getWinner()                         // Get winner (after ended)
isRegistered(address voter)         // Check registration
hasVoterVoted(address voter)        // Check if voted
```

## 🧪 Running Tests

### Full Test Suite

```bash
npx hardhat test
```

### With Gas Report

```bash
REPORT_GAS=true npx hardhat test
```

### Specific Test File

```bash
npx hardhat test test/election.test.js
```

### Coverage

```bash
npx hardhat coverage
```

## 🔒 Security Considerations

### Smart Contract
- ✅ Uses OpenZeppelin's audited `Ownable` contract
- ✅ Solidity 0.8+ automatic overflow checks
- ✅ State-based access control (Created/Voting/Ended)
- ✅ One vote per address enforcement
- ✅ Input validation (non-zero addresses, valid candidate IDs)
- ⚠️ **Note**: Votes are public and not privacy-preserving

### Production Recommendations
1. **Audit**: Get smart contract professionally audited
2. **Privacy**: Implement zero-knowledge proofs or commit-reveal for real elections
3. **Private Keys**: Use hardware wallets, never expose private keys
4. **RPC Security**: Use authenticated RPC endpoints
5. **Frontend**: Validate all user inputs, sanitize data
6. **Legal**: Ensure compliance with election laws in your jurisdiction

### Limitations
- Not suitable for real elections without privacy enhancements
- Votes are visible on-chain (blockchain is public)
- Gas costs for transactions (voters need ETH/tokens)
- No built-in identity verification
- Vulnerable to vote buying/coercion without additional privacy

## 🐛 Troubleshooting

### "MetaMask not installed"
- Install MetaMask extension and refresh page

### "Invalid nonce" errors
- Reset MetaMask account: Settings → Advanced → Reset Account

### "Contract not deployed"
- Ensure local Hardhat node is running
- Re-deploy contract with `npx hardhat run scripts/deploy.js --network localhost`
- Update `CONTRACT_ADDRESS` in `frontend/src/config.js`

### "Cannot find module" errors
- Run `npm install` in both root and frontend directories

### Transactions failing
- Check you're on the correct network in MetaMask
- Ensure you have enough ETH for gas fees
- Check contract state (can't add candidates after voting starts)

### Frontend not loading data
- Verify contract address in `config.js`
- Check browser console for errors
- Ensure MetaMask is connected to correct network

## 📚 Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [React Documentation](https://react.dev/)

## 🎯 Future Enhancements

- [ ] Zero-knowledge voting for privacy
- [ ] Delegation and proxy voting
- [ ] Multi-signature admin control
- [ ] Time-based voting periods
- [ ] IPFS integration for candidate profiles
- [ ] The Graph for event indexing
- [ ] Mobile app with WalletConnect
- [ ] Quadratic voting
- [ ] NFT-based voting rights
- [ ] DAO governance integration

## 📄 License

MIT License - see LICENSE file for details

## 👥 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 🙏 Acknowledgments

- OpenZeppelin for secure smart contract libraries
- Hardhat team for excellent development tools
- Ethereum community for documentation and support

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check existing issues and discussions
- Review troubleshooting section above

---

**⚠️ Disclaimer**: This is an educational project. Do not use for real elections without proper security audits, privacy enhancements, and legal compliance verification.

Built with ❤️ using Ethereum and React

# Evoting-Dapp
