import { apiFetch } from './api.client'
import { useAuthStore } from '@/store/auth.store'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export type TipoReporte = 'asistencia' | 'productividad' | 'permisos' | 'okr'

export interface Reporte {
  id: number
  nombre: string
  tipo: TipoReporte
  parametros: Record<string, any>
  datos: any
  generado_por: number
  created_at: string
}

export const reportesService = {
  getAll: () =>
    apiFetch<{ success: boolean; data: Reporte[] }>('/api/reportes'),

  create: (payload: { nombre: string; tipo: TipoReporte; parametros?: Record<string, any> }) =>
    apiFetch<{ success: boolean; data: Reporte }>('/api/reportes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  delete: (id: number) =>
    apiFetch<{ success: boolean; data: null }>(`/api/reportes/${id}`, { method: 'DELETE' }),

  async downloadCSV(reporte: Reporte) {
    const { accessToken } = useAuthStore.getState()
    const res = await fetch(`${API_URL}/api/reportes/${reporte.id}/download`, {
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
      credentials: 'include',
    })
    if (!res.ok) throw new Error('Error al descargar el reporte')
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${reporte.nombre.replace(/\s+/g, '_')}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },
}
