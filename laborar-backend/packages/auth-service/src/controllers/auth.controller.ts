import { Request, Response } from 'express'
import { ValidationError, AuthError, NotFoundError, ApiResponse } from '@laborar/shared'
import * as authService from '../services/auth.service'

export const register = async (req: Request, res: Response) => {
  const { name, email, password, company } = req.body

  if (!name || !email || !password) {
    throw new ValidationError('Nombre, email y contraseña requeridos')
  }

  const result = await authService.registerUser({ name, email, password, company })

  res.status(201).json({
    success: true,
    data: {
      access_token: result.accessToken,
      refresh_token: result.refreshToken,
      user: result.user,
    },
  } as ApiResponse)
}

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new ValidationError('Email y contraseña requeridos')
  }

  const result = await authService.loginUser(email, password)

  res.cookie('refresh_token', result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
  })

  res.json({
    success: true,
    data: {
      access_token: result.accessToken,
      user: result.user,
    },
  } as ApiResponse)
}

export const refresh = async (req: Request, res: Response) => {
  const token = req.cookies.refresh_token

  if (!token) {
    throw new AuthError('Token de refresco no encontrado')
  }

  const result = await authService.refreshToken(token)

  res.cookie('refresh_token', result.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })

  res.json({
    success: true,
    data: {
      access_token: result.accessToken,
    },
  } as ApiResponse)
}

export const logout = async (req: Request, res: Response) => {
  res.clearCookie('refresh_token')
  res.json({ success: true, message: 'Sesión cerrada' })
}

export const getMe = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new AuthError('No autenticado')
  }

  const user = await authService.getUserById(req.user.userId)

  res.json({
    success: true,
    data: user,
  } as ApiResponse)
}

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body

  if (!email) {
    throw new ValidationError('Email requerido')
  }

  await authService.sendPasswordReset(email)

  res.json({
    success: true,
    message: 'Email de recuperación enviado',
  })
}

export const resetPassword = async (req: Request, res: Response) => {
  const { token, password } = req.body

  if (!token || !password) {
    throw new ValidationError('Token y contraseña requeridos')
  }

  await authService.resetPassword(token, password)

  res.json({
    success: true,
    message: 'Contraseña actualizada',
  })
}

export const updateUserRole = async (req: Request, res: Response) => {
  const { id } = req.params
  const { role } = req.body

  if (!req.user || req.user.role !== 'admin') {
    throw new ValidationError('Solo administradores pueden cambiar roles')
  }

  if (!role || !['empleado', 'supervisor', 'rrhh', 'admin'].includes(role)) {
    throw new ValidationError('Rol inválido')
  }

  const user = await authService.updateUserRole(parseInt(id), role)

  res.json({
    success: true,
    data: user,
  } as ApiResponse)
}
