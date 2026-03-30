# CampusChain Development Guide

## Getting Started

### Quick Start (5 minutes)

```bash
# 1. Clone and install
git clone <repo>
cd campuschain
npm install

# 2. Setup environment files
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
cp contracts/.env.example contracts/.env

# 3. Update backend/.env with:
JWT_SECRET=dev-secret-key
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com

# 4. Run in 4 terminals:

# Terminal 1 - Hardhat node (optional for local testing)
cd contracts && npx hardhat node

# Terminal 2 - Backend
cd backend && npm run dev

# Terminal 3 - Frontend
cd frontend && npm run dev

# Terminal 4 - Contracts (deploy if using local node)
cd contracts && npm run deploy:local
```

Visit http://localhost:5173

## Project Structure

```
campuschain/
├── frontend/              # React app (Vite)
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   └── utils/         # Helper functions
│   └── package.json
│
├── backend/               # Node.js/Express API
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Business logic
│   │   └── middleware/    # Auth, validation, etc.
│   └── package.json
│
├── contracts/             # Solidity smart contracts
│   ├── contracts/         # .sol files
│   ├── test/              # Test files
│   ├── scripts/           # Deployment scripts
│   └── hardhat.config.ts
│
└── docs/                  # Documentation
```

## Development Workflow

### 1. Feature Development

```bash
# Create a feature branch
git checkout -b feature/my-feature

# Make changes in relevant workspace:
# - Frontend: edit src/pages/, src/components/
# - Backend: edit src/routes/, src/services/
# - Contracts: edit contracts/*.sol

# Test locally
npm run test  # Run all workspace tests

# Commit and push
git add .
git commit -m "feat: add my feature"
git push origin feature/my-feature
```

### 2. Frontend Development

**Key Files to Edit:**
- `frontend/src/pages/` - Page components
- `frontend/src/components/` - Reusable components
- `frontend/src/pages/Auth/Login.tsx` - Login page

**Common Tasks:**

Add a new page:
```typescript
// Create: frontend/src/pages/NewFeature/NewPage.tsx
export default function NewPage() {
  return <div>Your content</div>
}

// Update: frontend/src/App.tsx to add route
<Route path="/path" element={<NewPage />} />
```

Connect to backend API:
```typescript
// frontend/src/utils/api.ts
const API_URL = import.meta.env.VITE_API_URL

const response = await fetch(`${API_URL}/api/endpoint`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})
```

### 3. Backend Development

**Key Files to Edit:**
- `backend/src/routes/` - API endpoints
- `backend/src/services/` - Business logic
- `backend/src/services/blockchainService.ts` - Contract interactions

**Adding a New API Route:**

```typescript
// backend/src/routes/newFeature.ts
import express from 'express'

const router = express.Router()

router.post('/create', async (req, res) => {
  try {
    const { data } = req.body
    // Your logic here
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

// Then add to backend/src/server.ts:
// app.use('/api/feature', featureRoutes)
```

### 4. Smart Contract Development

**Deploying Updated Contracts:**

```bash
cd contracts

# Compile
npx hardhat compile

# Test
npx hardhat test

# Deploy to Mumbai
npx hardhat run scripts/deploy.ts --network mumbai
```

**Contract Best Practices:**
- Use events for important state changes
- Include input validation
- Use OpenZeppelin contracts for standard functionality
- Document with NatSpec comments

## Testing

### Frontend Tests
```bash
cd frontend
npm run test  # Run Vitest (if configured)
```

### Backend Tests
```bash
cd backend
npm run test
```

### Smart Contract Tests
```bash
cd contracts
npm run test

# Test specific file
npx hardhat test test/CampusToken.test.ts

# With coverage
npx hardhat coverage
```

## Debugging

### Frontend
```bash
# Use browser DevTools (F12)
# Add console.log() or debugger statements
# Check Network tab for API calls
```

### Backend
```bash
# Check logs
tail -f logs/error.log

# Use NODE_DEBUG
NODE_DEBUG=* npm run dev

# Use VS Code debugger
# Add breakpoints and run with debugger
```

### Smart Contracts
```bash
# Use hardhat console
npx hardhat console --network mumbai

# Example:
// await campusToken.balanceOf("0x123...")
```

## Common Issues & Solutions

### "Cannot find module '@openzeppelin/contracts'"
```bash
cd contracts && npm install
```

### "CORS error from frontend"
- Check backend `.env` has correct `CORS_ORIGIN`
- Restart backend server

### "Transaction failed on blockchain"
- Check wallet has sufficient gas (MATIC)
- Verify contract addresses in backend `.env`
- Check contract has sufficient balance

### "MongoDB connection refused"
- Start local MongoDB or use Atlas URI
- Check connection string in `.env`

## Performance Tips

1. **Frontend:**
   - Use React DevTools Profiler
   - Check component re-renders
   - Optimize images

2. **Backend:**
   - Use Redis caching
   - Index database queries
   - Monitor API response times

3. **Smart Contracts:**
   - Run gas reporter: `REPORT_GAS=true npm run test`
   - Optimize storage layout
   - Batch operations

## Git Workflow

```bash
# Pull latest main
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/your-feature

# Make commits (small, focused)
git add .
git commit -m "feat: description"

# Push to GitHub
git push origin feature/your-feature

# Create Pull Request on GitHub
# Request review
# Merge when approved
```

## Environment Variables Checklist

**Frontend (.env.local):**
- [ ] VITE_API_URL
- [ ] VITE_WEBSOCKET_URL
- [ ] VITE_POLYGON_RPC_URL
- [ ] VITE_CHAIN_ID

**Backend (.env):**
- [ ] PORT
- [ ] NODE_ENV
- [ ] MONGODB_URI
- [ ] REDIS_URL
- [ ] JWT_SECRET
- [ ] POLYGON_RPC_URL
- [ ] PRIVATE_KEY
- [ ] CORS_ORIGIN

**Contracts (.env):**
- [ ] POLYGON_RPC_URL
- [ ] PRIVATE_KEY
- [ ] POLYGONSCAN_API_KEY

## Code Style

- Use TypeScript strictly
- Follow ESLint rules
- Use Prettier for formatting
- Write descriptive commit messages

## Contributing

1. Create a feature branch
2. Make changes
3. Run tests locally
4. Commit with clear messages
5. Push and create PR
6. Address review comments
7. Merge to main

---

Happy developing! For questions, check [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
