# CampusChain Smart Contracts

All contracts deployed on **Polygon Mumbai Testnet** (Chain ID: 80001)

## Contract Addresses

```
CampusToken: 0x... (deployed)
FeePayment: 0x... (deployed)
EventTicketing: 0x... (deployed)
ScholarshipVault: 0x... (deployed)
```

## 1. CampusToken.sol (ERC-20)

Campus currency for all transactions.

### Functions

#### mint(address to, uint256 amount)
Mint new tokens (admin only)

```solidity
campusToken.mint("0x742d35Cc...", ethers.parseEther("1000"))
```

#### batchMint(address[] recipients, uint256[] amounts)
Batch mint to multiple recipients

```solidity
campusToken.batchMint(
  ["0x742d...", "0x567..."],
  [ethers.parseEther("1000"), ethers.parseEther("500")]
)
```

#### transfer(address to, uint256 amount)
Transfer tokens (standard ERC-20)

```solidity
campusToken.transfer("0xrecipient...", ethers.parseEther("100"))
```

#### burn(uint256 amount)
Burn tokens from sender balance

```solidity
campusToken.burn(ethers.parseEther("50"))
```

### Events

```solidity
event TokensMinted(address indexed recipient, uint256 amount)
event TokensBurned(address indexed from, uint256 amount)
event Transfer(address indexed from, address indexed to, uint256 value)
```

---

## 2. FeePayment.sol

Handles fee collection with receipt generation.

### Enums

```solidity
enum FeeCategory {
  TUITION,   // 0
  HOSTEL,    // 1
  LIBRARY,   // 2
  CANTEEN,   // 3
  EVENT      // 4
}
```

### Functions

#### payFee(FeeCategory category, uint256 amount, string txHash)
Pay fee for a specific category

```solidity
feePayment.payFee(0, ethers.parseEther("50000"), "0x123abc...")
// Returns: receiptId (uint256)
```

#### getStudentReceipts(address student)
Get all receipts for a student

```solidity
const receipts = await feePayment.getStudentReceipts("0x742d35Cc...")
// Returns: Receipt[] with { id, student, category, amount, timestamp, txHash }
```

#### withdrawFees(uint256 amount)
Admin withdrawal of collected fees

```solidity
feePayment.withdrawFees(ethers.parseEther("100000"))
```

### Structs

```solidity
struct Receipt {
  uint256 id;
  address student;
  FeeCategory category;
  uint256 amount;
  uint256 timestamp;
  string transactionHash;
}
```

### Events

```solidity
event FeePaymentRecorded(
  uint256 indexed receiptId,
  address indexed student,
  FeeCategory category,
  uint256 amount,
  uint256 timestamp
)
```

---

## 3. EventTicketing.sol (ERC-721)

NFT-based event ticket system.

### Functions

#### createEvent(string name, uint256 date, uint256 price, uint256 capacity)
Create new event (admin only)

```solidity
eventTicketing.createEvent(
  "Annual Fest 2024",
  1713139200,  // Apr 15, 2024
  ethers.parseEther("500"),
  1000
)
// Returns: eventId (uint256)
```

#### buyTicket(uint256 eventId, uint256 quantity)
Buy event tickets (mints NFT)

```solidity
const tokenIds = await eventTicketing.buyTicket(1, 2)
// Returns: uint256[] of minted token IDs
```

#### verifyTicket(uint256 tokenId)
Verify ticket at gate

```solidity
const verified = await eventTicketing.verifyTicket(1001)
// Returns: bool
```

#### getEvent(uint256 eventId)
Get event details

```solidity
const event = await eventTicketing.getEvent(1)
// Returns: Event struct
```

### Structs

```solidity
struct Event {
  uint256 eventId;
  string name;
  uint256 date;
  uint256 price;
  uint256 capacity;
  uint256 ticketsSold;
  bool active;
}
```

### Events

```solidity
event EventCreated(
  uint256 indexed eventId,
  string name,
  uint256 price,
  uint256 capacity
)

event TicketPurchased(
  uint256 indexed eventId,
  address indexed buyer,
  uint256 tokenId,
  uint256 price
)

event TicketVerified(uint256 indexed tokenId, address indexed holder)
```

