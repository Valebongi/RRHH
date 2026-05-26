import { useState, useEffect } from 'react'
import { Paperclip } from 'lucide-react'
import Topbar from '@/components/layout/Topbar'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { cursosService, type Curso } from '@/services/cursos.service'
import { useAuthStore } from '@/store/auth.store'

const ESTADO_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  activo: { label: 'Activo', color: '#065f46', bg: '#d1fae5' },
  testeo: { label: 'Testeo', color: '#1e40af', bg: '#dbeafe' },
  pausado: { label: 'Pausado', color: '#92400e', bg: '#fef3c7' },
  cancelado: { label: 'Cancelado', color: '#7f1d1d', bg: '#fee2e2' },
}

function EstadoBadge({ estado }: { estado: string }) {
  const cfg = ESTADO_CONFIG[estado] || { label: estado, color: '#374151', bg: '#f3f4f6' }
  return (
    <span style={{ padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, color: cfg.color, background: cfg.bg }}>
      {cfg.label}
    </span>
  )
}

const ESTADOS = ['activo', 'testeo', 'pausado', 'cancelado']

export default function CursosPage() {
  const { user } = useAuthStore()
  const [cursos, setCursos] = useState<Curso[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')
  const [filtroArea, setFiltroArea] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCurso, setEditingCurso] = useState<Curso | null>(null)
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    nombre: '', area: '', descripcion: '', estado: 'activo',
    fecha_lanzamiento: '', brochure_url: '',
  })

  const canManage = ['rrhh', 'admin'].includes(user?.role || '')
  const isEmpleado = user?.role === 'empleado'

  const load = async () => {
    try {
      setLoading(true)
      const res = await cursosService.getCursos({
        ...(filtroEstado && !isEmpleado && { estado: filtroEstado }),
        ...(filtroArea && { area: filtroArea }),
      })
      setCursos(res.data || [])
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filtroEstado, filtroArea])

  const openCreate = () => {
    setEditingCurso(null)
    setForm({ nombre: '', area: '', descripcion: '', estado: 'activo', fecha_lanzamiento: '', brochure_url: '' })
    setShowModal(true)
  }

  const openEdit = (curso: Curso) => {
    setEditingCurso(curso)
    setForm({
      nombre: curso.nombre,
      area: curso.area,
      descripcion: curso.descripcion || '',
      estado: curso.estado,
      fecha_lanzamiento: curso.fecha_lanzamiento ? curso.fecha_lanzamiento.split('T')[0] : '',
      brochure_url: curso.brochure_url || '',
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.nombre || !form.area) return
    setSaving(true)
    try {
      const payload = {
        ...form,
        estado: form.estado as Curso['estado'],
        fecha_lanzamiento: form.fecha_lanzamiento || undefined,
        brochure_url: form.brochure_url || undefined,
      }
      if (editingCurso) {
        await cursosService.updateCurso(editingCurso.id, payload)
      } else {
        await cursosService.createCurso(payload)
      }
      setShowModal(false)
      load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este curso?')) return
    try {
      await cursosService.deleteCurso(id)
      load()
    } catch (e: any) { setError(e.message) }
  }

  const handleCambiarEstado = async (curso: Curso, nuevoEstado: string) => {
    try {
      await cursosService.updateCurso(curso.id, { estado: nuevoEstado as Curso['estado'] })
      load()
    } catch (e: any) { setError(e.message) }
  }

  const areas = [...new Set(cursos.map((c) => c.area))].filter(Boolean)

  return (
    <>
      <Topbar
        title="Catálogo de Cursos"
        subtitle="Gestión del catálogo de cursos de IMB"
        action={canManage ? { label: '+ Nuevo Curso', onClick: openCreate } : undefined}
      />

      <div style={{ padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        {/* Filtros */}
        {!isEmpleado && (
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{ padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.875rem' }}
            >
              <option value="">Todos los estados</option>
              {ESTADOS.map((e) => <option key={e} value={e}>{ESTADO_CONFIG[e].label}</option>)}
            </select>
            <select
              value={filtroArea}
              onChange={(e) => setFiltroArea(e.target.value)}
              style={{ padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.875rem' }}
            >
              <option value="">Todas las áreas</option>
              {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando cursos...</div>
        ) : cursos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            <p>No hay cursos disponibles.</p>
            {canManage && <Button onClick={openCreate}>Agregar primer curso</Button>}
          </div>
        ) : (
          <div className="card" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Curso</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Área</th>
                  <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Estado</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Lanzamiento</th>
                  {canManage && <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Acciones</th>}
                </tr>
              </thead>
              <tbody>
                {cursos.map((curso) => (
                  <tr key={curso.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ fontWeight: 500 }}>{curso.nombre}</div>
                      {curso.descripcion && <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.25rem' }}>{curso.descripcion}</div>}
                      {curso.brochure_url && (
                        <a href={curso.brochure_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: 'var(--accent)', marginTop: '0.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Paperclip size={12} /> Ver brochure
                        </a>
                      )}
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--muted)' }}>{curso.area}</td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {canManage ? (
                        <select
                          value={curso.estado}
                          onChange={(e) => handleCambiarEstado(curso, e.target.value)}
                          style={{ padding: '0.25rem 0.5rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.8rem' }}
                        >
                          {ESTADOS.map((e) => <option key={e} value={e}>{ESTADO_CONFIG[e].label}</option>)}
                        </select>
                      ) : (
                        <EstadoBadge estado={curso.estado} />
                      )}
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--muted)', fontSize: '0.875rem' }}>
                      {curso.fecha_lanzamiento
                        ? new Date(curso.fecha_lanzamiento).toLocaleDateString('es-AR')
                        : '—'}
                    </td>
                    {canManage && (
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                          <Button size="sm" variant="secondary" onClick={() => openEdit(curso)}>Editar</Button>
                          <Button size="sm" variant="secondary" onClick={() => handleDelete(curso.id)} style={{ color: '#ef4444' }}>
                            Eliminar
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal crear/editar */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editingCurso ? 'Editar Curso' : 'Nuevo Curso'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Nombre *</label>
              <input style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Área *</label>
              <input style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Descripción</label>
            <textarea style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box', resize: 'vertical', minHeight: '80px' }} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Estado</label>
              <select style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                {ESTADOS.map((e) => <option key={e} value={e}>{ESTADO_CONFIG[e].label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Lanzamiento</label>
              <input type="date" style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={form.fecha_lanzamiento} onChange={(e) => setForm({ ...form, fecha_lanzamiento: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Brochure URL</label>
              <input style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={form.brochure_url} onChange={(e) => setForm({ ...form, brochure_url: e.target.value })} placeholder="https://..." />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button onClick={handleSave} loading={saving}>{editingCurso ? 'Guardar cambios' : 'Crear Curso'}</Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
