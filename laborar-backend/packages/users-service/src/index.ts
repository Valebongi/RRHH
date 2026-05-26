import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { authMiddleware, errorHandler, ValidationError, NotFoundError, ForbiddenError, ApiResponse } from '@laborar/shared'
import { PrismaClient } from '../prisma/generated'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3002
const JWT_SECRET = process.env.JWT_SECRET!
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

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(','), credentials: true }))
app.use(express.json())

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'users-service' })
})

// ============ EMPLEADOS ============

app.get('/api/empleados', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 10
    const skip = (page - 1) * limit

    // Empleado solo ve su propio registro
    const where = req.user!.role === 'empleado' ? { user_id: req.user!.userId } : {}

    const [empleados, total] = await Promise.all([
      prisma.empleado.findMany({ where, skip, take: limit, orderBy: { created_at: 'desc' } }),
      prisma.empleado.count({ where }),
    ])

    res.json({ success: true, data: empleados, total, page, pageSize: limit, hasMore: page * limit < total } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.get('/api/empleados/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const empleado = await prisma.empleado.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!empleado) throw new NotFoundError('Empleado')

    if (req.user!.role === 'empleado' && empleado.user_id !== req.user!.userId) {
      throw new ForbiddenError()
    }

    res.json({ success: true, data: empleado } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/empleados', ...requireRole('rrhh', 'admin', 'supervisor'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, phone, role, area, department, position, hire_date, salary, user_id } = req.body

    if (!name || !email || !role) {
      throw new ValidationError('Nombre, email y role son requeridos')
    }

    const targetUserId = user_id ? parseInt(user_id) : req.user!.userId

    const empleado = await prisma.empleado.create({
      data: {
        user_id: targetUserId,
        name,
        email,
        phone,
        role,
        area,
        department,
        position,
        hire_date: hire_date ? new Date(hire_date) : null,
        salary: salary ? parseFloat(salary) : null,
      },
    })

    res.status(201).json({ success: true, data: empleado } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/empleados/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const existing = await prisma.empleado.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!existing) throw new NotFoundError('Empleado')

    if (req.user!.role === 'empleado' && existing.user_id !== req.user!.userId) {
      throw new ForbiddenError()
    }

    const isPrivileged = ['rrhh', 'admin', 'supervisor'].includes(req.user!.role)
    const { name, email, phone, role, area, department, position, salary, status } = req.body

    const empleado = await prisma.empleado.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(phone !== undefined && { phone }),
        ...(role && isPrivileged && { role }),
        ...(area !== undefined && { area }),
        ...(department !== undefined && isPrivileged && { department }),
        ...(position !== undefined && isPrivileged && { position }),
        ...(salary && isPrivileged && { salary: parseFloat(salary) }),
        ...(status && isPrivileged && { status }),
      },
    })

    res.json({ success: true, data: empleado } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.delete('/api/empleados/:id', ...requireRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.empleado.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, message: 'Empleado eliminado' })
  } catch (error) {
    next(error)
  }
})

// ============ ÁREAS ============

app.get('/api/areas', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const areas = await prisma.area.findMany()
    res.json({ success: true, data: areas } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/areas', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, manager } = req.body
    if (!name) throw new ValidationError('Nombre del área es requerido')

    const area = await prisma.area.create({ data: { name, description, manager } })
    res.json({ success: true, data: area } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/areas/:id', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, manager } = req.body
    const area = await prisma.area.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(manager !== undefined && { manager }),
      },
    })
    res.json({ success: true, data: area } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.delete('/api/areas/:id', ...requireRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.area.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, message: 'Área eliminada' })
  } catch (error) {
    next(error)
  }
})

// ============ ORGANIGRAMA ============

app.get('/api/organigrama', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const organigrama = await prisma.organigrama.findMany()
    res.json({ success: true, data: organigrama } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Users Service corriendo en puerto ${PORT}`)
})

export default app
