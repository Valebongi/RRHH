import { useEffect, useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { empleadosService, type Empleado } from '@/services/users.service'
import styles from './Empleados.module.css'

export default function Empleados() {
  const [empleados, setEmpleados] = useState<Empleado[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    position: '',
    phone: '',
    hire_date: '',
    salary: 0,
    status: 'activo',
  })

  const limit = 20

  useEffect(() => {
    fetchEmpleados()
  }, [page])

  const fetchEmpleados = async () => {
    try {
      setLoading(true)
      const response = await empleadosService.getAll(page, limit)
      setEmpleados(response.data)
      setTotal(response.total)
      setError(null)
    } catch (err) {
      setError((err as Error).message || 'Error al cargar empleados')
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => {
    setEditingId(null)
    setFormData({ position: '', phone: '', hire_date: '', salary: 0, status: 'activo' })
    setShowModal(true)
  }

  const handleEdit = (empleado: Empleado) => {
    setEditingId(empleado.id)
    setFormData({
      position: empleado.position,
      phone: empleado.phone || '',
      hire_date: empleado.hire_date.split('T')[0],
      salary: empleado.salary,
      status: empleado.status,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    try {
      if (editingId) {
        await empleadosService.update(editingId, formData)
      } else {
        await empleadosService.create(formData)
      }
      setShowModal(false)
      fetchEmpleados()
    } catch (err) {
      setError((err as Error).message || 'Error al guardar empleado')
    }
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Seguro que deseas eliminar este empleado?')) {
      try {
        await empleadosService.delete(id)
        fetchEmpleados()
      } catch (err) {
        setError((err as Error).message || 'Error al eliminar empleado')
      }
    }
  }

  if (loading && page === 1) {
    return (
      <>
        <Topbar title="Empleados" subtitle="Gestión de equipo y directorios" />
        <div style={{ padding: '2rem 1.5rem' }}>
          <p style={{ color: 'var(--muted)' }}>Cargando...</p>
        </div>
      </>
    )
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <>
      <Topbar title="Empleados" subtitle="Gestión de equipo y directorios" />
      <div style={{ padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: 0, marginBottom: '0.25rem' }}>
              {total} empleados registrados
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>
              Página {page} de {totalPages}
            </p>
          </div>
          <Button onClick={handleAdd} style={{ backgroundColor: '#10b981' }}>
            + Agregar Empleado
          </Button>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '0.5rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>ID</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Posición</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Teléfono</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Fecha Contratación</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Salario</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Estado</th>
                <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {empleados.map((empleado) => (
                <tr key={empleado.id} style={{ borderBottom: '1px solid var(--border)', '&:hover': { backgroundColor: 'var(--bg-secondary)' } }}>
                  <td style={{ padding: '1rem' }}>{empleado.id}</td>
                  <td style={{ padding: '1rem' }}>{empleado.position}</td>
                  <td style={{ padding: '1rem' }}>{empleado.phone || '-'}</td>
                  <td style={{ padding: '1rem' }}>
                    {empleado.hire_date ? new Date(empleado.hire_date).toLocaleDateString('es-AR') : '—'}
                  </td>
                  <td style={{ padding: '1rem' }}>{empleado.salary != null ? `$${empleado.salary.toLocaleString()}` : '—'}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={styles.badge} data-status={empleado.status}>
                      {empleado.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button
                      onClick={() => handleEdit(empleado)}
                      style={{ marginRight: '0.5rem', cursor: 'pointer', border: 'none', background: 'none', color: '#3b82f6' }}
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(empleado.id)}
                      style={{ cursor: 'pointer', border: 'none', background: 'none', color: '#ef4444' }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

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

        <Modal open={showModal} onClose={() => setShowModal(false)}>
          <h2 style={{ marginTop: 0 }}>{editingId ? 'Editar Empleado' : 'Agregar Empleado'}</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Posición *</label>
              <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                placeholder="Ej: Desarrollador"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Teléfono</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Ej: +54 9 11 2345 6789"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Fecha de Contratación *</label>
              <input
                type="date"
                value={formData.hire_date}
                onChange={(e) => setFormData({ ...formData, hire_date: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Salario *</label>
              <input
                type="number"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
                placeholder="Ej: 50000"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Estado</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              >
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
                <option value="licencia">Licencia</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <Button onClick={() => setShowModal(false)} style={{ backgroundColor: '#6b7280' }}>
                Cancelar
              </Button>
              <Button onClick={handleSave} style={{ backgroundColor: '#10b981' }}>
                Guardar
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  )
}
