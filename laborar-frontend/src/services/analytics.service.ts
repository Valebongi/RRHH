import { apiFetch } from './api.client'

export interface ResumenAnalytics {
  total_empleados: number
  presentes_hoy: number
  ausencias_hoy: number
  permisos_pendientes: number
  porcentaje_asistencia: number
}

export interface AsistenciaDia {
  fecha: string
  presentes: number
  ausentes: number
  retardos: number
}

export interface ProductividadDpto {
  departamento: string
  total: number
  presentes: number
  ausentes: number
  retardos: number
  porcentaje_asistencia: number
}

export interface ResumenPermisos {
  total: number
  por_estado: { pendiente: number; aprobado: number; rechazado: number }
  por_tipo: { vacaciones: number; enfermedad: number; otros: number }
}

export const analyticsService = {
  getResumen: () =>
    apiFetch<{ success: boolean; data: ResumenAnalytics }>('/api/analytics/resumen'),

  getAsistencia: (params?: { desde?: string; hasta?: string; area?: string }) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params || {}).filter(([, v]) => v !== undefined)) as any,
    ).toString()
    return apiFetch<{ success: boolean; data: AsistenciaDia[] }>(`/api/analytics/asistencia${qs ? `?${qs}` : ''}`)
  },

  getProductividad: (params?: { desde?: string; hasta?: string }) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params || {}).filter(([, v]) => v !== undefined)) as any,
    ).toString()
    return apiFetch<{ success: boolean; data: ProductividadDpto[] }>(`/api/analytics/productividad${qs ? `?${qs}` : ''}`)
  },

  getPermisos: () =>
    apiFetch<{ success: boolean; data: ResumenPermisos }>('/api/analytics/permisos'),

  getOKRProgress: (periodo?: string) => {
    const qs = periodo ? `?periodo=${encodeURIComponent(periodo)}` : ''
    return apiFetch<{ success: boolean; data: any[] }>(`/api/analytics/okr${qs}`)
  },
}
