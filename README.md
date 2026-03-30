# CampusChain - Campus Economy Platform on Web3

A revolutionary blockchain-based campus economy platform that digitizes student payments, rewards green initiatives, and enables student governance through a university-specific cryptocurrency.

## Features

### 🎓 Core Features
- **Digital Wallet**: Student cryptocurrency wallet for campus payments
- **Fee Management**: Pay tuition, hostel fees, and other university charges
- **P2P Transfers**: Send tokens between students
- **Event Ticketing**: Buy event tickets with blockchain verification
- **Transaction History**: Complete audit trail of all transactions

### 🌱 Advanced Features
- **Carbon Rewards**: Earn tokens for eco-friendly actions (tree planting, recycling, biking)
- **Alumni Donations**: Alumni can donate to student funds and vote on scholarship distribution
- **Smart Scholarships**: Conditional scholarships based on CGPA and attendance
- **Spending Policies**: Admin-enforced daily/weekly/monthly spending limits
- **Student DAO**: Voting on university proposals and fund allocation

### 🛠️ Admin & Vendor Tools
- **Admin Dashboard**: Monitor transactions, manage users, mint tokens
- **Vendor POS Terminal**: Accept student tokens as payment
- **Analytics**: Real-time insights into campus economy

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **TailwindCSS** for styling
- **Wagmi** for wallet connection (MetaMask, WalletConnect)
- **ethers.js** for blockchain interaction

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** for data persistence
- **Redis** for caching
- **JWT** for authentication

### Smart Contracts (Polygon Mumbai)
- **Solidity ^0.8.20**
- **OpenZeppelin** contracts for standard functionality
- **Hardhat** for development and testing
- **ERC-20**: CampusToken (CPT)
- **NFT**: Event tickets as ERC-721
- **Custom**: Fee payment, scholarships, spending policies, alumni pool, carbon rewards

## Quick Start

### Prerequisites
- Node.js 18+
- Git
- MetaMask or any Web3 wallet

### Installation

```bash
# Clone repository
git clone https://github.com/campuschain/campuschain.git
cd campuschain

# Install dependencies
npm install

# Setup environment files
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
cp contracts/.env.example contracts/.env

# Start development
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Project Structure

```
campuschain/
├── frontend/              # React + Vite app
│   ├── src/
│   │   ├── pages/         # Student app, Admin, Vendor pages
│   │   ├── components/    # Reusable UI components
│   │   └── utils/         # API clients, helpers
│   └── package.json
│
├── backend/               # Express API server
│   ├── src/
│   │   ├── routes/        # API endpoints (/auth, /wallet, /transactions)
│   │   ├── services/      # Business logic & blockchain interaction
│   │   └── middleware/    # Authentication, error handling
│   └── package.json
│
├── contracts/             # Solidity smart contracts
│   ├── contracts/
│   │   ├── CampusToken.sol        # Main token (ERC-20)
│   │   ├── FeePayment.sol         # Fee collection
│   │   ├── EventTicketing.sol     # Event tickets (NFT)
│   │   ├── ScholarshipVault.sol   # Scholarship management
│   │   ├── SpendingPolicy.sol     # Spending limits
│   │   ├── AlumniPool.sol         # Alumni donations + DAO
│   │   └── CarbonRewards.sol      # Eco-action rewards
│   ├── test/              # Hardhat tests
│   ├── scripts/           # Deploy scripts
│   └── hardhat.config.ts
│
├── docs/
│   ├── ARCHITECTURE.md    # System design
│   ├── DEPLOYMENT.md      # Production deployment
│   ├── TESTING.md         # Test strategy
│   └── API.md             # API documentation
│
└── README.md              # This file
```

## Key Concepts

### CampusToken (CPT)
- **Supply**: 1,000,000 tokens (configurable)
- **Decimals**: 18
- **Burn**: Students can burn tokens to leave campus
- **Mint**: Only admin can mint for new students or incentives

### User Roles
- **Students**: Core users, can pay fees, transfer tokens, vote in DAO
- **Admin**: Manage users, mint tokens, approve scholarships, set policies
- **Vendors**: Accept tokens as payment for campus services
- **Alumni**: Donate to funds and vote on scholarship allocation

### Transaction Types
1. **FEE_PAYMENT**: Tuition, hostel, other university charges
2. **TRANSFER**: P2P token transfer between students
3. **EVENT_TICKET**: Purchase event tickets (NFT)
4. **TOKEN_BURN**: Leave campus or opt-out of system
5. **REWARD**: Eco-action rewards, event incentives
6. **SCHOLARSHIP**: Conditional scholarship release

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/verify` - Verify token validity
- `GET /api/auth/me` - Get current user info

### Wallet
- `GET /api/wallet/balance/:address` - Get token balance
- `GET /api/wallet/info` - Get user wallet details
- `GET /api/wallet/history/:address` - Transaction history

