export interface User {
  id: number
  name: string
  email: string
  role: 'empleado' | 'supervisor' | 'rrhh' | 'admin'
  area?: string
  avatar?: string
  company?: string
  verified?: boolean
  empleado_id?: number
}

export interface AuthResponse {
  access_token: string
  refresh_token?: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
  area?: string
  remember?: boolean
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  company?: string
}

export interface Notification {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
  read: boolean
  createdAt: Date
}

