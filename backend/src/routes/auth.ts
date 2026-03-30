import express from 'express'
import { Router } from 'express'
import * as authService from '../services/authService'

const router = Router()

// Register endpoint
router.post('/register', async (req: express.Request, res: express.Response) => {
  try {
    const { email, password, role, name } = req.body

    if (!email || !password || !role || !name) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Validate role
    if (!['STUDENT', 'ADMIN', 'VENDOR'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' })
    }

    const { user, token } = await authService.registerUser(email, password, name, role)

    res.status(201).json({
      message: 'User created successfully',
      user,
      token,
    })
  } catch (error: any) {
    console.error('[v0] Registration error:', error)
    res.status(400).json({ error: error.message || 'Registration failed' })
  }
})

// Login endpoint
router.post('/login', async (req: express.Request, res: express.Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const { user, token } = await authService.loginUser(email, password)

    res.json({
      message: 'Login successful',
      token,
      user,
    })
  } catch (error: any) {
    console.error('[v0] Login error:', error)
    res.status(401).json({ error: error.message || 'Login failed' })
  }
})

// Verify token
router.get('/verify', (req: express.Request, res: express.Response) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = authService.verifyToken(token)
    const user = authService.getUserById(decoded.id)

    res.json({
      valid: true,
      user,
    })
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

// Get current user
router.get('/me', (req: express.Request, res: express.Response) => {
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

    res.json(user)
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
})

export default router
