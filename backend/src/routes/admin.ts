import express from 'express'
import * as blockchainService from '../services/blockchainService'
import * as authService from '../services/authService'

const router = express.Router()

// Middleware to verify admin
const verifyAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = authService.verifyToken(token)
    if (decoded.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' })
    }

    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

// Mint tokens
router.post('/mint', verifyAdmin, async (req: express.Request, res: express.Response) => {
  try {
    const { tokenAddress, recipient, amount } = req.body

    if (!tokenAddress || !recipient || !amount) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const txHash = await blockchainService.mintTokens(tokenAddress, recipient, amount)

    res.json({
      transactionHash: txHash,
      recipient,
      amount,
      status: 'SUCCESS',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Minting failed' })
  }
})

// Get all users
router.get('/users', verifyAdmin, (req: express.Request, res: express.Response) => {
  try {
    const users = authService.getAllUsers()

    res.json({
      count: users.length,
      users,
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

// Get user by ID
router.get('/users/:userId', verifyAdmin, (req: express.Request, res: express.Response) => {
  try {
    const { userId } = req.params
    const user = authService.getUserById(userId)

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' })
  }
})

// Get transaction logs
router.get('/transactions', verifyAdmin, (req: express.Request, res: express.Response) => {
  try {
    const { limit = '50', offset = '0' } = req.query

    // TODO: Query from database
    const mockTransactions = [
      {
        id: '0x123abc',
        from: '0xfrom',
        to: '0xto',
        amount: 1000,
        type: 'TRANSFER',
        status: 'SUCCESS',
        timestamp: Date.now(),
      },
      {
        id: '0x456def',
        from: '0xfrom2',
        to: '0xto2',
        amount: 50000,
        type: 'FEE_PAYMENT',
        status: 'SUCCESS',
        timestamp: Date.now() - 3600000,
      },
    ]

    const paginated = mockTransactions.slice(
      parseInt(offset as string),
      parseInt(offset as string) + parseInt(limit as string)
    )

    res.json({
      count: mockTransactions.length,
      limit: parseInt(limit as string),
      offset: parseInt(offset as string),
      transactions: paginated,
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' })
  }
})

// Get analytics
router.get('/analytics', verifyAdmin, (req: express.Request, res: express.Response) => {
  try {
    const users = authService.getAllUsers()
    
    const analytics = {
      totalUsers: users.length,
      activeWallets: users.length,
      totalTokensMinted: 1200000,
      totalFeesCollected: 4520000,
      transactionCount: 12450,
      avgTransactionValue: 362.5,
      usersByRole: {
        STUDENT: users.filter(u => u.role === 'STUDENT').length,
        ADMIN: users.filter(u => u.role === 'ADMIN').length,
        VENDOR: users.filter(u => u.role === 'VENDOR').length,
      },
    }

    res.json(analytics)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' })
  }
})

export default router
