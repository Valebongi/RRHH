import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'

export default function ProtectedRoute() {
  const { isAuthenticated, accessToken, _hasHydrated } = useAuthStore()

  // Wait for Zustand persist to rehydrate from localStorage before rendering
  if (!_hasHydrated) return null

  if (!isAuthenticated && !accessToken) {
    return <Navigate to="/auth/login" replace />
  }

  return <Outlet />
}
