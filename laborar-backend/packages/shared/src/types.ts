// Roles y permisos
export type UserRole = 'empleado' | 'supervisor' | 'rrhh' | 'admin'

// User
export interface User {
  id: number
  name: string
  email: string
  password_hash: string
  role: UserRole
  company?: string
  area?: string
  avatar?: string
  verified: boolean
  google_id?: string
  created_at: Date
  updated_at: Date
}

// Auth
export interface AuthToken {
  access_token: string
  refresh_token: string
  expires_in: number
}

export interface JWTPayload {
  userId: number
  email: string
  role: UserRole
}

// API Response
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

// Errors
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message)
    Object.setPrototypeOf(this, AppError.prototype)
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(400, message)
  }
}

export class AuthError extends AppError {
  constructor(message: string = 'No autorizado') {
    super(401, message)
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Acceso denegado') {
    super(403, message)
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} no encontrado`)
  }
}
