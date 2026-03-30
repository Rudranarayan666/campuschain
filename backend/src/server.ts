import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import 'dotenv/config'

// Routes
import authRoutes from './routes/auth'
import walletRoutes from './routes/wallet'
import transactionRoutes from './routes/transactions'
import adminRoutes from './routes/admin'

const app = express()
const httpServer = createServer(app)
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST'],
  },
})

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('combined'))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/wallet', walletRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/admin', adminRoutes)

// WebSocket
io.on('connection', (socket) => {
  console.log('[v0] New WebSocket connection:', socket.id)

  socket.on('join-wallet', (walletAddress) => {
    socket.join(`wallet:${walletAddress}`)
    console.log(`[v0] User joined wallet room: ${walletAddress}`)
  })

  socket.on('disconnect', () => {
    console.log('[v0] User disconnected:', socket.id)
  })
})

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('[v0] Error:', err)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

// Store io instance for use in routes
app.set('io', io)

export default app