### Transactions
- `POST /api/transactions/send` - Send tokens P2P
- `POST /api/transactions/pay-fee` - Pay university fees
- `POST /api/transactions/buy-ticket` - Buy event ticket
- `POST /api/transactions/verify-ticket` - Verify NFT ticket
- `GET /api/transactions/status/:txHash` - Check transaction status

### Admin
- `POST /api/admin/mint` - Mint new tokens
- `GET /api/admin/users` - List all users
- `GET /api/admin/transactions` - View all transactions
- `GET /api/admin/analytics` - System analytics

## Smart Contract Addresses (Polygon Mumbai)

After deployment, contract addresses will be saved in `contracts/deployments/mumbai.json`:

```json
{
  "CampusToken": "0x...",
  "FeePayment": "0x...",
  "EventTicketing": "0x...",
  "ScholarshipVault": "0x...",
  "SpendingPolicy": "0x...",
  "AlumniPool": "0x...",
  "CarbonRewards": "0x..."
}
```

## Development

### Run Tests
```bash
npm run test          # All tests
npm run test:contract # Solidity contracts only
npm run test:backend  # Backend API tests
npm run test:frontend # React component tests
```

### View Code Coverage
```bash
cd contracts
npx hardhat coverage
```

### Deploy Contracts
```bash
cd contracts

# Mumbai testnet
npx hardhat run scripts/deploy.ts --network mumbai

# Verify on PolygonScan (optional)
npx hardhat verify --network mumbai <address>
```

## Configuration

### Environment Variables

**Frontend (.env.local)**
```
VITE_API_URL=http://localhost:3001
VITE_WEBSOCKET_URL=ws://localhost:3001
VITE_POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
VITE_CHAIN_ID=80001
```

**Backend (.env)**
```
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campuschain
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
POLYGON_RPC_URL=https://rpc-mumbai.maticvigil.com
PRIVATE_KEY=your-wallet-private-key
CORS_ORIGIN=http://localhost:5173
```

## Security Considerations

- **Smart Contracts**: Audited by OpenZeppelin standards
- **Backend**: JWT token-based authentication, parameterized queries
- **Frontend**: Input validation, HTTPS only in production
- **Blockchain**: Uses Polygon Mumbai testnet for safety
- **Private Keys**: Never commit to git, use environment variables

## Production Deployment

For production deployment guide, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md):
- Deploy to Polygon Mainnet
- Host frontend on Vercel
- Host backend on Render
- Use MongoDB Atlas and Upstash Redis
- Setup monitoring and alerts

## Roadmap

### Phase 1 ✅
- [x] Smart contracts deployment
- [x] Basic wallet functionality
- [x] Fee payment system
- [x] Event ticketing (NFT)

### Phase 2 🚀
- [x] P2P transfers
- [x] Backend API
- [x] Admin dashboard
- [x] Vendor POS terminal

### Phase 3 📋
- [ ] Carbon rewards system
- [ ] Alumni DAO voting
- [ ] Smart scholarships
- [ ] Advanced analytics

### Phase 4 🔮
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Integration with other universities
- [ ] Staking and yield farming

## Testing Checklist

Before production:
- [ ] All smart contracts tested (>85% coverage)
- [ ] API endpoints load tested
- [ ] Frontend tested on multiple browsers
- [ ] Mobile responsiveness verified
- [ ] Security audit completed
- [ ] Disaster recovery procedures documented

## Troubleshooting

### Frontend Issues
- **Can't connect wallet**: Check MetaMask is on Mumbai testnet
- **API not responding**: Ensure backend is running on correct port
- **Transaction fails**: Check wallet has MATIC balance for gas

### Backend Issues
- **MongoDB connection error**: Check MONGODB_URI in .env
- **Contract deployment fails**: Verify PRIVATE_KEY has MATIC balance

### Contract Issues
- **Not enough balance**: Use faucet: https://faucet.polygon.technology
- **Transaction reverted**: Check contract allowances and balances

## Support

- 📚 Documentation: See [docs/](docs/) folder
- 🐛 Issue Tracker: Create issue on GitHub
- 💬 Community: Join CampusChain Discord
- 📧 Email: support@campuschain.edu

## License

MIT License - see [LICENSE](LICENSE) file

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes and commit: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Team

- **Smart Contract Development**: Polygon Mumbai testnet specialist
- **Backend Engineering**: Node.js + Express expert
- **Frontend Development**: React + Web3 integration specialist
- **DevOps**: Infrastructure and deployment management

## Acknowledgments

- OpenZeppelin for contract libraries
- Polygon for testnet infrastructure
- Hardhat for development tools
- React community for amazing libraries

---

**Ready to revolutionize campus payments?** Get started with our [Quick Start Guide](DEVELOPMENT.md#quick-start)

For production deployment, see [DEPLOYMENT.md](docs/DEPLOYMENT.md)
