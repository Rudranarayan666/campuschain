import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

const JWT_SECRET = process.env.JWT_SECRET || 'campus-chain-secret-2024'
const JWT_EXPIRY = process.env.JWT_EXPIRY || '7d'

// Mock user database
const users: Map<string, any> = new Map()

export interface User {
  id: string
  email: string
  passwordHash: string
  role: 'STUDENT' | 'ADMIN' | 'VENDOR'
  name: string
  walletAddress: string
  createdAt: Date
}

// Seed function for demo
const seedUsers = async () => {
  const salt = await bcrypt.genSalt(10)
  const hashedPw = await bcrypt.hash('password123', salt)

  const admin: User = {
    id: 'admin-001',
    email: 'admin@campuschain.com',
    passwordHash: hashedPw,
    role: 'ADMIN',
    name: 'University Admin',
    walletAddress: '0xAdmin',
    createdAt: new Date(),
  }

  const student: User = {
    id: 'student-001',
    email: 'student@campuschain.com',
    passwordHash: hashedPw,
    role: 'STUDENT',
    name: 'Rahul Sharma',
    walletAddress: '0xStudent1',
    createdAt: new Date(),
  }

  const vendor: User = {
    id: 'vendor-001',
    email: 'canteen@campuschain.com',
    passwordHash: hashedPw,
    role: 'VENDOR',
    name: 'Central Canteen',
    walletAddress: '0xVendor',
    createdAt: new Date(),
  }

  users.set(admin.email, admin)
  users.set(student.email, student)
  users.set(vendor.email, vendor)
  console.log('[CampusChain] Demo users seeded:', Array.from(users.keys()))
}

seedUsers()

export const registerUser = async (
  email: string,
  password: string,
  name: string,
  role: string
): Promise<{ user: Omit<User, 'passwordHash'>; token: string }> => {
  try {
    if (users.has(email)) {
      throw new Error('User already exists')
    }

    const salt = await bcrypt.genSalt(10)
    const passwordHash = await bcrypt.hash(password, salt)

    const userId = crypto.randomBytes(16).toString('hex')
    const walletAddress = '0x' + crypto.randomBytes(20).toString('hex')

    const user: User = {
      id: userId,
      email,
      passwordHash,
      role: role as 'STUDENT' | 'ADMIN' | 'VENDOR',
      name,
      walletAddress,
      createdAt: new Date(),
    }

    users.set(email, user)
    console.log('[CampusChain] User registered:', email)

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET as jwt.Secret,
      { expiresIn: JWT_EXPIRY } as any
    )

    const { passwordHash: _, ...userWithoutPassword } = user
    return { user: userWithoutPassword, token }
  } catch (error) {
    console.error('[CampusChain] Registration error:', error)
    throw error
  }
}

export const loginUser = async (
  email: string,
  password: string
): Promise<{ user: Omit<User, 'passwordHash'>; token: string }> => {
  try {
    const user = users.get(email)
    if (!user) {
      throw new Error('Invalid credentials')
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash)
    if (!isValidPassword) {
      throw new Error('Invalid credentials')
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET as jwt.Secret,
      { expiresIn: JWT_EXPIRY } as any
    )

    console.log('[CampusChain] User logged in:', email)

    const { passwordHash: _, ...userWithoutPassword } = user
    return { user: userWithoutPassword, token }
  } catch (error) {
    console.error('[CampusChain] Login error:', error)
    throw error
  }
}

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    throw new Error('Invalid token')
  }
}

export const getUserById = (userId: string): Omit<User, 'passwordHash'> | null => {
  for (const user of users.values()) {
    if (user.id === userId) {
      const { passwordHash: _, ...userWithoutPassword } = user
      return userWithoutPassword
    }
  }
  return null
}

export const getAllUsers = (): Omit<User, 'passwordHash'>[] => {
  return Array.from(users.values()).map(({ passwordHash: _, ...user }) => user)
}
