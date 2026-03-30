# CampusChain - System Architecture

## System Overview

CampusChain is a three-tier Web3 application with blockchain integration:

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND LAYER (React)                   │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │  Student     │ │  Admin       │ │  Vendor      │        │
│  │  App         │ │  Dashboard   │ │  Terminal    │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
└─────────────────────────────────────────────────────────────┘
           ↓ (HTTPS API Calls + WebSocket)
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND LAYER (Express)                   │
│  ┌──────────┐  ┌────────────┐  ┌──────────────┐           │
│  │Auth      │  │Wallet      │  │Transaction   │           │
│  │Routes    │  │Routes      │  │Routes        │           │
│  └──────────┘  └────────────┘  └──────────────┘           │
│  ┌────────────────────────────────────────────────┐       │
│  │         Services Layer                          │       │
│  │  ┌──────────────────┐  ┌──────────────────┐   │       │
│  │  │Auth Service      │  │Blockchain Service│   │       │
│  │  │(JWT, bcrypt)     │  │(ethers.js)       │   │       │
│  │  └──────────────────┘  └──────────────────┘   │       │
│  └────────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────┘
      ↓                    ↓                    ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐
│  MongoDB     │  │  Redis       │  │ Polygon Mumbai       │
│  (User Data, │  │  (Caching    │  │ Smart Contracts      │
│   Receipts)  │  │   Sessions)  │  │                      │
└──────────────┘  └──────────────┘  └──────────────────────┘
                         ↓
                  ┌──────────────────────────────────────────┐
                  │     BLOCKCHAIN LAYER (Solidity)          │
                  │  ┌──────────────────────────────────┐   │
                  │  │  Smart Contracts (7 Total)       │   │
                  │  │  - CampusToken (ERC-20)          │   │
                  │  │  - FeePayment                    │   │
                  │  │  - EventTicketing (ERC-721)      │   │
                  │  │  - ScholarshipVault              │   │
                  │  │  - SpendingPolicy                │   │
                  │  │  - AlumniPool (DAO)              │   │
                  │  │  - CarbonRewards                 │   │
                  │  └──────────────────────────────────┘   │
                  └──────────────────────────────────────────┘
```

## Data Flow

### User Registration Flow
```
1. User Input (Email, Password, Role)
   ↓
2. Frontend: POST /api/auth/register
   ↓
3. Backend Auth Service:
   - Validate input
   - Hash password (bcrypt)
   - Generate wallet address
   - Create user record
   ↓
4. JWT Token Generated
   ↓
5. Response: User object + Token
   ↓
6. Frontend: Store token in localStorage/cookie
   ↓
7. User logged in, can access protected routes
```

### Fee Payment Flow
```
1. Student selects fee category and amount
   ↓
2. Approve token transfer to FeePayment contract
   ↓
3. POST /api/transactions/pay-fee
   ↓
4. Backend:
   - Verify JWT token
   - Validate amount
   - Call FeePayment.payFee()
   ↓
5. Smart Contract:
   - Transfer tokens from student to university
   - Generate receipt
   - Emit event
   ↓
6. Backend stores receipt in MongoDB
   ↓
7. Frontend displays confirmation
   ↓
8. Student can view receipt in transaction history
```

### P2P Transfer Flow
```
1. Sender enters recipient address and amount
   ↓
2. POST /api/transactions/send
   ↓
3. Backend:
   - Verify JWT token
   - Validate recipient
   - Call token.transfer()
   ↓
4. Smart Contract:
   - Transfer tokens
   - Emit Transfer event
   ↓
5. Backend logs transaction
   ↓
6. Both parties can view in history
```

### Event Ticketing Flow
```
1. Event created by admin (in smart contract)
   ↓
2. Student selects event and quantity
   ↓
3. POST /api/transactions/buy-ticket
   ↓
4. Backend:
   - Approve token transfer
   - Call EventTicketing.buyTicket()
   ↓
5. Smart Contract:
   - Transfer tokens
   - Mint NFT tickets (ERC-721)
   - Emit TicketPurchased event
   ↓
6. Frontend displays ticket NFT
   ↓
7. At event, QR code verifies NFT ownership
```

### Admin Scholarship Flow
```
1. Admin creates scholarship criteria
   ↓
2. Smart contract stores scholarship details
   ↓
3. System calculates eligible students (CGPA, attendance)
   ↓
4. Admin batch releases scholarships
   ↓
5. Smart contract:
   - Transfers tokens to eligible students
   - Records scholarship distribution
   - Emits events
   ↓
6. Students notified of scholarship
   ↓
