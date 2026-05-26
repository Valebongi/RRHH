import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { authMiddleware, errorHandler, ValidationError, NotFoundError, ForbiddenError, ApiResponse } from '@laborar/shared'
import { PrismaClient } from '../prisma/generated'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3004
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

async function notificarUsuarios(user_ids: number[], type: string, title: string, message: string) {
  for (const user_id of user_ids) {
    try {
      await fetch(`${NOTIFICATIONS_URL}/api/notificaciones`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id, type, title, message }),
      })
    } catch {
      // No bloquear flujo principal
    }
  }
}

function calcularProgreso(keyresults: any[]): number {
  if (!keyresults.length) return 0
  const progreso = keyresults.map((kr) => {
    const rango = kr.valor_target - kr.valor_base
    if (rango === 0) return kr.valor_actual >= kr.valor_target ? 100 : 0
    return Math.min(100, Math.max(0, ((kr.valor_actual - kr.valor_base) / rango) * 100))
  })
  return Math.round(progreso.reduce((a, b) => a + b, 0) / progreso.length)
}

function semaforo(progreso: number): string {
  if (progreso >= 70) return 'verde'
  if (progreso >= 40) return 'amarillo'
  return 'rojo'
}

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(','), credentials: true }))
app.use(express.json())

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'tasks-service' })
})

// ============ OKRs — OBJETIVOS ============

app.get('/api/okr/objetivos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { area, periodo } = req.query

    const objetivos = await prisma.oKRObjetivo.findMany({
      where: {
        ...(area && { area: area as string }),
        ...(periodo && { periodo: periodo as string }),
      },
      include: {
        keyresults: {
          include: {
            checkins: { orderBy: { created_at: 'desc' }, take: 1 },
          },
        },
      },
      orderBy: { created_at: 'desc' },
    })

    const data = objetivos.map((obj) => ({
      ...obj,
      progreso: calcularProgreso(obj.keyresults),
      semaforo: semaforo(calcularProgreso(obj.keyresults)),
    }))

    res.json({ success: true, data } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.get('/api/okr/objetivos/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const obj = await prisma.oKRObjetivo.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        keyresults: {
          include: { checkins: { orderBy: { created_at: 'desc' } } },
        },
      },
    })

    if (!obj) throw new NotFoundError('Objetivo')

    res.json({
      success: true,
      data: {
        ...obj,
        progreso: calcularProgreso(obj.keyresults),
        semaforo: semaforo(calcularProgreso(obj.keyresults)),
      },
    } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/okr/objetivos', ...requireRole('supervisor', 'rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { titulo, descripcion, periodo, area, responsable_id } = req.body

    if (!titulo || !periodo || !area) {
      throw new ValidationError('Campos requeridos: titulo, periodo, area')
    }

    const objetivo = await prisma.oKRObjetivo.create({
      data: {
        titulo,
        descripcion,
        periodo,
        area,
        responsable_id: responsable_id ? parseInt(responsable_id) : req.user!.userId,
      },
    })

    res.status(201).json({ success: true, data: objetivo } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/okr/objetivos/:id', ...requireRole('supervisor', 'rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { titulo, descripcion, periodo, area, estado } = req.body

    const objetivo = await prisma.oKRObjetivo.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(titulo && { titulo }),
        ...(descripcion !== undefined && { descripcion }),
        ...(periodo && { periodo }),
        ...(area && { area }),
        ...(estado && { estado }),
      },
    })

    res.json({ success: true, data: objetivo } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.delete('/api/okr/objetivos/:id', ...requireRole('admin', 'rrhh'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.oKRObjetivo.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, message: 'Objetivo eliminado' })
  } catch (error) {
    next(error)
  }
})

// ============ OKRs — KEY RESULTS ============

