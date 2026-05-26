import { apiFetch } from './api.client'

export interface Curso {
  id: number
  nombre: string
  area: string
  descripcion?: string
  estado: 'activo' | 'testeo' | 'pausado' | 'cancelado'
  fecha_lanzamiento?: string
  brochure_url?: string
  created_at: string
  updated_at: string
}

export const cursosService = {
  getCursos: (params?: { estado?: string; area?: string }) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params || {}).filter(([, v]) => v !== undefined)) as any,
    ).toString()
    return apiFetch<{ success: boolean; data: Curso[] }>(`/api/cursos${qs ? `?${qs}` : ''}`)
  },

  getCurso: (id: number) =>
    apiFetch<{ success: boolean; data: Curso }>(`/api/cursos/${id}`),

  createCurso: (data: { nombre: string; area: string; descripcion?: string; estado?: string; fecha_lanzamiento?: string; brochure_url?: string }) =>
    apiFetch<{ success: boolean; data: Curso }>('/api/cursos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCurso: (id: number, data: Partial<Curso>) =>
    apiFetch<{ success: boolean; data: Curso }>(`/api/cursos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deleteCurso: (id: number) =>
    apiFetch<{ success: boolean }>(`/api/cursos/${id}`, { method: 'DELETE' }),
}
