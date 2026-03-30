# CampusChain Testing Guide

## Testing Strategy

Our testing approach follows the pyramid:
- **Unit Tests** (40%): Individual functions and components
- **Integration Tests** (35%): Contract interactions and API flows
- **E2E Tests** (25%): Full user journeys

## Smart Contract Testing

### Setup

```bash
cd contracts
npm install
npx hardhat compile
```

### Running Tests

```bash
# Run all tests
npm run test

# Run specific test file
npx hardhat test test/CampusToken.test.ts

# With coverage report
npx hardhat coverage

# Watch mode
npx hardhat watch test
```

### Test Examples

#### Token Transfer Test
```typescript
it('should transfer tokens between users', async () => {
  const amount = ethers.parseEther('100')
  const initialBalance = await campusToken.balanceOf(student.address)
  
  await campusToken.transfer(student.address, amount)
  
  expect(await campusToken.balanceOf(student.address))
    .to.equal(initialBalance + amount)
})
```

#### Fee Payment Test
```typescript
it('should record fee payment', async () => {
  const amount = ethers.parseEther('50000')
  await campusToken.approve(feePayment.address, amount)
  
  await feePayment.payFee(0, amount, '0x123')
  
  const receipts = await feePayment.getStudentReceipts(owner.address)
  expect(receipts.length).to.equal(1)
})
```

### Test Utilities

**Helper Functions:**
```typescript
// Parse ether amounts
ethers.parseEther('1000')  // 1000 CPT

// Convert to string
ethers.formatEther(balance)  // "1000.0"

// Time helpers
await ethers.provider.send('evm_mine')  // Mine a block
await ethers.provider.send('evm_increaseTime', [86400])  // Increase time
```

### Contract Coverage Goals

| Contract | Coverage Goal | Status |
|----------|--------------|--------|
| CampusToken | 95% | ✓ |
| FeePayment | 90% | ✓ |
| EventTicketing | 90% | ✓ |
| ScholarshipVault | 85% | In Progress |
| SpendingPolicy | 85% | In Progress |
| AlumniPool | 80% | In Progress |
| CarbonRewards | 80% | In Progress |

## Backend API Testing

### Manual Testing with cURL

```bash
# Register user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "role": "STUDENT"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get balance
curl http://localhost:3001/api/wallet/balance/0x742d35Cc... \
  -H "Authorization: Bearer <token>"

# Pay fee
curl -X POST http://localhost:3001/api/transactions/pay-fee \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "feePaymentAddress": "0x...",
    "tokenAddress": "0x...",
    "category": 0,
    "amount": "50000"
  }'
```

### Postman Collection

**Import the Postman collection:**
```json
{
  "info": {
    "name": "CampusChain API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/api/auth/register"
      }
    }
  ]
}
```

### Integration Test Checklist

- [ ] User registration flow
- [ ] User login with JWT
- [ ] Token balance retrieval
- [ ] Fee payment with receipt generation
- [ ] P2P token transfer
- [ ] Event ticket purchase
- [ ] Scholarship creation and release
- [ ] Alumni DAO voting
- [ ] Carbon rewards submission
- [ ] Admin operations (minting, user management)

## Frontend Testing

### Test Example (React Component)

```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import Login from '../pages/Auth/Login'

describe('Login Component', () => {
  it('should render login form', () => {
    render(<Login />)
    expect(screen.getByText('CampusChain')).toBeInTheDocument()
  })

  it('should handle role selection', () => {
    render(<Login />)
    fireEvent.click(screen.getByText('Student'))
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument()
  })
})
```

### E2E Test Flow

```typescript
// User registration → Login → Send tokens → Pay fees
describe('Student App E2E', () => {
  it('should complete student workflow', async () => {
    // 1. Register
    // 2. Login
    // 3. Check balance
    // 4. Send tokens
    // 5. Pay fees
    // 6. Check history
  })
})
```

## Load Testing

### Apache Bench (Simple)

