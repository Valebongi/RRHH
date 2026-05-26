import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { authMiddleware, errorHandler, ApiResponse } from '@laborar/shared'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '../prisma/generated'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3007
const JWT_SECRET = process.env.JWT_SECRET!
const USERS_URL = process.env.USERS_SERVICE_URL || 'http://localhost:3002'
const ATTENDANCE_URL = process.env.ATTENDANCE_SERVICE_URL || 'http://localhost:3003'
const TASKS_URL = process.env.TASKS_SERVICE_URL || 'http://localhost:3004'

const prisma = new PrismaClient()
const requireAuth = authMiddleware(JWT_SECRET)

const SERVICE_TOKEN = jwt.sign(
  { userId: 0, email: 'analytics@internal', role: 'admin' },
  JWT_SECRET,
  { expiresIn: '1d' },
)

async function fetchInternal<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${SERVICE_TOKEN}` },
  })
  const json = await res.json() as any
  if (!json.success) throw new Error(`Error interno: ${json.error}`)
  return json.data as T
}

// ============ DATA HELPERS (reutilizados por analytics y reportes) ============

async function getAsistenciaData(params: { desde?: string; hasta?: string; area?: string }) {
  const hoy = new Date()
  const hace30Dias = new Date(hoy.getTime() - 30 * 24 * 60 * 60 * 1000)
  const desdeDate = params.desde ? new Date(params.desde) : hace30Dias
  const hastaDate = params.hasta ? new Date(params.hasta) : hoy

  let empleados: any[] = []
  try {
    const raw = await fetchInternal<any[]>(`${USERS_URL}/api/empleados?limit=500`)
    empleados = Array.isArray(raw)
      ? raw.filter((e: any) => e.status === 'activo' && (!params.area || e.area === params.area))
      : []
  } catch { /* ignorar */ }

  const porDia: Record<string, { fecha: string; presentes: number; ausentes: number; retardos: number }> = {}

  await Promise.allSettled(
    empleados.slice(0, 50).map(async (emp: any) => {
      try {
        const registros = await fetchInternal<any[]>(
          `${ATTENDANCE_URL}/api/asistencia?empleado_id=${emp.id}&from=${desdeDate.toISOString()}&to=${hastaDate.toISOString()}&limit=100`,
        )
        for (const r of registros) {
          const fecha = new Date(r.date).toISOString().split('T')[0]
          if (!porDia[fecha]) porDia[fecha] = { fecha, presentes: 0, ausentes: 0, retardos: 0 }
          if (r.status === 'presente') porDia[fecha].presentes++
          else if (r.status === 'retardo') porDia[fecha].retardos++
          else if (r.status === 'ausente') porDia[fecha].ausentes++
        }
      } catch { /* ignorar */ }
    }),
  )

  return Object.values(porDia).sort((a, b) => a.fecha.localeCompare(b.fecha))
}

async function getProductividadData(params: { desde?: string; hasta?: string }) {
  const hoy = new Date()
  const hace7Dias = new Date(hoy.getTime() - 7 * 24 * 60 * 60 * 1000)
  const desdeDate = params.desde ? new Date(params.desde) : hace7Dias
  const hastaDate = params.hasta ? new Date(params.hasta) : hoy

  let empleados: any[] = []
  try {
    const raw = await fetchInternal<any[]>(`${USERS_URL}/api/empleados?limit=500`)
    empleados = Array.isArray(raw) ? raw.filter((e: any) => e.status === 'activo') : []
  } catch { /* ignorar */ }

  const porDept: Record<string, any> = {}

  await Promise.allSettled(
    empleados.slice(0, 50).map(async (emp: any) => {
      const dept = emp.department || emp.area || 'Sin departamento'
      if (!porDept[dept]) porDept[dept] = { departamento: dept, total: 0, presentes: 0, ausentes: 0, retardos: 0 }
      porDept[dept].total++
      try {
        const registros = await fetchInternal<any[]>(
          `${ATTENDANCE_URL}/api/asistencia?empleado_id=${emp.id}&from=${desdeDate.toISOString()}&to=${hastaDate.toISOString()}&limit=30`,
        )
        for (const r of registros) {
          if (r.status === 'presente') porDept[dept].presentes++
          else if (r.status === 'retardo') porDept[dept].retardos++
          else if (r.status === 'ausente') porDept[dept].ausentes++
        }
      } catch { /* ignorar */ }
    }),
  )

  return Object.values(porDept).map((d: any) => ({
    ...d,
    porcentaje_asistencia: d.total > 0 ? Math.round((d.presentes / d.total) * 100) : 0,
  }))
}

async function getPermisosData() {
  const permisos = await fetchInternal<any[]>(`${ATTENDANCE_URL}/api/permisos?limit=500`)
  const lista = Array.isArray(permisos) ? permisos : []
  return {
    total: lista.length,
    por_estado: {
      pendiente: lista.filter((p: any) => p.status === 'pendiente').length,
      aprobado: lista.filter((p: any) => p.status === 'aprobado').length,
      rechazado: lista.filter((p: any) => p.status === 'rechazado').length,
    },
    por_tipo: {
      vacaciones: lista.filter((p: any) => p.type === 'vacaciones').length,
      enfermedad: lista.filter((p: any) => p.type === 'enfermedad').length,
      otros: lista.filter((p: any) => p.type === 'otros').length,
    },
  }
}

async function getOKRData(params: { periodo?: string }) {
  const url = `${TASKS_URL}/api/okr/dashboard${params.periodo ? `?periodo=${params.periodo}` : ''}`
  return fetchInternal<any[]>(url)
}

// ============ CSV HELPER ============

function toCSV(data: any): string {
  if (Array.isArray(data) && data.length > 0) {
    const headers = Object.keys(data[0])
    const rows = data.map((row: any) =>
      headers.map((h) => `"${String(row[h] ?? '').replace(/"/g, '""')}"`).join(','),
    )
    return [headers.join(','), ...rows].join('\n')
  }
  // Objeto plano → filas clave,valor
  const rows: string[] = ['clave,valor']
  const flatten = (obj: any, prefix = '') => {
    for (const [k, v] of Object.entries(obj)) {
      if (v !== null && typeof v === 'object') {
        flatten(v, `${prefix}${k}.`)
      } else {
        rows.push(`"${prefix}${k}","${v}"`)
      }
    }
  }
  flatten(data)
  return rows.join('\n')
}