---

## 4. ScholarshipVault.sol

Automated scholarship disbursement based on criteria.

### Functions

#### createScholarship(address student, uint256 amount, uint256 minCGPA, uint256 minAttendance)
Create scholarship allocation

```solidity
scholarshipVault.createScholarship(
  "0x742d35Cc...",
  ethers.parseEther("10000"),
  350,  // 3.50 CGPA
  75    // 75% attendance
)
// Returns: scholarshipId (uint256)
```

#### releaseScholarship(uint256 scholarshipId)
Release scholarship (oracle verified)

```solidity
scholarshipVault.releaseScholarship(1)
```

#### getScholarship(uint256 scholarshipId)
Get scholarship details

```solidity
const scholarship = await scholarshipVault.getScholarship(1)
// Returns: Scholarship struct
```

#### getVaultBalance()
Get remaining tokens in vault

```solidity
const balance = await scholarshipVault.getVaultBalance()
```

### Structs

```solidity
struct Scholarship {
  uint256 id;
  address student;
  uint256 amount;
  uint256 minCGPA;      // In basis points (e.g., 350 = 3.50)
  uint256 minAttendance; // In percent
  bool released;
  uint256 releaseDate;
}
```

### Events

```solidity
event ScholarshipCreated(
  uint256 indexed id,
  address indexed student,
  uint256 amount
)

event ScholarshipReleased(
  uint256 indexed id,
  address indexed student,
  uint256 amount,
  uint256 timestamp
)
```

---

## Deployment Instructions

### Local Testing

```bash
cd contracts

# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Start local node
npx hardhat node
```

### Deploy to Polygon Mumbai

```bash
# Set environment variables
cp .env.example .env
# Edit .env with PRIVATE_KEY and RPC_URL

# Deploy all contracts
npx hardhat run scripts/deploy.ts --network mumbai

# Verify on PolygonScan
npx hardhat verify --network mumbai <contract_address> <constructor_args>
```

### Contract Verification

Contract addresses are automatically saved to `deployments/mumbai.json`:

```json
{
  "network": "mumbai",
  "chainId": 80001,
  "timestamp": "2024-01-01T12:00:00.000Z",
  "contracts": {
    "CampusToken": "0x...",
    "FeePayment": "0x...",
    "EventTicketing": "0x...",
    "ScholarshipVault": "0x..."
  }
}
```

---

## Security Considerations

✅ **Implemented**
- Admin-only minting for CampusToken
- Overflow/underflow protection (using Solidity 0.8.20+)
- Input validation on all functions
- Event logging for all state changes
- Proper access control with Ownable

⚠️ **Future Enhancements**
- Multi-signature admin operations
- Time locks for critical functions
- Emergency pause mechanism
- Formal security audit

---

## Gas Optimization

### Mainnet Estimates (Polygon)

| Operation | Gas Cost | Cost (INR) |
|-----------|----------|----------|
| Transfer CPT | 65,000 | ~0.01 |
| Pay Fee | 85,000 | ~0.01 |
| Buy Ticket | 120,000 | ~0.02 |
| Release Scholarship | 95,000 | ~0.01 |

*Estimates based on Polygon gas prices (very low, ~1-2 Gwei)*

---

## Testing Coverage

```
✓ CampusToken
  ✓ Deployment
  ✓ Minting (single & batch)
  ✓ Transfer
  ✓ Burn
  ✓ Access control

✓ FeePayment
  ✓ Fee recording
  ✓ Receipt generation
  ✓ Withdrawal
  ✓ Student receipt history

✓ EventTicketing
  ✓ Event creation
  ✓ Ticket purchase
  ✓ NFT minting
  ✓ Ticket verification

✓ ScholarshipVault
  ✓ Scholarship creation
  ✓ Release mechanism
  ✓ Balance tracking
```

---

For API integration, see [API.md](API.md)
For architecture details, see [ARCHITECTURE.md](ARCHITECTURE.md)
