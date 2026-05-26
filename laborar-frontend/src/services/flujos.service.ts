import { apiFetch } from './api.client'

export interface FlujoPaso {
  id: number
  flujo_id: number
  orden: number
  nombre: string
  descripcion?: string
  responsable_rol: string
}

export interface Flujo {
  id: number
  nombre: string
  descripcion?: string
  tipo: string
  activo: boolean
  created_at: string
  updated_at: string
  pasos?: FlujoPaso[]
  _count?: { instancias: number }
}

export interface FlujoInstanciaPaso {
  id: number
  instancia_id: number
  orden: number
  nombre: string
  descripcion?: string
  estado: 'pendiente' | 'completado' | 'omitido'
  completado_por?: number
  completado_at?: string
  notas?: string
}

export interface FlujoInstancia {
  id: number
  flujo_id: number
  nombre: string
  empleado_id?: number
  estado: 'activo' | 'completado' | 'cancelado'
  creado_por: number
  created_at: string
  updated_at: string
  flujo?: { nombre: string; tipo: string }
  pasos?: FlujoInstanciaPaso[]
}

export const flujosService = {
  // Plantillas
  getAll: () =>
    apiFetch<{ success: boolean; data: Flujo[] }>('/api/flujos'),

  getById: (id: number) =>
    apiFetch<{ success: boolean; data: Flujo }>(`/api/flujos/${id}`),

  create: (data: { nombre: string; descripcion?: string; tipo: string; pasos?: Array<{ nombre: string; descripcion?: string; responsable_rol?: string }> }) =>
    apiFetch<{ success: boolean; data: Flujo }>('/api/flujos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: Partial<{ nombre: string; descripcion: string; tipo: string; activo: boolean }>) =>
    apiFetch<{ success: boolean; data: Flujo }>(`/api/flujos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    apiFetch<{ success: boolean; data: null }>(`/api/flujos/${id}`, { method: 'DELETE' }),

  updatePasos: (flujoId: number, pasos: Array<{ nombre: string; descripcion?: string; responsable_rol?: string }>) =>
    apiFetch<{ success: boolean; data: FlujoPaso[] }>(`/api/flujos/${flujoId}/pasos`, {
      method: 'PUT',
      body: JSON.stringify({ pasos }),
    }),

  // Instancias
  getInstancias: (estado?: string) =>
    apiFetch<{ success: boolean; data: FlujoInstancia[] }>(
      `/api/flujos/instancias${estado ? `?estado=${estado}` : ''}`,
    ),

  getInstancia: (id: number) =>
    apiFetch<{ success: boolean; data: FlujoInstancia }>(`/api/flujos/instancias/${id}`),

  createInstancia: (flujoId: number, data: { nombre: string; empleado_id?: number }) =>
    apiFetch<{ success: boolean; data: FlujoInstancia }>(`/api/flujos/${flujoId}/instancias`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateInstancia: (id: number, estado: string) =>
    apiFetch<{ success: boolean; data: FlujoInstancia }>(`/api/flujos/instancias/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ estado }),
    }),

  completarPaso: (pasoId: number, estado: 'completado' | 'omitido' | 'pendiente', notas?: string) =>
    apiFetch<{ success: boolean; data: FlujoInstanciaPaso }>(`/api/flujos/instancias/pasos/${pasoId}`, {
      method: 'PATCH',
      body: JSON.stringify({ estado, notas }),
    }),
}
