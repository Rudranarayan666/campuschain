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
    
    // Get all transactions from simulation/provider
    const transactions = blockchainService.getTransactions('0xAdmin').concat(blockchainService.getTransactions('0xStudent1'))
    
    // De-duplicate and sort by timestamp
    const uniqueTransactions = Array.from(new Set(transactions.map(t => t.hash)))
      .map(hash => transactions.find(t => t.hash === hash))
      .sort((a, b) => b.timestamp - a.timestamp)

    const paginated = uniqueTransactions.slice(
      parseInt(offset as string),
      parseInt(offset as string) + parseInt(limit as string)
    )

    res.json({
      count: uniqueTransactions.length,
      limit: parseInt(limit as string),
      offset: parseInt(offset as string),
      transactions: paginated,
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' })
  }
})

// Get analytics
router.get('/analytics', verifyAdmin, async (req: express.Request, res: express.Response) => {
  try {
    const users = authService.getAllUsers()
    
    // In simulation mode, we can just sum up the store
    // This is a placeholder for actual aggregation logic
    const analytics = {
      totalUsers: users.length,
      activeWallets: users.filter(u => u.walletAddress).length,
      totalTokensMinted: 1250000, 
      totalFeesCollected: 45200,
      transactionCount: 842,
      avgTransactionValue: 124.5,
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
