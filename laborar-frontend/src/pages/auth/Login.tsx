import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/ui/Button'
import s from './Login.module.css'
import { Mail, Lock } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login({ email, password })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={s.container}>
      <div className={s.card}>
        <div className={s.header}>
          <h1 className={s.logo}>Labor<span>Ar</span></h1>
          <p className={s.subtitle}>Gestión de Recursos Humanos</p>
        </div>

        <form onSubmit={handleSubmit} className={s.form}>
          {error && <div className={s.error}>{error}</div>}

          <div className={s.formGroup}>
            <label htmlFor="email" className={s.label}>Email</label>
            <div className={s.inputWrapper}>
              <Mail size={16} />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
                className={s.input}
              />
            </div>
          </div>

          <div className={s.formGroup}>
            <label htmlFor="password" className={s.label}>Contraseña</label>
            <div className={s.inputWrapper}>
              <Lock size={16} />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className={s.input}
              />
            </div>
          </div>

          <Button variant="primary" size="lg" loading={loading} style={{ width: '100%' }}>
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </Button>
        </form>

        <div className={s.divider}>o</div>

        <button className={s.googleBtn}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
          </svg>
          Iniciar con Google
        </button>

        <div className={s.footer}>
          <p>
            ¿No tienes cuenta? <Link to="/auth/register">Regístrate aquí</Link>
          </p>
          <p>
            <Link to="/auth/forgot-password">¿Olvidaste tu contraseña?</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
