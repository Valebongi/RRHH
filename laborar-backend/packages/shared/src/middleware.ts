import { Request, Response, NextFunction } from 'express'
import { JWTPayload, AuthError } from './types'
import jwt from 'jsonwebtoken'

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload
    }
  }
}

export const authMiddleware = (secret: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      throw new AuthError('Token no proporcionado')
    }

    try {
      const decoded = jwt.verify(token, secret) as JWTPayload
      req.user = decoded
      next()
    } catch (error) {
      throw new AuthError('Token inválido')
    }
  }
}

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = error.statusCode || 500
  const message = error.message || 'Error interno del servidor'

  res.status(statusCode).json({
    success: false,
    error: message,
  })
}
