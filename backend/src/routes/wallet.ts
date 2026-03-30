import express from 'express'
import * as blockchainService from '../services/blockchainService'
import * as authService from '../services/authService'

const router = express.Router()

// Get wallet balance
router.get('/balance/:address', async (req: express.Request, res: express.Response) => {
  try {
    const { address } = req.params
    const { tokenAddress } = req.query

    if (!address) {
      return res.status(400).json({ error: 'Address required' })
    }

    let balance = '0'
    if (tokenAddress) {
      // Get CPT token balance
      balance = await blockchainService.getTokenBalance(
        tokenAddress as string,
        address
      )
    } else {
      // Get MATIC balance
      balance = await blockchainService.getBalance(address)
    }

    res.json({
      address,
      balance: parseFloat(balance),
      token: tokenAddress ? 'CPT' : 'MATIC',
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Failed to fetch balance' })
  }
})

// Get user wallet
router.get('/info', async (req: express.Request, res: express.Response) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = authService.verifyToken(token)
    const user = authService.getUserById(decoded.id)

    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      address: user.walletAddress,
      email: user.email,
      name: user.name,
      role: user.role,
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

// Get transaction history
router.get('/history/:address', async (req: express.Request, res: express.Response) => {
  try {
    const { address } = req.params

    // TODO: Fetch from database
    const mockTransactions = [
      {
        id: '0x123abc',
        from: address,
        to: '0xrecipient',
        amount: 1000,
        type: 'TRANSFER',
        status: 'SUCCESS',
        timestamp: Date.now(),
      },
    ]

    res.json({
      address,
      count: mockTransactions.length,
      transactions: mockTransactions,
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch history' })
  }
})

export default router
