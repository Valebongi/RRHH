import express, { Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { createProxyMiddleware } from 'http-proxy-middleware'
import rateLimit from 'express-rate-limit'

dotenv.config({ override: true })

const app = express()
const PORT = process.env.PORT || 3000

// Debug: log ALL requests
app.use((req, res, next) => {
  console.log(`[GW] ${req.method} ${req.originalUrl}`)
  next()
})

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true,
}))
// No express.json() — gateway is a pure proxy, parsing body breaks the stream

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
})
app.use(limiter)

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'api-gateway',
    uptime: process.uptime(),
  })
})

// Service discovery
app.get('/services', (req: Request, res: Response) => {
  res.json({
    auth: 'http://localhost:3001',
    users: 'http://localhost:3002',
    attendance: 'http://localhost:3003',
    tasks: 'http://localhost:3004',
    notifications: 'http://localhost:3005',
    ai: 'http://localhost:3006',
    analytics: 'http://localhost:3007',
  })
})

// Proxy routes — use createProxyMiddleware(context, options) form so HPM filters by
// originalUrl (full path) without Express stripping the prefix first
app.use(createProxyMiddleware('/auth', {
  target: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/users', {
  target: process.env.USERS_SERVICE_URL || 'http://localhost:3002',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/empleados', {
  target: process.env.USERS_SERVICE_URL || 'http://localhost:3002',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/areas', {
  target: process.env.USERS_SERVICE_URL || 'http://localhost:3002',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/asistencia', {
  target: process.env.ATTENDANCE_SERVICE_URL || 'http://localhost:3003',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/horarios', {
  target: process.env.ATTENDANCE_SERVICE_URL || 'http://localhost:3003',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/permisos', {
  target: process.env.ATTENDANCE_SERVICE_URL || 'http://localhost:3003',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/tareas', {
  target: process.env.TASKS_SERVICE_URL || 'http://localhost:3004',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/okr', {
  target: process.env.TASKS_SERVICE_URL || 'http://localhost:3004',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/cursos', {
  target: process.env.TASKS_SERVICE_URL || 'http://localhost:3004',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/flujos', {
  target: process.env.TASKS_SERVICE_URL || 'http://localhost:3004',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/notificaciones', {
  target: process.env.NOTIFICATIONS_SERVICE_URL || 'http://localhost:3005',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/chat', {
  target: process.env.AI_SERVICE_URL || 'http://localhost:3006',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/analytics', {
  target: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3007',
  changeOrigin: true,
}))

app.use(createProxyMiddleware('/api/reportes', {
  target: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3007',
  changeOrigin: true,
}))

// 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

app.listen(PORT, () => {
  console.log(`\n✅ API Gateway corriendo en puerto ${PORT}`)
  console.log(`📡 Rutas disponibles:`)
  console.log(`   /auth           → Auth Service (3001)`)
  console.log(`   /api/empleados  → Users Service (3002)`)
  console.log(`   /api/areas      → Users Service (3002)`)
  console.log(`   /api/asistencia → Attendance Service (3003)`)
  console.log(`   /api/horarios   → Attendance Service (3003)`)
  console.log(`   /api/permisos   → Attendance Service (3003)`)
  console.log(`   /api/tareas     → Tasks Service (3004)`)
  console.log(`   /api/okr        → Tasks Service (3004)`)
  console.log(`   /api/cursos     → Tasks Service (3004)`)
  console.log(`   /api/notificaciones → Notifications Service (3005)`)
  console.log(`   /api/chat       → AI Service (3006)`)
  console.log(`   /api/analytics  → Analytics Service (3007)`)
  console.log(`   /api/reportes   → Analytics Service (3007)\n`)
})

export default app