7. Students can claim scholarships
```

## Component Architecture

### Frontend Components

```
App.tsx
├── Auth
│   ├── Login.tsx
│   └── Register.tsx
├── StudentApp (Protected)
│   ├── StudentApp.tsx (Router)
│   ├── Wallet.tsx
│   ├── SendTokens.tsx
│   ├── PayFees.tsx
│   ├── EventTickets.tsx
│   ├── TransactionHistory.tsx
│   ├── CarbonRewards.tsx
│   └── AlumniDAO.tsx
├── AdminDashboard (Protected)
│   ├── AdminDashboard.tsx (Router)
│   ├── Dashboard.tsx
│   └── ScholarshipManagement.tsx
└── VendorApp (Protected)
    └── POSTerminal.tsx

Shared Components
├── Navbar.tsx
├── Footer.tsx
├── RoleGuard.tsx
└── Common UI components
```

### Backend Routes Structure

```
/api/auth
├── POST /register        → Create new user
├── POST /login          → Authenticate user
├── GET /verify          → Verify token
└── GET /me              → Get current user

/api/wallet
├── GET /balance/:addr   → Get token balance
├── GET /info            → Get wallet info
└── GET /history/:addr   → Transaction history

/api/transactions
├── POST /send           → P2P transfer
├── POST /pay-fee        → Fee payment
├── POST /buy-ticket     → Buy event ticket
├── POST /verify-ticket  → Verify NFT
└── GET /status/:hash    → Check tx status

/api/admin (Protected - Admin only)
├── POST /mint           → Mint tokens
├── GET /users           → List users
├── GET /users/:id       → Get user details
├── GET /transactions    → View all transactions
└── GET /analytics       → System analytics
```

### Smart Contract Interactions

```
Frontend/Backend ↔ Smart Contracts via ethers.js

1. CampusToken
   - balanceOf(address)
   - transfer(to, amount)
   - approve(spender, amount)
   - transferFrom(from, to, amount)
   - burn(amount)
   - mint(to, amount) [Admin only]

2. FeePayment
   - payFee(category, amount, txHash)
   - getStudentReceipts(student)

3. EventTicketing
   - createEvent(name, date, price, capacity)
   - buyTicket(eventId, quantity)
   - verifyTicket(tokenId)
   - getEvent(eventId)

4. ScholarshipVault
   - createScholarship(student, amount, minCGPA)
   - releaseScholarship(student)
   - getScholarship(scholarshipId)

5. SpendingPolicy
   - createPolicy(user, dailyLimit, weeklyLimit, monthlyLimit)
   - canSpend(user, amount) [View]
   - recordSpending(user, amount)

6. AlumniPool
   - donate(amount)
   - createProposal(description, amount)
   - vote(proposalId, support, weight)
   - executeProposal(proposalId)

7. CarbonRewards
   - createAction(name, description, reward) [Admin]
   - submitAchievement(actionId, evidence)
   - verifyAchievement(user, achievementIndex) [Admin]
   - getMonthlyPoints(user)
```

## Authentication Flow

### JWT Authentication

```
Registration/Login
├── User submits credentials
├── Backend validates
├── Password hashed with bcrypt
├── User stored in MongoDB
├── JWT token generated
│   ├── Payload: { id, email, role }
│   ├── Secret: JWT_SECRET from env
│   └── Expiry: 7 days
└── Token sent to frontend

Protected Routes
├── Frontend sends token in Authorization header
├── Backend verifies token signature
├── Token must not be expired
├── Role-based access control applied
└── Request processed or rejected
```

### Wallet Derivation

```
User Created in Database
├── Stored: email, passwordHash, role, name, id
├── Generated: walletAddress
│   ├── Example: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
│   └── Used for all blockchain interactions
└── User can connect with MetaMask
    ├── Or use derived wallet
    └── Both approaches supported
```

## Database Schema

### MongoDB Collections

**users**
```json
{
  "_id": ObjectId,
  "email": "student@example.com",
  "passwordHash": "bcrypt_hash_...",
  "role": "STUDENT",
  "name": "John Doe",
  "walletAddress": "0x...",
  "createdAt": ISODate,
  "updatedAt": ISODate
}
```

**transactions**
```json
{
  "_id": ObjectId,
  "txHash": "0x123abc...",
  "from": "0x...",
  "to": "0x...",
  "amount": 1000000000000000000,
  "type": "TRANSFER",
  "status": "SUCCESS",
  "timestamp": ISODate,
  "blockNumber": 12345678
}
```

**receipts**
```json
{
  "_id": ObjectId,
  "receiptId": "REC-1234567890",
  "student": "0x...",
  "category": 0,
  "amount": 50000000000000000000,
  "txHash": "0x...",
  "timestamp": ISODate
}
```

## Caching Strategy

### Redis Cache Layers

```
User Authentication
├── Cache key: auth:token:{tokenId}
├── TTL: 7 days
└── Invalidate on logout

Balance Queries
├── Cache key: balance:{userAddress}
├── TTL: 5 minutes
└── Invalidate on transaction

