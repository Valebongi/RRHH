import './loadEnv'
import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { AppError, errorHandler } from '@laborar/shared'
import authRoutes from './routes/auth.routes'

const app: Express = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(','),
  credentials: true,
}))
app.use(express.json())
app.use(cookieParser())

// Routes
app.use('/auth', authRoutes)

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'auth-service' })
})

// 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

// Error handler
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`✅ Auth Service corriendo en puerto ${PORT}`)
})

export default app
