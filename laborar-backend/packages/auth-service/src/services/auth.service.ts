import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '../../prisma/generated'
import { AuthError, NotFoundError, ValidationError, User, JWTPayload } from '@laborar/shared'
import crypto from 'crypto'

const prisma = new PrismaClient()

const getSecrets = () => ({
  JWT_SECRET: process.env.JWT_SECRET!,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
})

export interface AuthResult {
  accessToken: string
  refreshToken: string
  user: Omit<User, 'password_hash'>
}

const generateTokens = (user: any): { accessToken: string; refreshToken: string } => {
  const { JWT_SECRET, JWT_REFRESH_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN } = getSecrets()
  const payload: JWTPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  }

  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
  const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN })

  return { accessToken, refreshToken }
}

export const registerUser = async (data: {
  name: string
  email: string
  password: string
  company?: string
}): Promise<AuthResult> => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } })
  if (existing) {
    throw new ValidationError('El email ya está registrado')
  }

  const passwordHash = await bcrypt.hash(data.password, 12)

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password_hash: passwordHash,
      company: data.company,
      verified: false,
    },
  })

  const { accessToken, refreshToken } = generateTokens(user)

  // Guardar refresh token hasheado
  const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
  await prisma.refreshToken.create({
    data: {
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  const { password_hash, ...userWithoutPassword } = user
  return { accessToken, refreshToken, user: userWithoutPassword as any }
}

export const loginUser = async (email: string, password: string): Promise<AuthResult> => {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw new AuthError('Email o contraseña incorrectos')
  }

  const isValid = await bcrypt.compare(password, user.password_hash)
  if (!isValid) {
    throw new AuthError('Email o contraseña incorrectos')
  }

  const { accessToken, refreshToken } = generateTokens(user)

  // Guardar refresh token hasheado
  const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
  await prisma.refreshToken.create({
    data: {
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  })

  const { password_hash, ...userWithoutPassword } = user
  return { accessToken, refreshToken, user: userWithoutPassword as any }
}

export const refreshToken = async (token: string): Promise<{ accessToken: string; refreshToken: string }> => {
  try {
    const decoded = jwt.verify(token, getSecrets().JWT_REFRESH_SECRET) as JWTPayload
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } })

    if (!user) {
      throw new AuthError('Usuario no encontrado')
    }

    return generateTokens(user)
  } catch (error) {
    throw new AuthError('Token inválido')
  }
}

export const getUserById = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw new NotFoundError('Usuario')
  }

  const { password_hash, ...userWithoutPassword } = user
  return userWithoutPassword
}

export const sendPasswordReset = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    // Por seguridad, no decimos si el email existe o no
    return
  }

  const resetToken = crypto.randomBytes(32).toString('hex')
  const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex')

  await prisma.passwordReset.create({
    data: {
      user_id: user.id,
      token_hash: tokenHash,
      expires_at: new Date(Date.now() + 60 * 60 * 1000), // 1 hora
    },
  })

  // TODO: Enviar email con el resetToken
  console.log(`Reset link: http://localhost:5173/auth/reset-password?token=${resetToken}`)
}

export const resetPassword = async (token: string, newPassword: string) => {
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex')

  const reset = await prisma.passwordReset.findUnique({
    where: { token_hash: tokenHash },
  })

  if (!reset || reset.used || reset.expires_at < new Date()) {
    throw new AuthError('Token inválido o expirado')
  }

  const passwordHash = await bcrypt.hash(newPassword, 12)

  await prisma.user.update({
    where: { id: reset.user_id },
    data: { password_hash: passwordHash },
  })

  await prisma.passwordReset.update({
    where: { id: reset.id },
    data: { used: true },
  })
}

export const updateUserRole = async (userId: number, role: string) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { role },
  })

  const { password_hash, ...userWithoutPassword } = user
  return userWithoutPassword
}
