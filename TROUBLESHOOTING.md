# 🔧 Fixing "Could Not Decode Result Data" Error

## ❌ The Problem

You're seeing this error:
```
could not decode result data (value="0x", info={ "method": "owner", "signature": "owner()" }, code=BAD_DATA, version=6.15.0)
```

**Your address:** `0xBd56a601a7e64b7384d0709914Ba0a29AA0390e8`

This error means the frontend can't read data from the smart contract. This happens when:
1. ❌ You're on the wrong network
2. ❌ The contract isn't deployed to your current network
3. ❌ MetaMask is not configured correctly

---

## ✅ Solution: Network Mismatch

The contract is deployed on **Hardhat Local Network**, but your MetaMask might be on a different network.

### Step 1: Check Your Current Network

1. Open MetaMask
2. Click the network dropdown at the top
3. Check what network you're connected to

### Step 2: Add/Switch to Hardhat Local Network

**In MetaMask:**

1. Click network dropdown
2. If you see "Hardhat Local" → Click it and skip to Step 3
3. If you DON'T see it, click "Add network" → "Add network manually"
4. Fill in these **EXACT** values:

```
Network name: Hardhat Local
New RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency symbol: ETH
```

5. Click "Save"
6. Select "Hardhat Local" network

### Step 3: Your Account Has No ETH on Hardhat Network

Your address `0xBd56a601a7e64b7384d0709914Ba0a29AA0390e8` is not one of the Hardhat test accounts, so it has 0 ETH.

**You need to use Hardhat test accounts that have 10,000 ETH each:**

#### Import a Hardhat Test Account:

**Option A: Admin Account (Can manage election)**
1. In MetaMask → Click account icon → "Add account or hardware wallet" → "Import account"
2. Paste this private key:
```
0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```
3. Click "Import"
4. This account address: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`

**Option B: Voter Account (Can vote)**
1. In MetaMask → "Import account"
2. Paste this private key:
```
0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```
3. This account address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`

⚠️ **IMPORTANT:** These are TEST accounts only! Never use on real networks!

---

## 🔄 After Fixing Network

### Step 4: Refresh and Reconnect

1. Make sure MetaMask is on "Hardhat Local" (Chain ID: 31337)
2. Make sure you've imported a Hardhat test account
3. **Refresh your browser** (F5)
4. Go to http://localhost:3000
5. Click "Connect Wallet"
6. Select the Hardhat test account you imported

---

## ✅ How to Verify It's Working

After connecting, you should see:

✅ **If you're Admin (Account #0):**
- Network badge shows "Hardhat Local"
- Your address shows with [ADMIN] badge
- Election Status shows:
  - State: Voting
  - Candidates: 3
  - Registered Voters: 3
- You see "Admin Panel" and "Voter View" tabs
- Candidates are listed (Alice Johnson, Bob Smith, Charlie Davis)

✅ **If you're a Voter (Account #1, #2, or #3):**
- Network badge shows "Hardhat Local"
- Your address is displayed
- You see the 3 candidates with "Vote" buttons
- Status shows if you're registered

---

## 🐛 Still Not Working?

### Check 1: Is Hardhat Node Running?

Open a new terminal and run:
```bash
curl http://127.0.0.1:8545
```

✅ Should show: `{"jsonrpc":"2.0","id":null,"error":{"code":-32700,"message":"Parse error"}}`

❌ If it shows "Connection refused" → Hardhat node is not running

**Fix:** Run in a terminal:
```bash
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp
npx hardhat node
```

Keep this terminal open!

### Check 2: Is Frontend Running?

Go to http://localhost:3000

❌ If page doesn't load → Frontend server is not running

**Fix:** Run in a new terminal:
```bash
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp/frontend
npm run dev
```

### Check 3: Browser Console Errors

1. Press F12 to open developer tools
2. Click "Console" tab
3. Look for errors
4. Common fixes:
   - "MetaMask not installed" → Install MetaMask extension
   - "User rejected" → You clicked "Cancel" in MetaMask, try again
   - "Invalid chain ID" → Switch to Hardhat Local network

---

## 📝 Complete Fresh Start (If All Else Fails)

If nothing works, do a complete reset:

### Terminal 1: Restart Hardhat Node
```bash
# Kill any existing node
pkill -f "hardhat node"

# Start fresh
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp
npx hardhat node
```

### Terminal 2: Redeploy Contract
```bash
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp
npx hardhat run scripts/deploy.js --network localhost
# Copy the new contract address!
```

### Update Frontend Config
1. Open `frontend/src/config.js`
2. Update `CONTRACT_ADDRESS` with the new address from deployment
3. Save the file

### Terminal 3: Restart Frontend
```bash
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp/frontend
npm run dev
```

### MetaMask: Reset Account
1. MetaMask → Settings → Advanced
2. Click "Clear activity tab data"
3. Confirm

### Browser: Hard Refresh
1. Press Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
2. Or: Ctrl+F5

---

## ✅ Success Checklist

When everything is working, you'll see:

- [ ] MetaMask shows "Hardhat Local" network
- [ ] Your account has ETH (should show ~10000 ETH)
- [ ] Frontend shows "Connected: 0xf39F..." or another Hardhat address
- [ ] Election status loads (shows Voting, 3 candidates, etc.)
- [ ] No errors in browser console (F12)
- [ ] You can see candidates list
- [ ] Buttons are clickable

---

## 🎯 Quick Commands Reference

```bash
# Check if Hardhat node is running
ps aux | grep "hardhat node"

# Check if frontend is running
ps aux | grep "vite"

# Kill all and restart
pkill -f "hardhat node"
pkill -f "vite"

# Start everything fresh
cd /Users/ramlokhande/TrinetraGuard/evoting-dapp
npx hardhat node &
npx hardhat run scripts/deploy.js --network localhost
cd frontend && npm run dev
```

---

## 💡 Remember

**The most common issue is:**
✅ **Wrong network in MetaMask**

Always make sure:
1. MetaMask is on "Hardhat Local"
2. Chain ID is 31337
3. RPC URL is http://127.0.0.1:8545
4. You're using a Hardhat test account

---

**Need more help?** Check browser console (F12) for specific errors!

**Contract Address:** `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`  
**Network:** Hardhat Local (Chain ID: 31337)  
**RPC:** http://127.0.0.1:8545