app.post('/api/okr/objetivos/:id/keyresults', ...requireRole('supervisor', 'rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const objetivo_id = parseInt(req.params.id)
    const objetivo = await prisma.oKRObjetivo.findUnique({ where: { id: objetivo_id } })
    if (!objetivo) throw new NotFoundError('Objetivo')

    const { descripcion, valor_base, valor_target, tipo } = req.body
    if (!descripcion || valor_target === undefined) {
      throw new ValidationError('Campos requeridos: descripcion, valor_target')
    }

    const kr = await prisma.oKRKeyResult.create({
      data: {
        objetivo_id,
        descripcion,
        valor_base: valor_base !== undefined ? parseFloat(valor_base) : 0,
        valor_target: parseFloat(valor_target),
        tipo: tipo || 'numero',
      },
    })

    res.status(201).json({ success: true, data: kr } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/okr/keyresults/:id', ...requireRole('supervisor', 'rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { descripcion, valor_base, valor_target, valor_actual, tipo } = req.body

    const kr = await prisma.oKRKeyResult.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(descripcion && { descripcion }),
        ...(valor_base !== undefined && { valor_base: parseFloat(valor_base) }),
        ...(valor_target !== undefined && { valor_target: parseFloat(valor_target) }),
        ...(valor_actual !== undefined && { valor_actual: parseFloat(valor_actual) }),
        ...(tipo && { tipo }),
      },
    })

    res.json({ success: true, data: kr } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// ============ OKRs — CHECK-INS ============

app.post('/api/okr/keyresults/:id/checkins', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const keyresult_id = parseInt(req.params.id)
    const kr = await prisma.oKRKeyResult.findUnique({ where: { id: keyresult_id } })
    if (!kr) throw new NotFoundError('Key Result')

    const { valor, comentario } = req.body
    if (valor === undefined) throw new ValidationError('valor es requerido')

    const checkin = await prisma.oKRCheckin.create({
      data: {
        keyresult_id,
        valor: parseFloat(valor),
        comentario,
        usuario_id: req.user!.userId,
      },
    })

    // Actualizar valor_actual del key result con el checkin más reciente
    await prisma.oKRKeyResult.update({
      where: { id: keyresult_id },
      data: { valor_actual: parseFloat(valor) },
    })

    res.status(201).json({ success: true, data: checkin } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// ============ OKRs — DASHBOARD ============

app.get('/api/okr/dashboard', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { periodo } = req.query

    const objetivos = await prisma.oKRObjetivo.findMany({
      where: {
        estado: 'activo',
        ...(periodo && { periodo: periodo as string }),
      },
      include: { keyresults: true },
    })

    // Agrupar por área
    const porArea: Record<string, any> = {}
    for (const obj of objetivos) {
      if (!porArea[obj.area]) {
        porArea[obj.area] = { area: obj.area, objetivos: [], progresoPromedio: 0, semaforo: 'rojo' }
      }
      const progreso = calcularProgreso(obj.keyresults)
      porArea[obj.area].objetivos.push({ ...obj, progreso, semaforo: semaforo(progreso) })
    }

    // Calcular promedio por área
    for (const area of Object.values(porArea)) {
      const progresos = area.objetivos.map((o: any) => o.progreso)
      area.progresoPromedio = progresos.length ? Math.round(progresos.reduce((a: number, b: number) => a + b, 0) / progresos.length) : 0
      area.semaforo = semaforo(area.progresoPromedio)
    }

    res.json({ success: true, data: Object.values(porArea) } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// ============ CURSOS ============

app.get('/api/cursos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { estado, area } = req.query

    // Asesores solo ven cursos activos
    const estadoFiltro = req.user!.role === 'empleado'
      ? 'activo'
      : (estado as string | undefined)

    const cursos = await prisma.curso.findMany({
      where: {
        ...(estadoFiltro && { estado: estadoFiltro }),
        ...(area && { area: area as string }),
      },
      orderBy: { created_at: 'desc' },
    })

    res.json({ success: true, data: cursos } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.get('/api/cursos/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const curso = await prisma.curso.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!curso) throw new NotFoundError('Curso')
    res.json({ success: true, data: curso } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.post('/api/cursos', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, area, descripcion, estado, fecha_lanzamiento, brochure_url } = req.body
    if (!nombre || !area) throw new ValidationError('Campos requeridos: nombre, area')

    const curso = await prisma.curso.create({
      data: {
        nombre,
        area,
        descripcion,
        estado: estado || 'activo',
        fecha_lanzamiento: fecha_lanzamiento ? new Date(fecha_lanzamiento) : null,
        brochure_url,
      },
    })

    res.status(201).json({ success: true, data: curso } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.patch('/api/cursos/:id', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cursoActual = await prisma.curso.findUnique({ where: { id: parseInt(req.params.id) } })
    if (!cursoActual) throw new NotFoundError('Curso')

    const { nombre, area, descripcion, estado, fecha_lanzamiento, brochure_url } = req.body
    const estadoCambio = estado && estado !== cursoActual.estado

    const curso = await prisma.curso.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(nombre && { nombre }),
        ...(area && { area }),
        ...(descripcion !== undefined && { descripcion }),
        ...(estado && { estado }),
        ...(fecha_lanzamiento !== undefined && { fecha_lanzamiento: fecha_lanzamiento ? new Date(fecha_lanzamiento) : null }),
        ...(brochure_url !== undefined && { brochure_url }),
      },
    })

    // Notificar a supervisores (user_id 1-20 es un placeholder — en prod se consultaría users-service)
    if (estadoCambio) {
      // Llamar a notifications-service para broadcast — aquí enviamos a un usuario genérico
      // En producción, se consultaría users-service para obtener todos los supervisores
      await notificarUsuarios(
        [req.user!.userId],
        'info',
        `Curso actualizado: ${curso.nombre}`,
        `El curso "${curso.nombre}" cambió su estado de "${cursoActual.estado}" a "${estado}".`,
      )
    }

    res.json({ success: true, data: curso } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

app.delete('/api/cursos/:id', ...requireRole('admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.curso.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, message: 'Curso eliminado' })
  } catch (error) {
    next(error)
  }
})

// ============ FLUJOS — PLANTILLAS ============

app.get('/api/flujos', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const flujos = await prisma.flujo.findMany({
      include: {
        pasos: { orderBy: { orden: 'asc' } },
        _count: { select: { instancias: true } },
      },
      orderBy: { created_at: 'desc' },
    })
    res.json({ success: true, data: flujos } as ApiResponse)
  } catch (error) { next(error) }
})

// IMPORTANTE: rutas con segmentos literales antes de /:id para evitar conflictos
app.get('/api/flujos/instancias', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { estado } = req.query
    const instancias = await prisma.flujoInstancia.findMany({
      where: { ...(estado && { estado: estado as string }) },
      include: {
        flujo: { select: { nombre: true, tipo: true } },
        pasos: { orderBy: { orden: 'asc' } },
      },
      orderBy: { created_at: 'desc' },
    })
    res.json({ success: true, data: instancias } as ApiResponse)
  } catch (error) { next(error) }
})

app.patch('/api/flujos/instancias/pasos/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { estado, notas } = req.body
    if (!['completado', 'omitido', 'pendiente'].includes(estado)) {
      throw new ValidationError('estado debe ser: completado, omitido o pendiente')
    }
    const paso = await prisma.flujoInstanciaPaso.update({
      where: { id: parseInt(req.params.id) },
      data: {
        estado,
        notas: notas ?? null,
        completado_por: estado !== 'pendiente' ? req.user!.userId : null,
        completado_at: estado !== 'pendiente' ? new Date() : null,
      },
    })
    // Auto-completar instancia si todos los pasos terminaron
    const instancia = await prisma.flujoInstancia.findUnique({
      where: { id: paso.instancia_id },
      include: { pasos: true },
    })
    if (instancia && instancia.estado === 'activo') {
      const todosTerminados = instancia.pasos.every(
        (p) => p.estado === 'completado' || p.estado === 'omitido',
      )
      if (todosTerminados) {
        await prisma.flujoInstancia.update({
          where: { id: instancia.id },
          data: { estado: 'completado' },
        })
      }
    }
    res.json({ success: true, data: paso } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/flujos/instancias/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const instancia = await prisma.flujoInstancia.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        flujo: { select: { nombre: true, tipo: true } },
        pasos: { orderBy: { orden: 'asc' } },
      },
    })
    if (!instancia) throw new NotFoundError('Instancia')
    res.json({ success: true, data: instancia } as ApiResponse)
  } catch (error) { next(error) }
})

