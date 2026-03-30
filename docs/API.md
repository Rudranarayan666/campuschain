# CampusChain REST API Documentation

Base URL: `http://localhost:3001/api`

## Authentication

All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

## Endpoints

### Auth Routes

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "email": "student@university.edu",
  "password": "securePassword123",
  "name": "John Doe",
  "role": "STUDENT"
}

Response 201:
{
  "message": "User created successfully",
  "user": {
    "id": "123",
    "email": "student@university.edu",
    "name": "John Doe",
    "role": "STUDENT"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "student@university.edu",
  "password": "securePassword123",
  "role": "STUDENT"
}

Response 200:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "student@university.edu",
    "role": "STUDENT"
  }
}
```

#### Verify Token
```http
GET /auth/verify
Authorization: Bearer <token>

Response 200:
{
  "valid": true
}
```

### Wallet Routes

#### Get Balance
```http
GET /wallet/balance/:address

Response 200:
{
  "address": "0x742d35Cc...",
  "balance": 50000,
  "token": "CPT"
}
```

#### Create Wallet
```http
POST /wallet/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "123"
}

Response 201:
{
  "address": "0x742d35Cc...",
  "userId": "123"
}
```

#### Get Transaction History
```http
GET /wallet/history/:address

Response 200:
{
  "address": "0x742d35Cc...",
  "transactions": [
    {
      "id": "0x123abc...",
      "from": "0x742d35Cc...",
      "to": "0xrecipient...",
      "amount": 1000,
      "type": "TRANSFER",
      "status": "SUCCESS",
      "timestamp": 1704067200000
    }
  ]
}
```

### Transaction Routes

#### Send Tokens
```http
POST /transactions/send
Authorization: Bearer <token>
Content-Type: application/json

{
  "from": "0x742d35Cc...",
  "to": "0xrecipient...",
  "amount": 1000
}

Response 200:
{
  "transactionHash": "0x456def...",
  "from": "0x742d35Cc...",
  "to": "0xrecipient...",
  "amount": 1000,
  "status": "PENDING"
}
```

#### Pay Fee
```http
POST /transactions/pay-fee
Authorization: Bearer <token>
Content-Type: application/json

{
  "from": "0x742d35Cc...",
  "category": "TUITION",
  "amount": 50000
}

Response 200:
{
  "transactionHash": "0x789ghi...",
  "from": "0x742d35Cc...",
  "category": "TUITION",
  "amount": 50000,
  "status": "SUCCESS",
  "receipt": {
    "receiptId": "REC-1704067200000",
    "timestamp": "2024-01-01T12:00:00Z"
  }
}
```

#### Buy Event Ticket
```http
POST /transactions/buy-ticket
Authorization: Bearer <token>
Content-Type: application/json

{
  "from": "0x742d35Cc...",
  "eventId": 1,
  "quantity": 2
}

Response 200:
{
  "eventId": 1,
  "quantity": 2,
  "tokenIds": [1001, 1002],
  "status": "SUCCESS"
}
```

#### Get Transaction Status
```http
GET /transactions/status/:txHash

Response 200:
{
  "transactionHash": "0x456def...",
  "status": "SUCCESS",
  "blockNumber": 12345678,
  "timestamp": 1704067200000
}
```

### Admin Routes

#### Mint Tokens
```http
POST /admin/mint
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "recipient": "0x742d35Cc...",
  "amount": 1000000
}

Response 200:
{
  "transactionHash": "0xabcdef...",
  "recipient": "0x742d35Cc...",
  "amount": 1000000,
  "status": "SUCCESS"
}
```

#### Get All Users
```http
GET /admin/users
Authorization: Bearer <admin_token>

Response 200:
{
  "users": [
    {
      "id": "123",
      "email": "student@university.edu",
      "role": "STUDENT",
      "wallet": "0x742d35Cc..."
    }
  ]
}
```

#### Get Transactions
```http
GET /admin/transactions?limit=50&offset=0
Authorization: Bearer <admin_token>

Response 200:
{
  "transactions": [
    {
      "id": "0x123",
      "from": "0xfrom...",
      "to": "0xto...",
      "amount": 1000,
      "type": "TRANSFER",
      "status": "SUCCESS",
      "timestamp": 1704067200000
    }
  ]
}
```

#### Get Analytics
```http
GET /admin/analytics
Authorization: Bearer <admin_token>

Response 200:
{
  "totalUsers": 2547,
  "activeWallets": 1894,
  "totalTokensMinted": 1200000,
  "totalFeesCollected": 4520000,
  "transactionCount": 12450,
  "avgTransactionValue": 362.5
}
```

## Error Responses

```json
{
  "error": "Invalid credentials",
  "status": 401
}
```

```json
{
  "error": "Insufficient balance",
  "status": 400
}
```

```json
{
  "error": "Internal Server Error",
  "status": 500
}
```

## WebSocket Events

### Client → Server
```javascript
socket.emit('join-wallet:0x742d35Cc...', { /* no params */ })
socket.emit('transaction-update', { txHash: '0x123...' })
socket.emit('verify-ticket', { tokenId: 1001 })
```

### Server → Client
```javascript
socket.on('balance-updated', (data) => {
  // { address: '0x742d...', balance: 50000 }
})

socket.on('transaction-confirmed', (data) => {
  // { txHash: '0x123...', status: 'SUCCESS' }
})

socket.on('notification', (data) => {
  // { message: 'Fee payment received', type: 'SUCCESS' }
})
```

## Rate Limiting

- **100 requests** per minute per IP
- Returns `429 Too Many Requests` when exceeded

## CORS

Allowed origins: `http://localhost:5173` (configurable via .env)

## Headers

Required headers for all requests:
```
Content-Type: application/json
```

---

For environment setup, see [DEPLOYMENT.md](DEPLOYMENT.md)
For smart contract ABIs, see [SMART_CONTRACTS.md](SMART_CONTRACTS.md)
