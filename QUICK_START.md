# CampusChain - Quick Start Guide

## 5-Minute Setup

### Prerequisites
- Node.js 18+
- Git
- MetaMask (optional, for testing)

### Start Developing

```bash
# 1. Clone and navigate
git clone https://github.com/campuschain/campuschain.git
cd campuschain

# 2. Install all dependencies
npm install

# 3. Copy environment files
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
cp contracts/.env.example contracts/.env

# 4. Start development (open 4 terminals)
# Terminal 1: Frontend
cd frontend && npm run dev
# → Open http://localhost:5173

# Terminal 2: Backend
cd backend && npm run dev
# → Running on http://localhost:3001

# Terminal 3: Smart contracts (optional local testing)
cd contracts && npx hardhat node

# Terminal 4: Deploy contracts (if using local node)
cd contracts && npm run deploy:local
```

You're done! The app is running locally.

## Quick Commands

### Development
```bash
# Frontend
cd frontend && npm run dev          # Start dev server
cd frontend && npm run build        # Production build
cd frontend && npm run test         # Run tests

# Backend
cd backend && npm run dev           # Start dev server
cd backend && npm run build         # Build TypeScript
cd backend && npm run start         # Run production

# Smart Contracts
cd contracts && npx hardhat compile # Compile contracts
cd contracts && npm run test        # Run contract tests
cd contracts && npx hardhat coverage # Check coverage
```

### Deployment
```bash
# Deploy contracts to Mumbai testnet
cd contracts && npx hardhat run scripts/deploy.ts --network mumbai

# Deploy backend (assumes Render account)
git push origin main  # Auto-deploys to Render

# Deploy frontend (assumes Vercel account)
vercel  # Or auto-deploys from GitHub
```

## Default Login Credentials (Development)

After registration, use these test accounts:

### Student
- Email: `student@test.com`
- Password: `TestPass123!`
- Role: STUDENT

### Admin
- Email: `admin@test.com`
- Password: `TestPass123!`
- Role: ADMIN

### Vendor
- Email: `vendor@test.com`
- Password: `TestPass123!`
- Role: VENDOR

## Environment Variables (Required)

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:3001
VITE_WEBSOCKET_URL=http://localhost:3001
VITE_POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
VITE_CHAIN_ID=80001
```

### Backend (.env)
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campuschain
REDIS_URL=redis://localhost:6379
JWT_SECRET=dev-secret-key-change-in-production
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=0x...  # Your MetaMask private key for Mumbai testnet
CORS_ORIGIN=http://localhost:5173
```

### Contracts (.env)
```env
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=0x...  # Your MetaMask private key
POLYGONSCAN_API_KEY=  # Optional, for contract verification
```

## Testing the App

### Quick Test Flow

1. **Register New Account**
   - Go to http://localhost:5173/auth/register
   - Select role (Student/Admin/Vendor)
   - Fill form and register

2. **Check Wallet**
   - Login to student app
   - View wallet balance
   - Mint test tokens (admin only)

3. **Send Tokens**
   - Go to Student App → Send
   - Enter recipient and amount
   - Confirm transaction

4. **Pay Fees**
   - Go to Student App → Pay Fees
   - Select fee category
   - Confirm payment

5. **Buy Event Ticket**
   - Go to Student App → Events
   - Select event
   - Complete purchase (NFT minting)

6. **Admin Dashboard**
   - Login as admin
   - View all users and transactions
   - Manage scholarships

## API Testing with cURL

