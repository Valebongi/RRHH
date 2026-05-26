import { useEffect, useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import { notificacionesService, type Notificacion } from '@/services/notificaciones.service'
import styles from './Alertas.module.css'

export default function Alertas() {
  const [notificaciones, setNotificaciones] = useState<Notificacion[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'todos' | 'no-leido' | 'leido'>('todos')

  useEffect(() => {
    fetchNotificaciones()
    const interval = setInterval(fetchNotificaciones, 30000)
    return () => clearInterval(interval)
  }, [filter])

  const fetchNotificaciones = async () => {
    try {
      setLoading(true)
      const response = await notificacionesService.getAll(
        filter === 'no-leido' ? false : filter === 'leido' ? true : undefined
      )
      setNotificaciones(response.data)
    } catch (err) {
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (id: number) => {
    try {
      await notificacionesService.markAsRead(id)
      fetchNotificaciones()
    } catch (err) {
      console.error('Error:', err)
    }
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar esta notificación?')) {
      try {
        await notificacionesService.delete(id)
        fetchNotificaciones()
      } catch (err) {
        console.error('Error:', err)
      }
    }
  }

  if (loading) {
    return (
      <>
        <Topbar title="Alertas" subtitle="Notificaciones y avisos" />
        <div style={{ padding: '2rem 1.5rem' }}>
          <p>Cargando...</p>
        </div>
      </>
    )
  }

  const unreadCount = notificaciones.filter(n => !n.read).length

  return (
    <>
      <Topbar title="Alertas" subtitle="Notificaciones y avisos" />
      <div style={{ padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: '0 0 0.25rem 0' }}>
              {notificaciones.length} notificaciones
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>
              {unreadCount} sin leer
            </p>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setFilter('todos')}
              style={{
                padding: '0.5rem 1rem',
                border: filter === 'todos' ? '2px solid #3b82f6' : '1px solid var(--border)',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                backgroundColor: filter === 'todos' ? '#dbeafe' : 'transparent',
              }}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter('no-leido')}
              style={{
                padding: '0.5rem 1rem',
                border: filter === 'no-leido' ? '2px solid #3b82f6' : '1px solid var(--border)',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                backgroundColor: filter === 'no-leido' ? '#dbeafe' : 'transparent',
              }}
            >
              Sin leer
            </button>
            <button
              onClick={() => setFilter('leido')}
              style={{
                padding: '0.5rem 1rem',
                border: filter === 'leido' ? '2px solid #3b82f6' : '1px solid var(--border)',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                backgroundColor: filter === 'leido' ? '#dbeafe' : 'transparent',
              }}
            >
              Leído
            </button>
          </div>
        </div>

        {notificaciones.length === 0 ? (
          <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--muted)' }}>No hay notificaciones</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {notificaciones.map((notif) => (
              <div key={notif.id} className={`card ${styles.notifCard}`} style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span className={`${styles.badge} ${styles[`badge-${notif.type}`]}`}>
                        {notif.type.toUpperCase()}
                      </span>
                      {!notif.read && <span style={{ fontSize: '10px', color: '#3b82f6', fontWeight: 'bold' }}>NUEVA</span>}
                    </div>
                    <h4 style={{ margin: '0.5rem 0', fontSize: '1rem', fontWeight: 600 }}>{notif.title}</h4>
                    <p style={{ margin: '0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>{notif.message}</p>
                    <p style={{ margin: '0.5rem 0', fontSize: '0.75rem', color: 'var(--muted)' }}>
                      {new Date(notif.created_at).toLocaleString('es-AR')}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {!notif.read && (
                      <button
                        onClick={() => handleMarkAsRead(notif.id)}
                        style={{
                          padding: '0.5rem 1rem',
                          backgroundColor: '#3b82f6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.375rem',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                        }}
                      >
                        Marcar leído
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notif.id)}
                      style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: '#ef4444',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