Transaction History
├── Cache key: history:{userAddress}
├── TTL: 10 minutes
└── Invalidate on new transaction

Admin Analytics
├── Cache key: analytics:{metric}
├── TTL: 1 hour
└── Recalculate periodically
```

## Error Handling

### Error Hierarchy

```
Error Types:
├── ValidationError (400)
│   ├── Missing required fields
│   ├── Invalid email format
│   └── Amount validation
│
├── AuthenticationError (401)
│   ├── Invalid credentials
│   ├── Token expired
│   └── Token invalid
│
├── AuthorizationError (403)
│   ├── Insufficient permissions
│   ├── Admin-only endpoint
│   └── Role mismatch
│
├── NotFoundError (404)
│   ├── User not found
│   ├── Transaction not found
│   └── Resource not found
│
├── ConflictError (409)
│   ├── User already exists
│   ├── Duplicate transaction
│   └── State conflict
│
├── BlockchainError (500)
│   ├── Contract interaction failed
│   ├── Insufficient balance
│   ├── Transaction reverted
│   └── Gas limit exceeded
│
└── ServerError (500)
    ├── Database connection error
    ├── Redis connection error
    └── Unknown error
```

## Security Architecture

### Input Validation

```
Frontend
├── Email format validation
├── Password strength requirements
├── Amount range validation
├── Address format validation
└── Sanitize all inputs

Backend
├── Revalidate all inputs
├── Type checking with TypeScript
├── Schema validation
└── Reject invalid data
```

### Password Security

```
Registration
├── Client: Validate strength
├── Server: Validate strength
├── Hash with bcrypt (10 rounds)
├── Store hashed password
└── Never store plain text

Login
├── Retrieve user from DB
├── Compare provided password with hash
├── bcrypt.compare() for verification
└── Never expose hash to client
```

### Token Security

```
JWT Token
├── Signed with secret key
├── Contains: id, email, role
├── Expiration: 7 days
├── Verification on every request
└── Cannot be modified by client

Storage
├── Frontend: localStorage or secure cookie
├── Sent in Authorization header
├── Validated server-side
└── Rotated on logout
```

### Smart Contract Security

```
Access Control
├── onlyOwner modifiers
├── Role-based checks
├── Input validation
└── Reentrancy guards

Token Transfer
├── Approval required before transfer
├── Balance checks
├── Amount validation
└── Event emission for audit

Data Integrity
├── No external calls
├── Proper error handling
├── State validation
└── Event-based indexing
```

## Scalability Considerations

### Horizontal Scaling

**Backend**
- Stateless API design
- Database connection pooling
- Redis for distributed caching
- Load balancer in front
- Multiple server instances

**Blockchain**
- Event indexing via The Graph
- Subgraphs for data queries
- Batch transaction processing
- Layer 2 optimization (future)

### Performance Optimization

**Frontend**
- Code splitting by route
- Image lazy loading
- CSS optimization
- Bundle size monitoring

**Backend**
- Database indexing on frequently queried fields
- Redis caching for hot data
- Query optimization
- Connection pooling

**Smart Contracts**
- Gas optimization
- Event-based indexing
- Batch operations
- Efficient storage layout

## Disaster Recovery

### Backup Strategy

**Data Backups**
- MongoDB automated backups (Atlas)
- Daily snapshots
- Geographic redundancy
- Point-in-time recovery

**Code Backups**
- GitHub repository
- Versioned releases
- Deployment artifacts stored

**Contract Backups**
- Source code in git
- Deployment scripts
- Constructor arguments documented
- Previous versions available

### Recovery Procedures

**Database Failure**
- Restore from backup
- Verify data integrity
- Update connection string
- Test functionality

**Backend Failure**
- Automated health checks
- Graceful degradation
- Fallback endpoints
- Alerting system

**Smart Contract Issues**
- Deploy patched version
- Update contract addresses
- Migrate state if needed
- Announce to users

## Monitoring & Logging

### Key Metrics

```
Application
├── API Response time
├── Error rates by endpoint
├── User registration rate
├── Transaction success rate
└── Active users

Blockchain
├── Gas prices
├── Transaction confirmation time
├── Contract call frequency
└── Event emission rates

Database
├── Query execution time
├── Connection pool utilization
├── Disk space usage
└── Replication lag
```

### Logging Strategy

```
Levels
├── ERROR: Critical failures
├── WARN: Recoverable issues
├── INFO: State changes
└── DEBUG: Detailed execution

Channels
├── Console output
├── File rotation
├── Cloud logging (Sentry)
└── Monitoring dashboard

Audit Trail
├── User actions
├── Admin operations
├── Smart contract events
└── Compliance records
```

---

For implementation details, see:
- [DEVELOPMENT.md](../DEVELOPMENT.md) - Development workflow
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment
- [TESTING.md](TESTING.md) - Test strategy
- [README.md](../README.md) - Project overview
