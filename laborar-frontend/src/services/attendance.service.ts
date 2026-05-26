import { apiFetch } from './api.client'

export interface Asistencia {
  id: number
  empleado_id: number
  date: string
  entry_time?: string
  exit_time?: string
  status: 'presente' | 'ausente' | 'justificado' | 'retardo'
  notes?: string
  created_at: string
  updated_at: string
}

export interface Permiso {
  id: number
  empleado_id: number
  type: 'vacaciones' | 'enfermedad' | 'otros'
  start_date: string
  end_date: string
  reason?: string
  status: 'pendiente' | 'aprobado' | 'rechazado'
  created_at: string
  updated_at: string
}

export const asistenciaService = {
  getByEmployee: (empleado_id: number, from?: string, to?: string, page = 1, limit = 30) => {
    const params = new URLSearchParams({
      empleado_id: empleado_id.toString(),
      page: page.toString(),
      limit: limit.toString(),
    })
    if (from) params.append('from', from)
    if (to) params.append('to', to)

    return apiFetch<{ success: boolean; data: Asistencia[]; total: number; hasMore: boolean }>(
      `/api/asistencia?${params}`,
      { method: 'GET' }
    )
  },

  clockIn: (empleado_id: number) =>
    apiFetch<{ success: boolean; data: Asistencia; message: string }>('/api/asistencia/entry', {
      method: 'POST',
      body: JSON.stringify({ empleado_id }),
    }),

  clockOut: (empleado_id: number) =>
    apiFetch<{ success: boolean; data: Asistencia; message: string }>('/api/asistencia/exit', {
      method: 'POST',
      body: JSON.stringify({ empleado_id }),
    }),
}

export const permisosService = {
  getByEmployee: (empleado_id: number, status?: string) => {
    const params = new URLSearchParams({ empleado_id: empleado_id.toString() })
    if (status) params.append('status', status)

    return apiFetch<{ success: boolean; data: Permiso[] }>(`/api/permisos?${params}`, {
      method: 'GET',
    })
  },

  request: (empleado_id: number, type: string, start_date: string, end_date: string, reason?: string) =>
    apiFetch<{ success: boolean; data: Permiso }>('/api/permisos', {
      method: 'POST',
      body: JSON.stringify({ empleado_id, type, start_date, end_date, reason }),
    }),

  approve: (id: number) =>
    apiFetch<{ success: boolean; data: Permiso }>(`/api/permisos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'aprobado' }),
    }),

  reject: (id: number) =>
    apiFetch<{ success: boolean; data: Permiso }>(`/api/permisos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'rechazado' }),
    }),
}
