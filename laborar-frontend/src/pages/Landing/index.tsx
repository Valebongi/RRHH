import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Users, TrendingUp, Settings, CheckCircle2, ArrowRight } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import s from './Landing.module.css'

export default function Landing() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedArea, setSelectedArea] = useState('rrhh')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/app')
    }
  }, [isAuthenticated, navigate])

  const areas = [
    { id: 'rrhh', name: 'Recursos Humanos', Icon: Users, desc: 'Gestión de empleados y personal' },
    { id: 'ventas', name: 'Ventas', Icon: TrendingUp, desc: 'Gestión de ventas y clientes' },
    { id: 'finanzas', name: 'Finanzas', Icon: Settings, desc: 'Control financiero' },
    { id: 'operaciones', name: 'Operaciones', Icon: Settings, desc: 'Gestión operativa' },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login({ email, password, area: selectedArea })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={s.container}>
      <div className={s.content}>
        {/* Left Side - Branding */}
        <div className={s.branding}>
          <div>
            <h1 className={s.title}>LaborAr</h1>
            <p className={s.subtitle}>Gestión Integral de Recursos Humanos</p>
          </div>

          <div className={s.features}>
            <div className={s.featureItem}>
              <CheckCircle2 size={20} />
              <span>Control de asistencia en tiempo real</span>
            </div>
            <div className={s.featureItem}>
              <CheckCircle2 size={20} />
              <span>Gestión de permisos y vacaciones</span>
            </div>
            <div className={s.featureItem}>
              <CheckCircle2 size={20} />
              <span>Analytics y reportes automáticos</span>
            </div>
            <div className={s.featureItem}>
              <CheckCircle2 size={20} />
              <span>Organización por áreas y equipos</span>
            </div>
          </div>

          <p className={s.tagline}>
            La solución completa para administrar tu equipo con eficiencia y transparencia
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className={s.loginSection}>
          <div className={s.card}>
            <div className={s.cardHeader}>
              <h2 className={s.cardTitle}>Bienvenido</h2>
              <p className={s.cardSubtitle}>Selecciona tu área y accede</p>
            </div>

            <form onSubmit={handleLogin} className={s.form}>
              {error && <div className={s.errorBox}>{error}</div>}

              {/* Area Selection */}
              <div className={s.areaSelection}>
                <label className={s.label}>Selecciona tu Área</label>
                <div className={s.areaGrid}>
                  {areas.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedArea(area.id)}
                      className={`${s.areaBtn} ${selectedArea === area.id ? s.active : ''}`}
                    >
                      <area.Icon size={24} />
                      <span className={s.areaName}>{area.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className={s.formGroup}>
                <label htmlFor="email" className={s.label}>Email</label>
                <div className={s.inputWrapper}>
                  <Mail size={18} />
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

              {/* Password */}
              <div className={s.formGroup}>
                <label htmlFor="password" className={s.label}>Contraseña</label>
                <div className={s.inputWrapper}>
                  <Lock size={18} />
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={s.submitBtn}
              >
                {loading ? 'Iniciando sesión...' : 'Ingresar'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className={s.demoBox}>
              <p className={s.demoTitle}>Demo (Desarrollo)</p>
              <p className={s.demoText}>
                Email: <code>admin@laborar.com</code><br />
                Pass: <code>admin123</code>
              </p>
            </div>

            {/* Footer */}
            <div className={s.footer}>
              <p className={s.footerText}>
                © 2026 LaborAr | Gestión de RRHH
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

