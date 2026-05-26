import { apiFetch } from './api.client'

export interface Horario {
  id: number
  area: string
  day_of_week: number
  start_time: string
  end_time: string
  break_time?: number
  created_at: string
  updated_at: string
}

export const horariosService = {
  getAll: (area?: string) => {
    const params = area ? `?area=${area}` : ''
    return apiFetch<{ success: boolean; data: Horario[] }>(`/api/horarios${params}`, {
      method: 'GET',
    })
  },

  create: (area: string, day_of_week: number, start_time: string, end_time: string, break_time?: number) =>
    apiFetch<{ success: boolean; data: Horario }>('/api/horarios', {
      method: 'POST',
      body: JSON.stringify({ area, day_of_week, start_time, end_time, break_time }),
    }),
}
