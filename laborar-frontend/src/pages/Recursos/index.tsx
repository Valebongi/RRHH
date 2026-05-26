import Topbar from '@/components/layout/Topbar'

export default function Recursos() {
  const recursos = [
    { id: 1, nombre: 'Laptop Dell', tipo: 'Hardware', asignado: 'Juan Pérez', estado: 'Activo' },
    { id: 2, nombre: 'Monitor LG 27"', tipo: 'Hardware', asignado: 'María García', estado: 'Activo' },
    { id: 3, nombre: 'Office 365', tipo: 'Software', asignado: 'Equipo Ventas', estado: 'Activo' },
    { id: 4, nombre: 'Slack Pro', tipo: 'Software', asignado: 'Todos', estado: 'Activo' },
    { id: 5, nombre: 'Teclado Mecánico', tipo: 'Hardware', asignado: 'Carlos López', estado: 'Disponible' },
  ]

  return (
    <>
      <Topbar title="Recursos" subtitle="Gestión de equipos y recursos" />
      <div style={{ padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <button
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontWeight: 500,
            }}
          >
            + Agregar Recurso
          </button>
        </div>

        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Recurso</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Tipo</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Asignado a</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {recursos.map((recurso) => (
                <tr key={recurso.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '1rem' }}>{recurso.nombre}</td>
                  <td style={{ padding: '1rem' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        backgroundColor: recurso.tipo === 'Hardware' ? '#dbeafe' : '#f3e8ff',
                        color: recurso.tipo === 'Hardware' ? '#1e40af' : '#6b21a8',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                      }}
                    >
                      {recurso.tipo}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{recurso.asignado}</td>
                  <td style={{ padding: '1rem' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        backgroundColor: recurso.estado === 'Activo' ? '#dcfce7' : '#fef3c7',
                        color: recurso.estado === 'Activo' ? '#166534' : '#92400e',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                      }}
                    >
                      {recurso.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
