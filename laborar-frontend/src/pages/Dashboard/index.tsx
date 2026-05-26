import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, CheckCircle, AlertTriangle, ClipboardList, Clock, Target, BookOpen, BarChart2, Bell } from 'lucide-react'
import Topbar from '@/components/layout/Topbar'
import { analyticsService } from '@/services/analytics.service'
import s from './Dashboard.module.css'

const avatarColors = ['#6366f1', '#0ea5e9', '#8b5cf6', '#10b981']

export default function Dashboard() {
  const navigate = useNavigate()
  const [resumen, setResumen] = useState<{
    total_empleados: number
    presentes_hoy: number
    ausencias_hoy: number
    permisos_pendientes: number
    porcentaje_asistencia: number
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    analyticsService.getResumen()
      .then((res) => setResumen(res.data))
      .catch(() => {/* silencioso — dashboard sin datos es válido */})
      .finally(() => setLoading(false))
  }, [])

  const today = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const kpis = [
    {
      label: 'Total Empleados Activos',
      value: loading ? '...' : String(resumen?.total_empleados ?? 0),
      delta: 'Empleados registrados en el sistema',
      icon: <Users size={20} />,
    },
    {
      label: 'Presentes Hoy',
      value: loading ? '...' : String(resumen?.presentes_hoy ?? 0),
      delta: `${resumen?.porcentaje_asistencia ?? 0}% de asistencia`,
      icon: <CheckCircle size={20} />,
    },
    {
      label: 'Ausencias Hoy',
      value: loading ? '...' : String(resumen?.ausencias_hoy ?? 0),
      delta: resumen?.ausencias_hoy ? 'Requieren seguimiento' : 'Sin ausencias registradas',
      icon: <AlertTriangle size={20} />,
    },
    {
      label: 'Permisos Pendientes',
      value: loading ? '...' : String(resumen?.permisos_pendientes ?? 0),
      delta: resumen?.permisos_pendientes ? 'Esperando aprobación' : 'Sin permisos pendientes',
      icon: <ClipboardList size={20} />,
    },
  ]

  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle={today}
        action={{ label: '+ Nuevo empleado', onClick: () => navigate('/app/empleados') }}
      />
      <div className={s.content}>
        <div className={s.kpiRow}>
          {kpis.map((kpi, i) => (
            <div key={i} className={`card ${s.kpi}`}>
              <div className={s.kpiTop}>
                <span className={s.kpiLabel}>{kpi.label}</span>
                <span className={s.kpiIcon}>{kpi.icon}</span>
              </div>
              <div className={s.kpiValue}>{kpi.value}</div>
              <div className={s.kpiDelta}>{kpi.delta}</div>
            </div>
          ))}
        </div>

        <div className={s.grid}>
          <div className={`card ${s.tableCard}`}>
            <div className={s.cardHeader}>
              <h3>Accesos rápidos</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', padding: '1rem 0' }}>
              {[
                { label: 'Empleados', icon: <Users size={18} />, path: '/app/empleados', color: '#6366f1' },
                { label: 'Asistencia', icon: <Clock size={18} />, path: '/app/asistencia', color: '#0ea5e9' },
                { label: 'OKRs', icon: <Target size={18} />, path: '/app/okrs', color: '#10b981' },
                { label: 'Cursos', icon: <BookOpen size={18} />, path: '/app/cursos', color: '#8b5cf6' },
                { label: 'Analytics', icon: <BarChart2 size={18} />, path: '/app/analytics', color: '#f59e0b' },
                { label: 'Alertas', icon: <Bell size={18} />, path: '/app/alertas', color: '#ef4444' },
              ].map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  style={{
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    border: `1px solid ${item.color}33`,
                    background: `${item.color}11`,
                    color: 'var(--text)',
                    cursor: 'pointer',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    textAlign: 'center',
                    transition: 'all 0.15s',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.background = `${item.color}22`)}
                  onMouseOut={(e) => (e.currentTarget.style.background = `${item.color}11`)}
                >
                  <span style={{ color: item.color }}>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
