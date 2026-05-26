import { apiFetch } from './api.client'

export interface Notificacion {
  id: number
  user_id: number
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  data?: Record<string, any>
  read: boolean
  read_at?: string
  created_at: string
  updated_at: string
}

export const notificacionesService = {
  getAll: (read?: boolean, page = 1, limit = 20) => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    })
    if (read !== undefined) params.append('read', read.toString())

    return apiFetch<{ success: boolean; data: Notificacion[]; total: number; unread: number }>(
      `/api/notificaciones?${params}`,
      { method: 'GET' }
    )
  },

  getUnread: (limit = 10) =>
    apiFetch<{ success: boolean; data: Notificacion[]; total: number; unread: number }>(
      `/api/notificaciones?read=false&limit=${limit}`,
      { method: 'GET' }
    ),

  markAsRead: (id: number) =>
    apiFetch<{ success: boolean; data: Notificacion }>(`/api/notificaciones/${id}/read`, {
      method: 'PATCH',
    }),

  markAllAsRead: (user_id: number) =>
    apiFetch<{ success: boolean; message: string }>('/api/notificaciones/read-all', {
      method: 'PATCH',
      body: JSON.stringify({ user_id }),
    }),

  delete: (id: number) =>
    apiFetch<{ success: boolean; message: string }>(`/api/notificaciones/${id}`, {
      method: 'DELETE',
    }),
}
