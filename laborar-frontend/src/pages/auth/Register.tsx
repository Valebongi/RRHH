import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/ui/Button'
import s from './Register.module.css'
import { User, Mail, Lock } from 'lucide-react'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await register({ name, email, password })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={s.container}>
      <div className={s.card}>
        <div className={s.header}>
          <h1 className={s.logo}>Labor<span>Ar</span></h1>
          <p className={s.subtitle}>Crear una cuenta</p>
        </div>

        <form onSubmit={handleSubmit} className={s.form}>
          {error && <div className={s.error}>{error}</div>}

          <div className={s.formGroup}>
            <label htmlFor="name" className={s.label}>Nombre completo</label>
            <div className={s.inputWrapper}>
              <User size={16} />
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                required
                className={s.input}
              />
            </div>
          </div>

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
            {loading ? 'Registrando...' : 'Crear cuenta'}
          </Button>
        </form>

        <div className={s.footer}>
          <p>
            ¿Ya tienes cuenta? <Link to="/auth/login">Inicia sesión aquí</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