```bash
# Register
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"pass123",
    "name":"Test User",
    "role":"STUDENT"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"pass123"
  }'

# Get balance (replace TOKEN with JWT from login)
curl http://localhost:3001/api/wallet/balance/0x742d35Cc \
  -H "Authorization: Bearer TOKEN"

# Get current user
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## File Organization

```
campuschain/
├── frontend/        # React app - START HERE
├── backend/         # API server
├── contracts/       # Smart contracts
├── docs/           # Full documentation
├── README.md       # Project overview
└── DEVELOPMENT.md  # Detailed guide
```

## Key Directories

| Directory | Purpose | Key Files |
|-----------|---------|-----------|
| `frontend/src/pages` | React pages | Login.tsx, Wallet.tsx |
| `frontend/src/components` | Reusable UI | Navbar.tsx, Footer.tsx |
| `backend/src/routes` | API endpoints | auth.ts, wallet.ts |
| `backend/src/services` | Business logic | blockchainService.ts |
| `contracts/contracts` | Smart contracts | CampusToken.sol |
| `docs` | Documentation | ARCHITECTURE.md, DEPLOYMENT.md |

## Common Issues & Fixes

### "Port 3001 already in use"
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
# Or use different port
PORT=3002 npm run dev
```

### "Cannot find module 'ethers'"
```bash
cd backend && npm install ethers
```

### "MongoDB connection refused"
```bash
# Either start local MongoDB
mongod

# Or use MongoDB Atlas
# Update MONGODB_URI in .env
```

### "Contract already deployed"
```bash
rm -rf contracts/artifacts contracts/cache
npx hardhat compile
```

### "MetaMask wallet not connecting"
```bash
# Make sure MetaMask is on Mumbai testnet
# Settings → Networks → Add Network
# Add custom RPC: https://rpc-mumbai.maticvigil.com
```

## Getting Test MATIC

For testing on Mumbai testnet:
1. Go to https://faucet.polygon.technology
2. Select Mumbai testnet
3. Paste your wallet address
4. Claim MATIC tokens

## Useful Links

- **Polygon Mumbai Testnet**: https://mumbai.polygonscan.com
- **MetaMask**: https://metamask.io
- **Hardhat Docs**: https://hardhat.org
- **React Docs**: https://react.dev
- **Solidity**: https://docs.soliditylang.org
- **OpenZeppelin**: https://docs.openzeppelin.com

## Next Steps

### For Development
1. Read [DEVELOPMENT.md](DEVELOPMENT.md) for detailed guide
2. Check [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for system design
3. Review [docs/TESTING.md](docs/TESTING.md) for testing strategy

### For Deployment
1. Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
2. Deploy to MongoDB Atlas
3. Deploy to Render (backend)
4. Deploy to Vercel (frontend)

### For Learning
1. Explore smart contracts in `contracts/contracts/`
2. Review backend routes in `backend/src/routes/`
3. Check frontend pages in `frontend/src/pages/`
4. Read inline documentation and comments

## Quick Feature Checklist

- [x] User registration & login
- [x] Digital wallet
- [x] P2P transfers
- [x] Fee payment system
- [x] NFT event tickets
- [x] Admin dashboard
- [x] Vendor POS terminal
- [x] Carbon rewards
- [x] Alumni DAO voting
- [x] Smart scholarships

## Performance Tips

- **Clear cache**: `rm -rf node_modules && npm install`
- **Restart dev servers** when changing env variables
- **Check hot reload** working in browser
- **Use browser DevTools** for frontend debugging
- **Check logs** for backend errors

## Troubleshooting

**Everything broken?** 
1. `npm install` from root
2. Delete `.env` files and recreate from `.example`
3. Delete `node_modules` and reinstall
4. Restart all servers
5. Clear browser cache

**Specific error?**
1. Check exact error message
2. Search GitHub issues
3. Check [docs/](docs/) for similar issues
4. Ask in community Discord

## Support

- 📚 **Documentation**: See `/docs` folder
- 🐛 **Issues**: Create GitHub issue with error details
- 💬 **Community**: Join CampusChain Discord
- 📧 **Email**: support@campuschain.edu

---

**Everything set up?** Start exploring the app at http://localhost:5173

**Need more details?** Read [DEVELOPMENT.md](DEVELOPMENT.md) for comprehensive guide.

**Ready to deploy?** Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for production setup.
