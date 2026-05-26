import { apiFetch } from './api.client'

export interface Area {
  id: number
  name: string
  description?: string
  manager?: string
  employee_count: number
  created_at: string
  updated_at: string
}

export const areasService = {
  getAll: () =>
    apiFetch<{ success: boolean; data: Area[] }>('/api/areas'),

  getById: (id: number) =>
    apiFetch<{ success: boolean; data: Area }>(`/api/areas/${id}`),

  create: (data: { name: string; description?: string; manager?: string }) =>
    apiFetch<{ success: boolean; data: Area }>('/api/areas', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: { name?: string; description?: string; manager?: string }) =>
    apiFetch<{ success: boolean; data: Area }>(`/api/areas/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    apiFetch<{ success: boolean }>(`/api/areas/${id}`, { method: 'DELETE' }),
}
