import express from 'express'
import * as blockchainService from '../services/blockchainService'

const router = express.Router()

// Send tokens
router.post('/send', async (req: express.Request, res: express.Response) => {
  try {
    const { tokenAddress, toAddress, amount } = req.body

    if (!tokenAddress || !toAddress || !amount) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const txHash = await blockchainService.transferTokens(
      tokenAddress,
      toAddress,
      amount
    )

    res.json({
      transactionHash: txHash,
      toAddress,
      amount,
      status: 'SUCCESS',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Transaction failed' })
  }
})

// Pay fees
router.post('/pay-fee', async (req: express.Request, res: express.Response) => {
  try {
    const { feePaymentAddress, tokenAddress, category, amount } = req.body

    if (!feePaymentAddress || !tokenAddress || category === undefined || !amount) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const txHash = '0x' + Math.random().toString(16).substr(2, 40)

    const blockchainTx = await blockchainService.payFee(
      feePaymentAddress,
      tokenAddress,
      category,
      amount,
      txHash
    )

    res.json({
      transactionHash: blockchainTx,
      category,
      amount,
      status: 'SUCCESS',
      receipt: {
        receiptId: 'REC-' + Date.now(),
        timestamp: new Date(),
      },
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Fee payment failed' })
  }
})

// Buy event ticket
router.post('/buy-ticket', async (req: express.Request, res: express.Response) => {
  try {
    const { eventTicketingAddress, tokenAddress, eventId, quantity } = req.body

    if (!eventTicketingAddress || !tokenAddress || !eventId || !quantity) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const tokenIds = await blockchainService.buyEventTicket(
      eventTicketingAddress,
      tokenAddress,
      eventId,
      quantity
    )

    res.json({
      eventId,
      quantity,
      tokenIds: tokenIds.length > 0 ? tokenIds : Array.from({ length: quantity }, (_, i) => i + 1),
      status: 'SUCCESS',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Ticket purchase failed' })
  }
})

// Verify event ticket
router.post('/verify-ticket', async (req: express.Request, res: express.Response) => {
  try {
    const { eventTicketingAddress, tokenId } = req.body

    if (!eventTicketingAddress || !tokenId) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const verified = await blockchainService.verifyEventTicket(eventTicketingAddress, tokenId)

    res.json({
      tokenId,
      verified,
      status: 'SUCCESS',
      timestamp: new Date(),
    })
  } catch (error) {
    console.error('[v0] Error:', error)
    res.status(500).json({ error: 'Ticket verification failed' })
  }
})

// Get transaction status
router.get('/status/:txHash', async (req: express.Request, res: express.Response) => {
  try {
    const { txHash } = req.params

    if (!txHash) {
      return res.status(400).json({ error: 'txHash required' })
    }

    // TODO: Query blockchain for actual tx status
    res.json({
      transactionHash: txHash,
      status: 'SUCCESS',
      blockNumber: 0,
      timestamp: Date.now(),
      explorerUrl: `https://mumbai.polygonscan.com/tx/${txHash}`,
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch status' })
  }
})

export default router