app.patch('/api/flujos/instancias/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { estado } = req.body
    if (!['activo', 'completado', 'cancelado'].includes(estado)) {
      throw new ValidationError('estado debe ser: activo, completado o cancelado')
    }
    const instancia = await prisma.flujoInstancia.update({
      where: { id: parseInt(req.params.id) },
      data: { estado },
      include: { pasos: { orderBy: { orden: 'asc' } } },
    })
    res.json({ success: true, data: instancia } as ApiResponse)
  } catch (error) { next(error) }
})

app.get('/api/flujos/:id', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const flujo = await prisma.flujo.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        pasos: { orderBy: { orden: 'asc' } },
        _count: { select: { instancias: true } },
      },
    })
    if (!flujo) throw new NotFoundError('Flujo')
    res.json({ success: true, data: flujo } as ApiResponse)
  } catch (error) { next(error) }
})

app.post('/api/flujos', ...requireRole('rrhh', 'admin', 'supervisor'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, descripcion, tipo, pasos = [] } = req.body
    if (!nombre) throw new ValidationError('nombre es requerido')

    const flujo = await prisma.flujo.create({
      data: {
        nombre,
        descripcion,
        tipo: tipo || 'personalizado',
        pasos: {
          create: pasos.map((p: any, i: number) => ({
            orden: i + 1,
            nombre: p.nombre,
            descripcion: p.descripcion ?? null,
            responsable_rol: p.responsable_rol || 'rrhh',
          })),
        },
      },
      include: { pasos: { orderBy: { orden: 'asc' } } },
    })
    res.status(201).json({ success: true, data: flujo } as ApiResponse)
  } catch (error) { next(error) }
})