// ============ MIDDLEWARE ============

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(','), credentials: true }))
app.use(express.json())

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'analytics-service' })
})

// ============ ANALYTICS ============

app.get('/api/analytics/resumen', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const hoy = new Date().toISOString().split('T')[0]
    const [empleados, asistenciaHoy, permisos] = await Promise.allSettled([
      fetchInternal<any[]>(`${USERS_URL}/api/empleados?limit=1000`),
      fetchInternal<any[]>(`${ATTENDANCE_URL}/api/asistencia?empleado_id=0&from=${hoy}&to=${hoy}&limit=1000`).catch(() => []),
      fetchInternal<any[]>(`${ATTENDANCE_URL}/api/permisos?status=pendiente`),
    ])

    const totalEmpleados = empleados.status === 'fulfilled' && Array.isArray(empleados.value)
      ? empleados.value.filter((e: any) => e.status === 'activo').length
      : 0
    const registrosHoy = asistenciaHoy.status === 'fulfilled' && Array.isArray(asistenciaHoy.value)
      ? asistenciaHoy.value : []
    const presentesHoy = registrosHoy.filter((r: any) => r.status === 'presente').length
    const permisosPendientes = permisos.status === 'fulfilled' && Array.isArray(permisos.value)
      ? permisos.value.length : 0

    res.json({
      success: true,
      data: {
        total_empleados: totalEmpleados,
        presentes_hoy: presentesHoy,
        ausencias_hoy: Math.max(0, totalEmpleados - presentesHoy),
        permisos_pendientes: permisosPendientes,
        porcentaje_asistencia: totalEmpleados > 0 ? Math.round((presentesHoy / totalEmpleados) * 100) : 0,
      },
    } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/analytics/asistencia', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { desde, hasta, area } = req.query
    const data = await getAsistenciaData({
      desde: desde as string,
      hasta: hasta as string,
      area: area as string,
    })
    res.json({ success: true, data } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/analytics/productividad', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { desde, hasta } = req.query
    const data = await getProductividadData({ desde: desde as string, hasta: hasta as string })
    res.json({ success: true, data } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/analytics/permisos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await getPermisosData()
    res.json({ success: true, data } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/analytics/okr', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { periodo } = req.query
    const data = await getOKRData({ periodo: periodo as string })
    res.json({ success: true, data } as ApiResponse)
  } catch (error) { next(error) }
})

// ============ REPORTES ============

app.get('/api/reportes', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reportes = await prisma.reporte.findMany({ orderBy: { created_at: 'desc' } })
    const data = reportes.map((r) => ({
      ...r,
      parametros: JSON.parse(r.parametros),
      datos: JSON.parse(r.datos),
    }))
    res.json({ success: true, data } as ApiResponse)
  } catch (error) { next(error) }
})

app.post('/api/reportes', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, tipo, parametros = {} } = req.body
    const userId = (req as any).user.userId

    if (!nombre || !tipo) {
      return res.status(400).json({ success: false, error: 'nombre y tipo son requeridos' })
    }

    const tiposValidos = ['asistencia', 'productividad', 'permisos', 'okr']
    if (!tiposValidos.includes(tipo)) {
      return res.status(400).json({
        success: false,
        error: `tipo inválido. Opciones: ${tiposValidos.join(', ')}`,
      })
    }

    let datos: any
    try {
      if (tipo === 'asistencia') datos = await getAsistenciaData(parametros)
      else if (tipo === 'productividad') datos = await getProductividadData(parametros)
      else if (tipo === 'permisos') datos = await getPermisosData()
      else if (tipo === 'okr') datos = await getOKRData(parametros)
    } catch (e: any) {
      datos = { error: 'No se pudieron obtener datos al momento de generar', detalle: e.message }
    }

    const reporte = await prisma.reporte.create({
      data: {
        nombre,
        tipo,
        parametros: JSON.stringify(parametros),
        datos: JSON.stringify(datos),
        generado_por: userId,
      },
    })

    res.status(201).json({
      success: true,
      data: { ...reporte, parametros, datos },
    } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/reportes/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reporte = await prisma.reporte.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!reporte) return res.status(404).json({ success: false, error: 'Reporte no encontrado' })
    res.json({
      success: true,
      data: { ...reporte, parametros: JSON.parse(reporte.parametros), datos: JSON.parse(reporte.datos) },
    } as ApiResponse)
  } catch (error) { next(error) }
})

app.delete('/api/reportes/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.reporte.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, data: null } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/reportes/:id/download', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reporte = await prisma.reporte.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!reporte) return res.status(404).json({ success: false, error: 'Reporte no encontrado' })

    const datos = JSON.parse(reporte.datos)
    const csv = toCSV(datos)
    const filename = reporte.nombre.replace(/[^a-z0-9áéíóúñ\s]/gi, '_').replace(/\s+/g, '_')

    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', `attachment; filename="${filename}.csv"`)
    res.send(csv)
  } catch (error) { next(error) }
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Analytics Service corriendo en puerto ${PORT}`)
})

export default app
