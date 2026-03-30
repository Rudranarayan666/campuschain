# CampusChain Deployment Guide

## Prerequisites

- Node.js 16+ and npm/pnpm
- Git and GitHub account
- Polygon Mumbai testnet faucet funds
- Vercel and Render accounts (free)
- MongoDB Atlas account (free tier)
- Upstash Redis account (free tier)

## Local Development Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd campuschain

# Install all workspaces
npm install
```

### 2. Environment Variables

#### Frontend (.env.local)
```bash
cp frontend/.env.example frontend/.env.local

# Edit frontend/.env.local
VITE_API_URL=http://localhost:3001
VITE_WEBSOCKET_URL=http://localhost:3001
VITE_POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
VITE_CHAIN_ID=80001
```

#### Backend (.env)
```bash
cp backend/.env.example backend/.env

# Edit backend/.env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campuschain
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key-change-this
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
CHAIN_ID=80001
PRIVATE_KEY=your-private-key-from-metamask
CORS_ORIGIN=http://localhost:5173
```

#### Contracts (.env)
```bash
cp contracts/.env.example contracts/.env

# Edit contracts/.env
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your-private-key
POLYGONSCAN_API_KEY=your-polygonscan-api-key
```

### 3. Local Blockchain Setup

```bash
# Terminal 1: Start local hardhat node (optional)
cd contracts
npx hardhat node

# Terminal 2: Deploy contracts
npm run deploy:local

# Terminal 3: Start backend
cd backend
npm run dev

# Terminal 4: Start frontend
cd frontend
npm run dev
```

Visit http://localhost:5173 in browser

## Deploying to Polygon Mumbai

### Step 1: Deploy Smart Contracts

```bash
cd contracts

# Set environment variables
export POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
export PRIVATE_KEY=your-metamask-private-key
export POLYGONSCAN_API_KEY=your-polygonscan-key

# Deploy all contracts
npx hardhat run scripts/deploy.ts --network mumbai

# Verify on PolygonScan (optional)
npx hardhat verify --network mumbai <contract-address>
```

**Save contract addresses from deployments/mumbai.json**

### Step 2: Setup Backend Services

#### MongoDB Atlas Setup
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free tier cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

#### Redis Setup (Upstash)
1. Go to [Upstash Console](https://console.upstash.com)
2. Create free Redis database
3. Get connection URL

### Step 3: Deploy Backend to Render

```bash
# 1. Push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# 2. Go to https://render.com
# 3. Create new Web Service
# 4. Connect GitHub repository
# 5. Configure environment:
#    - Build command: npm install
#    - Start command: npm run build && npm start
#    - Environment variables:
PORT=10000
NODE_ENV=production
MONGODB_URI=<your-mongodb-uri>
REDIS_URL=<your-redis-url>
JWT_SECRET=<generate-a-strong-secret>
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=<your-private-key>
CORS_ORIGIN=<your-frontend-url>

# 6. Deploy
```

**Backend URL**: `https://campuschain-backend.render.com`

### Step 4: Deploy Frontend to Vercel

```bash
# 1. Vercel CLI (or use GitHub auto-deploy)
npm install -g vercel
cd frontend
vercel

# 2. Configure environment:
VITE_API_URL=https://campuschain-backend.render.com
VITE_WEBSOCKET_URL=https://campuschain-backend.render.com
VITE_POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
VITE_CHAIN_ID=80001

# 3. Deploy
```

**Frontend URL**: `https://campuschain.vercel.app`

## Production Checklist

### Smart Contracts
- [ ] All contracts deployed and verified on PolygonScan
- [ ] Contract addresses saved securely
- [ ] Initial token minting completed
- [ ] Contract ownership set correctly
- [ ] Emergency pause functionality tested

### Backend
- [ ] Database indexed for performance
- [ ] Redis caching configured
- [ ] Rate limiting enabled
- [ ] Error logging setup
- [ ] HTTPS enforced
- [ ] CORS properly configured
- [ ] JWT secrets strong and unique
- [ ] WebSocket connections tested

### Frontend
- [ ] Environment variables configured
- [ ] Wallet connection tested
- [ ] All pages responsive on mobile
- [ ] Error messages user-friendly
- [ ] Loading states working
- [ ] Deep linking tested
- [ ] Analytics tracking (optional)

### Security
- [ ] Private keys stored securely
- [ ] No secrets in git history
- [ ] Password hashing working (bcrypt)
- [ ] SQL injection prevention verified
- [ ] XSS protection enabled
- [ ] CSRF tokens if needed
- [ ] Rate limiting tested
- [ ] Admin authentication verified

## Monitoring & Maintenance

### Backend Monitoring
```bash
# Check logs on Render
# Monitor database performance
# Check Redis memory usage
# Monitor API response times
```

### Contract Monitoring
```bash
# Watch contract events on PolygonScan
# Monitor gas prices
# Check for contract exploits
# Verify transaction throughput
```

### Frontend Monitoring
```bash
# Check Vercel analytics
# Monitor error rates
# Check page performance
# User session tracking
```

## Scaling Strategies

### Database Scaling
- MongoDB Atlas: Upgrade to M10+ cluster
- Add indexes for frequently queried fields
- Implement database sharding by user_id

### Backend Scaling
- Horizontal scaling on Render (Multiple instances)
- Add load balancing
- Implement caching layers
- Database connection pooling

### Blockchain Scaling
- Migrate from Polygon Mumbai to Polygon Mainnet
- Implement Layer 2 solutions
- Batch transactions where possible
- Use contract events for indexing

## Troubleshooting

### Contract Deployment Fails
```bash
# Check gas price
# Verify private key
# Check account has MATIC balance
# Verify RPC connection

# Get testnet MATIC
# Go to https://faucet.polygon.technology
```

### Backend Fails to Start
```bash
# Check Node version: node --version
# Check env variables: cat .env
# Check MongoDB connection
# Check Redis connection
# Clear node_modules and reinstall
```

### Frontend Not Connecting
```bash
# Check backend URL in .env
# Check CORS settings
# Check WebSocket connection
# Check browser console for errors
```

### Transaction Failures
```bash
# Check wallet balance
# Check contract allowance
# Check gas price settings
# Verify contract address
# Check transaction parameters
```

## Rollback Procedures

### Smart Contracts
- Deploy new version with v2 suffix
- Update frontend to use new contract addresses
- Migrate data if needed
- Deprecate old contracts

### Backend
- Render: Automatic rollback to previous deployment
- Or: `git revert <commit-hash>` and push

### Frontend
- Vercel: Automatic rollback to previous build
- Or: Redeploy specific version

## Disaster Recovery

### Database Backup
```bash
# MongoDB Atlas: Enable automated backups
# Download backups regularly
# Test restore procedures
```

### Code Backup
- GitHub repository with regular commits
- Tag releases for important versions

### Contract Backup
- Contract source code in git
- Deployment scripts saved
- Constructor arguments documented

## Support

For issues:
1. Check logs: `tail -f logs/error.log`
2. Review recent commits: `git log --oneline -10`
3. Check Polygon Mumbai faucet status
4. Visit community forums

---

Ready to deploy? Start with **Step 1: Deploy Smart Contracts**

For more details, see [ARCHITECTURE.md](ARCHITECTURE.md)
