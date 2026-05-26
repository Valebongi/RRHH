import express, { Request, Response, NextFunction } from 'express'
import http from 'http'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { Server as SocketIOServer } from 'socket.io'
import { errorHandler, ValidationError, ApiResponse, authMiddleware } from '@laborar/shared'
import { PrismaClient } from '../prisma/generated'

dotenv.config({ override: true })

const app = express()
const server = http.createServer(app)
const PORT = process.env.PORT || 3005
const JWT_SECRET = process.env.JWT_SECRET!
const prisma = new PrismaClient()
const requireAuth = authMiddleware(JWT_SECRET)

// Socket.io setup
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(','),
    credentials: true,
  },
})

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(','), credentials: true }))
app.use(express.json())

// Almacenar conexiones activas
const activeConnections = new Map<number, string>() // user_id -> socket_id

// ============ WebSocket Events ============

io.on('connection', (socket) => {
  console.log(`📱 Cliente conectado: ${socket.id}`)

  // Evento: usuario se conecta
  socket.on('user:connect', (userId: number) => {
    activeConnections.set(userId, socket.id)
    console.log(`👤 Usuario ${userId} conectado (socket: ${socket.id})`)
    socket.emit('connection:success', { message: 'Conectado a notificaciones' })
  })

  // Evento: usuario desconecta
  socket.on('disconnect', () => {
    console.log(`📴 Cliente desconectado: ${socket.id}`)
    // Encontrar y remover el usuario
    for (const [userId, socketId] of activeConnections.entries()) {
      if (socketId === socket.id) {
        activeConnections.delete(userId)
        break
      }
    }
  })
})

// ============ API REST ============

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'notifications-service', activeConnections: activeConnections.size })
})

// GET notificaciones del usuario — user_id from JWT
app.get('/api/notificaciones', requireAuth, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { read, page = '1', limit = '20' } = req.query
    const userId = (req as any).user.userId

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)

    const [notifications, total] = await Promise.all([
      prisma.notificacion.findMany({
        where: {
          user_id: userId,
          ...(read !== undefined && { read: read === 'true' }),
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit as string),
      }),
      prisma.notificacion.count({
        where: {
          user_id: userId,
          ...(read !== undefined && { read: read === 'true' }),
        },
      }),
    ])

    res.json({
      success: true,
      data: notifications,
      total,
      unread: await prisma.notificacion.count({
        where: { user_id: userId, read: false },
      }),
    } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// POST crear notificación
app.post('/api/notificaciones', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user_id, type, title, message, data } = req.body

    if (!user_id || !type || !title || !message) {
      throw new ValidationError('Campos requeridos: user_id, type, title, message')
    }

    const notification = await prisma.notificacion.create({
      data: {
        user_id: parseInt(user_id),
        type,
        title,
        message,
        data: data || null,
      },
    })

    // Enviar por WebSocket si el usuario está conectado
    const socketId = activeConnections.get(parseInt(user_id))
    if (socketId) {
      io.to(socketId).emit('notification:new', notification)
    }

    res.json({ success: true, data: notification } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// PATCH marcar como leída
app.patch('/api/notificaciones/:id/read', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notification = await prisma.notificacion.update({
      where: { id: parseInt(req.params.id) },
      data: { read: true, read_at: new Date() },
    })

    res.json({ success: true, data: notification } as ApiResponse)
  } catch (error) {
    next(error)
  }
})

// PATCH marcar todas como leídas
app.patch('/api/notificaciones/read-all', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { user_id } = req.body

    if (!user_id) {
      throw new ValidationError('user_id es requerido')
    }

    await prisma.notificacion.updateMany({
      where: {
        user_id: parseInt(user_id),
        read: false,
      },
      data: {
        read: true,
        read_at: new Date(),
      },
    })

    res.json({ success: true, message: 'Todas las notificaciones marcadas como leídas' })
  } catch (error) {
    next(error)
  }
})

// DELETE notificación
app.delete('/api/notificaciones/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.notificacion.delete({
      where: { id: parseInt(req.params.id) },
    })

    res.json({ success: true, message: 'Notificación eliminada' })
  } catch (error) {
    next(error)
  }
})

// ============ Broadcast Function ============

// Función para enviar notificación a todos los usuarios
export function broadcastNotification(users: number[], title: string, message: string, type: string = 'info') {
  users.forEach((userId) => {
    const socketId = activeConnections.get(userId)
    if (socketId) {
      io.to(socketId).emit('notification:broadcast', { title, message, type })
    }
  })
}

app.use(errorHandler)

server.listen(PORT, () => {
  console.log(`✅ Notifications Service corriendo en puerto ${PORT}`)
  console.log(`🔌 WebSocket habilitado`)
})

export { io, app, server }
