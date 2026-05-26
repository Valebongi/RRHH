import Topbar from '@/components/layout/Topbar'

export default function Integraciones() {
  const integraciones = [
    { id: 1, nombre: 'Google Calendar', estado: 'Conectado', tipo: 'Calendario' },
    { id: 2, nombre: 'Slack', estado: 'Conectado', tipo: 'Chat' },
    { id: 3, nombre: 'Gmail', estado: 'No conectado', tipo: 'Email' },
    { id: 4, nombre: 'Microsoft Teams', estado: 'Conectado', tipo: 'Videoconferencia' },
  ]

  return (
    <>
      <Topbar title="Integraciones" subtitle="Conecta con otras plataformas" />
      <div style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {integraciones.map((integracion) => (
            <div key={integracion.id} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>{integracion.nombre}</h4>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>{integracion.tipo}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.75rem',
                      backgroundColor: integracion.estado === 'Conectado' ? '#dcfce7' : '#fee2e2',
                      color: integracion.estado === 'Conectado' ? '#166534' : '#991b1b',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                    }}
                  >
                    {integracion.estado}
                  </span>
                  <button
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: integracion.estado === 'Conectado' ? '#ef4444' : '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                    }}
                  >
                    {integracion.estado === 'Conectado' ? 'Desconectar' : 'Conectar'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
