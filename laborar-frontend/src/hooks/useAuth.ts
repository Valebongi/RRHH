import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import { authService } from '@/services/auth.service'
import type { LoginPayload, RegisterPayload } from '@/types'

export function useAuth() {
  const { user, accessToken, isAuthenticated, setUser, setAccessToken, logout: clearAuth } = useAuthStore()
  const navigate = useNavigate()

  const login = useCallback(
    async (data: LoginPayload) => {
      try {
        const result = await authService.login(data)
        setAccessToken(result.access_token)
        setUser({
          ...result.user,
          area: data.area, // Guardar el área seleccionada
        })
        navigate('/app')
      } catch (error) {
        throw error
      }
    },
    [setUser, setAccessToken, navigate]
  )

  const register = useCallback(
    async (data: RegisterPayload) => {
      try {
        const result = await authService.register(data)
        setAccessToken(result.access_token)
        setUser(result.user)
        navigate('/app')
      } catch (error) {
        throw error
      }
    },
    [setUser, setAccessToken, navigate]
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {}
    clearAuth()
    navigate('/')
  }, [clearAuth, navigate])

  return { user, accessToken, isAuthenticated, login, register, logout }
}

