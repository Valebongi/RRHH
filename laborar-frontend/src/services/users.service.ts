import { apiFetch } from './api.client'

export interface Empleado {
  id: number
  user_id: number
  phone?: string
  position: string
  hire_date: string
  salary: number
  status: string
  created_at: string
  updated_at: string
}

export interface Area {
  id: number
  name: string
  description?: string
  created_at: string
  updated_at: string
}

export const empleadosService = {
  getAll: (page = 1, limit = 20) =>
    apiFetch<{ success: boolean; data: Empleado[]; total: number }>(
      `/api/empleados?page=${page}&limit=${limit}`,
      { method: 'GET' }
    ),

  getById: (id: number) =>
    apiFetch<{ success: boolean; data: Empleado }>(`/api/empleados/${id}`, {
      method: 'GET',
    }),

  create: (data: Partial<Empleado>) =>
    apiFetch<{ success: boolean; data: Empleado }>('/api/empleados', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: Partial<Empleado>) =>
    apiFetch<{ success: boolean; data: Empleado }>(`/api/empleados/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    apiFetch<{ success: boolean; message: string }>(`/api/empleados/${id}`, {
      method: 'DELETE',
    }),
}

export const areasService = {
  getAll: () =>
    apiFetch<{ success: boolean; data: Area[] }>('/api/areas', {
      method: 'GET',
    }),

  create: (name: string, description?: string) =>
    apiFetch<{ success: boolean; data: Area }>('/api/areas', {
      method: 'POST',
      body: JSON.stringify({ name, description }),
    }),
}
