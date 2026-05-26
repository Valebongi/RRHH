import { useState, useEffect } from 'react'
import Topbar from '@/components/layout/Topbar'
import { analyticsService, type ResumenAnalytics, type AsistenciaDia, type ProductividadDpto } from '@/services/analytics.service'
import styles from './Analytics.module.css'

export default function Analytics() {
  const [loading, setLoading] = useState(true)
  const [resumen, setResumen] = useState<ResumenAnalytics | null>(null)
  const [asistencia, setAsistencia] = useState<AsistenciaDia[]>([])
  const [productividad, setProductividad] = useState<ProductividadDpto[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const [resRes, asRes, prodRes] = await Promise.allSettled([
          analyticsService.getResumen(),
          analyticsService.getAsistencia(),
          analyticsService.getProductividad(),
        ])

        if (resRes.status === 'fulfilled') setResumen(resRes.value.data)
        if (asRes.status === 'fulfilled') setAsistencia(asRes.value.data || [])
        if (prodRes.status === 'fulfilled') setProductividad(prodRes.value.data || [])
      } catch (e: any) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Calcular max para escala del gráfico
  const maxVal = asistencia.reduce((m, d) => Math.max(m, d.presentes + d.ausentes + d.retardos), 1)

  // Formatear fecha para mostrar en gráfico
  const formatFecha = (fecha: string) => {
    const d = new Date(fecha)
    return d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric' })
  }

  return (
    <>
      <Topbar title="Analytics" subtitle="Reportes y estadísticas en tiempo real" />
      <div style={{ padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando datos...</div>
        ) : (
          <>
            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Total Empleados Activos</p>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold' }}>{resumen?.total_empleados ?? '—'}</h2>
              </div>
              <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #10b981' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Presentes Hoy</p>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>{resumen?.presentes_hoy ?? '—'}</h2>
              </div>
              <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #ef4444' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Ausencias Hoy</p>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>{resumen?.ausencias_hoy ?? '—'}</h2>
              </div>
              <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid #f59e0b' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Permisos Pendientes</p>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>{resumen?.permisos_pendientes ?? '—'}</h2>
              </div>
              <div className="card" style={{ padding: '1.5rem' }}>
                <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>% Asistencia</p>
                <h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#6366f1' }}>{resumen?.porcentaje_asistencia ?? '—'}%</h2>
              </div>
            </div>

            {/* Attendance Chart */}
            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h3 style={{ margin: '0 0 1.5rem 0' }}>Asistencia por Día (últimos 30 días)</h3>
              {asistencia.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem' }}>Sin registros de asistencia en el período.</p>
              ) : (
                <>
                  <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', minHeight: '150px', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                    {asistencia.slice(-14).map((day) => {
                      const total = day.presentes + day.ausentes + day.retardos
                      const scale = total > 0 ? 150 / maxVal : 0
                      return (
                        <div key={day.fecha} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '40px', gap: '4px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '150px', gap: '1px', width: '28px' }}>
                            {day.retardos > 0 && <div style={{ height: `${day.retardos * scale}px`, background: '#f59e0b', borderRadius: '2px 2px 0 0' }} title={`Retardos: ${day.retardos}`} />}
                            {day.ausentes > 0 && <div style={{ height: `${day.ausentes * scale}px`, background: '#ef4444' }} title={`Ausentes: ${day.ausentes}`} />}
                            {day.presentes > 0 && <div style={{ height: `${day.presentes * scale}px`, background: '#10b981', borderRadius: day.retardos === 0 && day.ausentes === 0 ? '2px 2px 0 0' : '0' }} title={`Presentes: ${day.presentes}`} />}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--muted)', textAlign: 'center', whiteSpace: 'nowrap' }}>{formatFecha(day.fecha)}</p>
                        </div>
                      )
                    })}
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', justifyContent: 'center', fontSize: '0.875rem' }}>
                    {[['#10b981', 'Presentes'], ['#ef4444', 'Ausentes'], ['#f59e0b', 'Retardos']].map(([color, label]) => (
                      <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '12px', height: '12px', backgroundColor: color, borderRadius: '2px' }} />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Productividad por departamento */}
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ margin: '0 0 1.5rem 0' }}>Asistencia por Departamento (últimos 7 días)</h3>
              {productividad.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem' }}>Sin datos de productividad.</p>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Departamento</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Empleados</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Presentes</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>% Asistencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productividad.map((dept) => (
                      <tr key={dept.departamento} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '1rem' }}>{dept.departamento}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>{dept.total}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>{dept.presentes}/{dept.total}</td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <div style={{ width: '100%', backgroundColor: 'var(--bg-secondary)', borderRadius: '0.25rem', height: '8px', position: 'relative', marginBottom: '0.25rem' }}>
                            <div style={{ height: '100%', width: `${dept.porcentaje_asistencia}%`, backgroundColor: dept.porcentaje_asistencia >= 85 ? '#10b981' : dept.porcentaje_asistencia >= 70 ? '#f59e0b' : '#ef4444', borderRadius: '0.25rem' }} />
                          </div>
                          <span style={{ fontSize: '0.875rem' }}>{dept.porcentaje_asistencia}%</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </div>
    </>
  )
}
