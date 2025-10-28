#!/bin/bash

# E-Voting DApp Setup Script
# This script automates the initial setup process

set -e

echo "🗳️  E-Voting DApp Setup Script"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js v16 or higher.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm found: $(npm --version)${NC}"
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
npm install
echo -e "${GREEN}✓ Backend dependencies installed${NC}"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
echo ""

# Compile contracts
echo "🔨 Compiling smart contracts..."
npx hardhat compile
echo -e "${GREEN}✓ Smart contracts compiled${NC}"
echo ""

# Run tests
echo "🧪 Running tests..."
npx hardhat test
echo -e "${GREEN}✓ All tests passed${NC}"
echo ""

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env 2>/dev/null || echo "# Add your environment variables here" > .env
    echo -e "${GREEN}✓ .env file created${NC}"
fi

echo ""
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Start local blockchain:    ${YELLOW}npx hardhat node${NC}"
echo "2. Deploy contract:            ${YELLOW}npx hardhat run scripts/deploy.js --network localhost${NC}"
echo "3. Update frontend config:     ${YELLOW}frontend/src/config.js${NC}"
echo "4. Copy ABI:                   ${YELLOW}cp artifacts/contracts/Election.sol/Election.json frontend/src/utils/ElectionABI.json${NC}"
echo "5. Start frontend:             ${YELLOW}cd frontend && npm run dev${NC}"
echo ""
echo "See QUICKSTART.md for detailed instructions!"

