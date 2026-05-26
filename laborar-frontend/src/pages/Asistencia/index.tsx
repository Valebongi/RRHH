import { useEffect, useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import { asistenciaService, type Asistencia } from '@/services/attendance.service'
import { useAuthStore } from '@/store/auth.store'
import styles from './Asistencia.module.css'

export default function Asistencia() {
  const { user } = useAuthStore()
  const [records, setRecords] = useState<Asistencia[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [clockInTime, setClockInTime] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const limit = 30

  useEffect(() => {
    if (user?.empleado_id) {
      fetchRecords()
      checkTodayStatus()
    }
  }, [page, user?.empleado_id])

  const fetchRecords = async () => {
    if (!user?.empleado_id) return
    try {
      setLoading(true)
      const response = await asistenciaService.getByEmployee(user.empleado_id, undefined, undefined, page, limit)
      setRecords(response.data)
      setTotal(response.total)
      setError(null)
    } catch (err) {
      setError((err as Error).message || 'Error al cargar asistencia')
    } finally {
      setLoading(false)
    }
  }

  const checkTodayStatus = async () => {
    if (!user?.empleado_id) return
    try {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const response = await asistenciaService.getByEmployee(user.empleado_id, today.toISOString(), today.toISOString(), 1, 1)
      if (response.data.length > 0 && response.data[0].entry_time) {
        setClockInTime(response.data[0].entry_time)
      }
    } catch {}
  }

  const handleClockIn = async () => {
    if (!user?.empleado_id) return
    try {
      setLoading(true)
      await asistenciaService.clockIn(user.empleado_id)
      const now = new Date().toISOString()
      setClockInTime(now)
      fetchRecords()
      setError(null)
    } catch (err) {
      setError((err as Error).message || 'Error al registrar entrada')
    } finally {
      setLoading(false)
    }
  }

  const handleClockOut = async () => {
    if (!user?.empleado_id) return
    try {
      setLoading(true)
      await asistenciaService.clockOut(user.empleado_id)
      fetchRecords()
      setError(null)
    } catch (err) {
      setError((err as Error).message || 'Error al registrar salida')
    } finally {
      setLoading(false)
    }
  }

  const totalPages = Math.ceil(total / limit)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <>
      <Topbar title="Asistencia" subtitle="Control de entrada y salida" />
      <div style={{ padding: '2rem 1.5rem' }}>
        {/* Clock In/Out Card */}
        <div className={`card ${styles.clockCard}`}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 2rem 0' }}>Control de Entrada y Salida</h2>
            <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              {new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </div>

            {error && (
              <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '0.5rem', marginBottom: '1rem' }}>
                {error}
              </div>
            )}

            {clockInTime ? (
              <div>
                <p style={{ marginBottom: '1rem', color: 'var(--muted)' }}>
                  Entrada registrada a las {new Date(clockInTime).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <Button onClick={handleClockOut} disabled={loading} style={{ backgroundColor: '#ef4444', fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
                  {loading ? 'Registrando...' : 'Registrar Salida'}
                </Button>
              </div>
            ) : (
              <Button onClick={handleClockIn} disabled={loading} style={{ backgroundColor: '#10b981', fontSize: '1.125rem', padding: '0.75rem 2rem' }}>
                {loading ? 'Registrando...' : 'Registrar Entrada'}
              </Button>
            )}
          </div>
        </div>

        {/* History */}
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Historial de Asistencia</h3>
          <div className="card" style={{ overflowX: 'auto' }}>
            {records.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>
                No hay registros de asistencia
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Fecha</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Entrada</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Salida</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Duración</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => {
                    const entryTime = record.entry_time ? new Date(record.entry_time) : null
                    const exitTime = record.exit_time ? new Date(record.exit_time) : null
                    const duration = entryTime && exitTime ? Math.floor((exitTime.getTime() - entryTime.getTime()) / (1000 * 60)) : null

                    return (
                      <tr key={record.id} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '1rem' }}>
                          {new Date(record.date).toLocaleDateString('es-AR')}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          {entryTime?.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) || '-'}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          {exitTime?.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) || '-'}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          {duration ? `${Math.floor(duration / 60)}h ${duration % 60}m` : '-'}
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span className={styles.badge} data-status={record.status}>
                            {record.status}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>

          {totalPages > 1 && (
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <Button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                style={{ opacity: page === 1 ? 0.5 : 1 }}
              >
                Anterior
              </Button>
              <span style={{ padding: '0.5rem 1rem', color: 'var(--muted)' }}>Página {page} de {totalPages}</span>
              <Button
                onClick={() => setPage(p => p + 1)}
                disabled={page >= totalPages}
                style={{ opacity: page >= totalPages ? 0.5 : 1 }}
              >
                Siguiente
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