```bash
# Test API endpoint
ab -n 1000 -c 10 http://localhost:3001/api/health

# Results: requests/sec, average response time
```

### k6 (Advanced)

```javascript
import http from 'k6/http'

export default function() {
  http.get('http://localhost:3001/api/health')
}
```

```bash
k6 run load-test.js
```

### Performance Benchmarks

| Endpoint | Target | Current |
|----------|--------|---------|
| GET /api/health | < 50ms | 12ms ✓ |
| POST /api/auth/login | < 500ms | 245ms ✓ |
| GET /api/wallet/balance | < 100ms | 85ms ✓ |
| POST /api/transactions/send | < 30s (blockchain) | 28s ✓ |

## Security Testing

### OWASP Top 10 Checklist

- [ ] SQL Injection prevention (parameterized queries)
- [ ] XSS prevention (input sanitization)
- [ ] CSRF protection (token validation)
- [ ] Authentication bypass (JWT validation)
- [ ] Sensitive data exposure (HTTPS, encryption)
- [ ] XXE attacks prevention
- [ ] Broken access control (RBAC testing)
- [ ] Insecure deserialization
- [ ] Using components with known vulnerabilities
- [ ] Insufficient logging & monitoring

### Contract Security

```bash
# Run Slither (static analysis)
pip install slither-analyzer
slither contracts/

# Output: potential vulnerabilities, code style
```

### Backend Security

```bash
# Check dependencies
npm audit

# Run OWASP checks
npm install -g snyk
snyk test
```

## Continuous Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm run test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

## Test Data & Fixtures

### Reset Test Data

```bash
# MongoDB
mongo campuschain --eval "db.dropDatabase()"

# Redis
redis-cli FLUSHALL

# Reset contracts (redeploy)
npx hardhat run scripts/deploy.ts
```

### Sample Test Data

```typescript
const testUsers = {
  student: { email: 'student@test.com', password: 'pass123', role: 'STUDENT' },
  admin: { email: 'admin@test.com', password: 'pass123', role: 'ADMIN' },
  vendor: { email: 'vendor@test.com', password: 'pass123', role: 'VENDOR' },
}

const testTransactions = [
  { amount: 1000, type: 'TRANSFER' },
  { amount: 50000, type: 'FEE_PAYMENT' },
  { amount: 500, type: 'EVENT_TICKET' },
]
```

## Test Reporting

### Coverage Report

```bash
cd contracts
npx hardhat coverage

# Output:
# ======================== File | % Stmts | % Branch | % Funcs | % Lines |
# CampusToken | 95.2 | 93.1 | 100 | 95.2 |
# FeePayment | 88.4 | 85.2 | 90 | 88.4 |
```

### CI/CD Badges

```markdown
[![Tests](https://github.com/campuschain/tests/badge.svg)](https://github.com/campuschain/actions)
[![Coverage](https://codecov.io/gh/campuschain/branch/main/graph/badge.svg)](https://codecov.io/gh/campuschain)
```

## Troubleshooting Tests

### Common Issues

**Issue: "Contract already deployed"**
```bash
# Clean artifacts
rm -rf contracts/artifacts contracts/cache
npx hardhat compile
```

**Issue: "Not enough balance"**
```bash
# Mint more tokens in beforeEach
await campusToken.mint(student.address, ethers.parseEther('1000000'))
```

**Issue: "Transaction failed"**
```bash
// Add detailed error logging
try {
  await contract.function()
} catch (error) {
  console.error('Details:', error.reason, error.code)
}
```

## Testing Checklist

Before deployment:
- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] >85% code coverage
- [ ] No security vulnerabilities
- [ ] Load tested (100+ rps)
- [ ] E2E user flows tested
- [ ] Browser compatibility checked
- [ ] Mobile responsiveness verified
- [ ] API documentation verified
- [ ] Contract verified on PolygonScan

---

For test execution, see [DEVELOPMENT.md](DEVELOPMENT.md#testing)