app.patch('/api/flujos/:id', ...requireRole('rrhh', 'admin', 'supervisor'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { nombre, descripcion, tipo, activo } = req.body
    const flujo = await prisma.flujo.update({
      where: { id: parseInt(req.params.id) },
      data: {
        ...(nombre && { nombre }),
        ...(descripcion !== undefined && { descripcion }),
        ...(tipo && { tipo }),
        ...(activo !== undefined && { activo }),
      },
      include: { pasos: { orderBy: { orden: 'asc' } } },
    })
    res.json({ success: true, data: flujo } as ApiResponse)
  } catch (error) { next(error) }
})

app.delete('/api/flujos/:id', ...requireRole('rrhh', 'admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.flujo.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true, data: null } as ApiResponse)
  } catch (error) { next(error) }
})

// Reemplazar todos los pasos de un flujo
app.put('/api/flujos/:id/pasos', ...requireRole('rrhh', 'admin', 'supervisor'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const flujoId = parseInt(req.params.id)
    const { pasos = [] } = req.body
    const flujo = await prisma.flujo.findUnique({ where: { id: flujoId } })
    if (!flujo) throw new NotFoundError('Flujo')

    await prisma.flujoPaso.deleteMany({ where: { flujo_id: flujoId } })
    const nuevos = await prisma.$transaction(
      pasos.map((p: any, i: number) =>
        prisma.flujoPaso.create({
          data: {
            flujo_id: flujoId,
            orden: i + 1,
            nombre: p.nombre,
            descripcion: p.descripcion ?? null,
            responsable_rol: p.responsable_rol || 'rrhh',
          },
        }),
      ),
    )
    res.json({ success: true, data: nuevos } as ApiResponse)
  } catch (error) { next(error) }
})

// Iniciar una instancia de flujo (snapshot de pasos actuales)
app.post('/api/flujos/:id/instancias', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const flujoId = parseInt(req.params.id)
    const { nombre, empleado_id } = req.body
    if (!nombre) throw new ValidationError('nombre es requerido')

    const flujo = await prisma.flujo.findUnique({
      where: { id: flujoId },
      include: { pasos: { orderBy: { orden: 'asc' } } },
    })
    if (!flujo) throw new NotFoundError('Flujo')
    if (!flujo.activo) throw new ValidationError('El flujo no está activo')

    const instancia = await prisma.flujoInstancia.create({
      data: {
        flujo_id: flujoId,
        nombre,
        empleado_id: empleado_id ? parseInt(empleado_id) : null,
        creado_por: req.user!.userId,
        pasos: {
          create: flujo.pasos.map((p) => ({
            orden: p.orden,
            nombre: p.nombre,
            descripcion: p.descripcion,
          })),
        },
      },
      include: {
        flujo: { select: { nombre: true, tipo: true } },
        pasos: { orderBy: { orden: 'asc' } },
      },
    })
    res.status(201).json({ success: true, data: instancia } as ApiResponse)
  } catch (error) { next(error) }
})

app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Tasks Service corriendo en puerto ${PORT}`)
  console.log(`   OKRs: /api/okr/objetivos, /api/okr/dashboard`)
  console.log(`   Cursos: /api/cursos`)
  console.log(`   Flujos: /api/flujos, /api/flujos/instancias`)
})

export default app
