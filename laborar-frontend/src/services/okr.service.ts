import { apiFetch } from './api.client'

export interface OKRKeyResult {
  id: number
  objetivo_id: number
  descripcion: string
  valor_base: number
  valor_target: number
  valor_actual: number
  tipo: string
  checkins?: Array<{ id: number; valor: number; comentario?: string; created_at: string }>
}

export interface OKRObjetivo {
  id: number
  titulo: string
  descripcion?: string
  periodo: string
  area: string
  responsable_id: number
  estado: string
  created_at: string
  keyresults: OKRKeyResult[]
  progreso?: number
  semaforo?: 'verde' | 'amarillo' | 'rojo'
}

export interface OKRDashboardArea {
  area: string
  objetivos: (OKRObjetivo & { progreso: number; semaforo: string })[]
  progresoPromedio: number
  semaforo: string
}

export const okrService = {
  getObjetivos: (params?: { area?: string; periodo?: string }) => {
    const qs = new URLSearchParams(params as any).toString()
    return apiFetch<{ success: boolean; data: OKRObjetivo[] }>(`/api/okr/objetivos${qs ? `?${qs}` : ''}`)
  },

  getObjetivo: (id: number) =>
    apiFetch<{ success: boolean; data: OKRObjetivo }>(`/api/okr/objetivos/${id}`),

  createObjetivo: (data: { titulo: string; descripcion?: string; periodo: string; area: string; responsable_id?: number }) =>
    apiFetch<{ success: boolean; data: OKRObjetivo }>('/api/okr/objetivos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateObjetivo: (id: number, data: Partial<{ titulo: string; descripcion: string; estado: string }>) =>
    apiFetch<{ success: boolean; data: OKRObjetivo }>(`/api/okr/objetivos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deleteObjetivo: (id: number) =>
    apiFetch<{ success: boolean }>(`/api/okr/objetivos/${id}`, { method: 'DELETE' }),

  addKeyResult: (objetivo_id: number, data: { descripcion: string; valor_target: number; valor_base?: number; tipo?: string }) =>
    apiFetch<{ success: boolean; data: OKRKeyResult }>(`/api/okr/objetivos/${objetivo_id}/keyresults`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  addCheckin: (keyresult_id: number, data: { valor: number; comentario?: string }) =>
    apiFetch<{ success: boolean; data: any }>(`/api/okr/keyresults/${keyresult_id}/checkins`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getDashboard: (periodo?: string) => {
    const qs = periodo ? `?periodo=${encodeURIComponent(periodo)}` : ''
    return apiFetch<{ success: boolean; data: OKRDashboardArea[] }>(`/api/okr/dashboard${qs}`)
  },
}
