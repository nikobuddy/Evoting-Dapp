# Quick Start Guide 🚀

This guide will help you get the E-Voting DApp running locally in under 10 minutes.

## Prerequisites Check

```bash
# Check Node.js (should be v16+)
node --version

# Check npm
npm --version

# Install MetaMask browser extension if not already installed
# Download from: https://metamask.io/download/
```

## Quick Setup Steps

### 1. Install Dependencies (2 minutes)

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Compile & Test (1 minute)

```bash
# Compile smart contract
npx hardhat compile

# Run tests (optional but recommended)
npx hardhat test
```

### 3. Start Local Blockchain (Keep Running)

Open a **new terminal window** and run:

```bash
npx hardhat node
```

Keep this terminal open! It's your local blockchain.

You'll see output like:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

**Copy one or more private keys** - you'll need them for MetaMask!

### 4. Deploy Contract (1 minute)

In your **original terminal**:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

You'll see output like:
```
Election contract deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**Copy this contract address!**

### 5. Update Frontend Config (30 seconds)

Edit `frontend/src/config.js`:

```javascript
export const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Paste your address
```

### 6. Copy Contract ABI (30 seconds)

```bash
cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json
```

### 7. Setup MetaMask (2 minutes)

#### Add Hardhat Network:
1. Open MetaMask
2. Click network dropdown (top of extension)
3. Click "Add network" → "Add a network manually"
4. Fill in:
   - **Network name**: Hardhat Local
   - **New RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency symbol**: ETH
5. Click "Save"

#### Import Test Account:
1. MetaMask menu → "Add account or hardware wallet" → "Import account"
2. Paste the **Private Key** from step 3
3. Click "Import"

⚠️ **This is a test account with fake ETH - never use on real networks!**

### 8. Start Frontend (1 minute)

```bash
cd frontend
npm run dev
```

Browser will open at `http://localhost:3000`

### 9. Use the DApp! (Have fun! 🎉)

#### As Admin (First Account):
1. Click **"Connect Wallet"**
2. Click **"Admin Panel"** tab
3. Add candidates:
   - Alice Johnson
   - Bob Smith
   - Charlie Davis
4. Register voters:
   - Import 2-3 more accounts in MetaMask (using other private keys from step 3)
   - Copy their addresses and register them
5. Click **"▶️ Start Voting"**

#### As Voter (Switch Account):
1. Switch to a registered account in MetaMask
2. Refresh the page
3. Click **"🗳️ Vote"** on your preferred candidate
4. Approve the transaction

#### See Results:
1. Switch back to Admin account
2. Click **"⏹️ End Voting"**
3. See the winner! 🏆

## Troubleshooting

### "MetaMask not installed"
→ Install MetaMask extension and refresh page

### "Invalid nonce"
→ MetaMask → Settings → Advanced → Clear activity tab data

### "Network issue"
→ Make sure Hardhat node is running (`npx hardhat node`)

### "Contract error"
→ Make sure you updated `CONTRACT_ADDRESS` in `frontend/src/config.js`

### Wrong network in MetaMask
→ Switch to "Hardhat Local" network

### Need more test accounts?
→ Import more private keys from Hardhat node output

## Next Steps

- Try registering multiple voters
- Test voting with different accounts
- Experiment with admin controls
- Check the comprehensive README.md for deployment to testnets

## Demo Script (Optional)

For a pre-configured demo with candidates and votes:

```bash
# After deployment, set contract address and run:
CONTRACT_ADDRESS=0x5FbDB... npx hardhat run scripts/setup-demo.js --network localhost
```

---

**Need help?** Check the full README.md for detailed documentation!

Enjoy building on blockchain! 🚀

