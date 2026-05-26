import { apiFetch } from './api.client'
import type { AuthResponse, LoginPayload, RegisterPayload } from '@/types'

type WrappedAuth = { success: boolean; data: AuthResponse }

export const authService = {
  login: async (data: LoginPayload) => {
    const res = await apiFetch<WrappedAuth>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return res.data
  },

  register: async (data: RegisterPayload) => {
    const res = await apiFetch<WrappedAuth>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return res.data
  },

  logout: () =>
    apiFetch('/auth/logout', { method: 'POST' }),

  refreshToken: async () => {
    const res = await apiFetch<{ success: boolean; data: { access_token: string } }>('/auth/refresh', { method: 'POST' })
    return res.data
  },

  me: () =>
    apiFetch('/auth/me', { method: 'GET' }),

  forgotPassword: (email: string) =>
    apiFetch('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token: string, password: string) =>
    apiFetch('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    }),
}
