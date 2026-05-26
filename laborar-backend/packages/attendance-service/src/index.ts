import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { authMiddleware, errorHandler, ValidationError, NotFoundError, ForbiddenError, ApiResponse } from '@laborar/shared'
import { PrismaClient } from '../prisma/generated'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3003
const JWT_SECRET = process.env.JWT_SECRET!
const NOTIFICATIONS_URL = process.env.NOTIFICATIONS_SERVICE_URL || 'http://localhost:3005'
const prisma = new PrismaClient()

const requireAuth = authMiddleware(JWT_SECRET)

const requireRole = (...roles: string[]) => [
  requireAuth,
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ForbiddenError('No tenés permiso para realizar esta acción'))
    }
    next()
  },
]

async function crearNotificacion(user_id: number, type: string, title: string, message: string) {
  try {
    await fetch(`${NOTIFICATIONS_URL}/api/notificaciones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id, type, title, message }),
    })
  } catch {
    // No bloquear el flujo principal si la notificación falla
  }
}

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(','), credentials: true }))
app.use(express.json())

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'attendance-service' })
})

// ============ ASISTENCIA ============

app.get('/api/asistencia', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { empleado_id, from, to, page = '1', limit = '30' } = req.query

    if (!empleado_id) throw new ValidationError('empleado_id es requerido')

    const targetId = parseInt(empleado_id as string)

    // Empleado solo ve su propia asistencia
    if (req.user!.role === 'empleado' && req.user!.userId !== targetId) {
      throw new ForbiddenError()
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
    const fromDate = from ? new Date(from as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    const toDate = to ? new Date(to as string) : new Date()

    const [records, total] = await Promise.all([
      prisma.asistencia.findMany({
        where: { empleado_id: targetId, date: { gte: fromDate, lte: toDate } },
        orderBy: { date: 'desc' },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.asistencia.count({
        where: { empleado_id: targetId, date: { gte: fromDate, lte: toDate } },
      }),
    ])

    res.json({
      success: true,
      data: records,
      total,
      page: parseInt(page as string),
      pageSize: parseInt(limit as string),
      hasMore: parseInt(page as string) * parseInt(limit as string) < total,
    } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/asistencia/entry', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { empleado_id } = req.body
    if (!empleado_id) throw new ValidationError('empleado_id es requerido')

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    let record = await prisma.asistencia.findUnique({
      where: { empleado_id_date: { empleado_id: parseInt(empleado_id), date: today } },
    })

    if (record?.entry_time) throw new ValidationError('Ya registraste entrada hoy')

    const now = new Date() // Timestamp del servidor

    if (record) {
      record = await prisma.asistencia.update({
        where: { id: record.id },
        data: { entry_time: now, status: 'presente' },
      })
    } else {
      record = await prisma.asistencia.create({
        data: { empleado_id: parseInt(empleado_id), date: today, entry_time: now, status: 'presente' },
      })
    }

    res.json({ success: true, data: record, message: 'Entrada registrada' } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/asistencia/exit', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { empleado_id } = req.body
    if (!empleado_id) throw new ValidationError('empleado_id es requerido')

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const record = await prisma.asistencia.findUnique({
      where: { empleado_id_date: { empleado_id: parseInt(empleado_id), date: today } },
    })

    if (!record) throw new NotFoundError('Registro de asistencia')
    if (!record.entry_time) throw new ValidationError('Debés registrar entrada primero')

    const updated = await prisma.asistencia.update({
      where: { id: record.id },
      data: { exit_time: new Date() }, // Timestamp del servidor
    })

    res.json({ success: true, data: updated, message: 'Salida registrada' } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// ============ HORARIOS ============

app.get('/api/horarios', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { area } = req.query
    const horarios = await prisma.horario.findMany({ where: area ? { area: area as string } : {} })
    res.json({ success: true, data: horarios } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/horarios', ...requireRole('rrhh', 'admin', 'supervisor'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { area, day_of_week, start_time, end_time, break_time } = req.body

    if (!area || day_of_week === undefined || !start_time || !end_time) {
      throw new ValidationError('Campos requeridos: area, day_of_week, start_time, end_time')
    }

    const horario = await prisma.horario.create({
      data: { area, day_of_week: parseInt(day_of_week), start_time, end_time, break_time: break_time ? parseInt(break_time) : null },
    })

    res.json({ success: true, data: horario } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.delete('/api/horarios/:id', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.horario.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, message: 'Horario eliminado' })
  } catch (error) {
    next(error)
  }
})

// ============ PERMISOS ============

app.get('/api/permisos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { empleado_id, status } = req.query

    // Empleado solo ve sus propios permisos
    const targetId = req.user!.role === 'empleado' ? req.user!.userId : empleado_id ? parseInt(empleado_id as string) : undefined

    const permisos = await prisma.permiso.findMany({
      where: {
        ...(targetId && { empleado_id: targetId }),
        ...(status && { status: status as string }),
      },
      orderBy: { created_at: 'desc' },
    })

    res.json({ success: true, data: permisos } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/permisos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { empleado_id, type, start_date, end_date, reason } = req.body

    if (!empleado_id || !type || !start_date || !end_date) {
      throw new ValidationError('Campos requeridos: empleado_id, type, start_date, end_date')
    }

    const permiso = await prisma.permiso.create({
      data: {
        empleado_id: parseInt(empleado_id),
        type,
        start_date: new Date(start_date),
        end_date: new Date(end_date),
        reason,
      },
    })

    // Notificar al empleado que su solicitud fue recibida
    await crearNotificacion(
      parseInt(empleado_id),
      'info',
      'Solicitud de permiso recibida',
      `Tu solicitud de ${type} fue recibida y está pendiente de aprobación.`,
    )

    res.json({ success: true, data: permiso } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/permisos/:id', ...requireRole('supervisor', 'rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body

    if (!status || !['aprobado', 'rechazado'].includes(status)) {
      throw new ValidationError('Status debe ser "aprobado" o "rechazado"')
    }

    const permiso = await prisma.permiso.update({
      where: { id: parseInt(req.params.id) },
      data: { status },
    })

    // Notificar al empleado del resultado
    await crearNotificacion(
      permiso.empleado_id,
      status === 'aprobado' ? 'success' : 'warning',
      `Permiso ${status}`,
      `Tu solicitud de ${permiso.type} fue ${status}.`,
    )

    res.json({ success: true, data: permiso } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Attendance Service corriendo en puerto ${PORT}`)
})

export default app
