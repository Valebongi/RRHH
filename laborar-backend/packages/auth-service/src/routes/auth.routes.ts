import { Router, Request, Response, NextFunction } from 'express'
import { authMiddleware } from '@laborar/shared'
import * as authController from '../controllers/auth.controller'

const router = Router()

// Sin autenticación
router.post('/register', (req: Request, res: Response, next: NextFunction) => {
  authController.register(req, res).catch(next)
})

router.post('/login', (req: Request, res: Response, next: NextFunction) => {
  authController.login(req, res).catch(next)
})

router.post('/refresh', (req: Request, res: Response, next: NextFunction) => {
  authController.refresh(req, res).catch(next)
})

router.post('/forgot-password', (req: Request, res: Response, next: NextFunction) => {
  authController.forgotPassword(req, res).catch(next)
})

router.post('/reset-password', (req: Request, res: Response, next: NextFunction) => {
  authController.resetPassword(req, res).catch(next)
})

// Con autenticación
router.post('/logout', authMiddleware(process.env.JWT_SECRET!), (req: Request, res: Response, next: NextFunction) => {
  authController.logout(req, res).catch(next)
})

router.get('/me', authMiddleware(process.env.JWT_SECRET!), (req: Request, res: Response, next: NextFunction) => {
  authController.getMe(req, res).catch(next)
})

router.patch('/users/:id/role', authMiddleware(process.env.JWT_SECRET!), (req: Request, res: Response, next: NextFunction) => {
  authController.updateUserRole(req, res).catch(next)
})

export default router
