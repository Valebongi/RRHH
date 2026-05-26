import { useAuthStore } from '@/store/auth.store'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { accessToken, setAccessToken, logout } = useAuthStore.getState()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  }

  let res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  })

  // Token refresh on 401
  if (res.status === 401 && accessToken) {
    try {
      const refreshRes = await fetch(`${API_URL}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      })

      if (refreshRes.ok) {
        const body = await refreshRes.json()
        const access_token = body?.data?.access_token ?? body?.access_token
        setAccessToken(access_token)
        headers['Authorization'] = `Bearer ${access_token}`
        res = await fetch(`${API_URL}${path}`, {
          ...options,
          headers,
          credentials: 'include',
        })
      } else {
        logout()
        window.location.href = '/auth/login'
      }
    } catch (err) {
      logout()
      window.location.href = '/auth/login'
    }
  }

  if (!res.ok) {
    let message = res.statusText
    try {
      const body = await res.json()
      message = body.message || body.error || message
    } catch {}
    throw new Error(message)
  }

  const text = await res.text()
  return text ? (JSON.parse(text) as T) : ({} as T)
}
