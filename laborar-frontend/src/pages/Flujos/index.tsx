import { useState, useEffect } from 'react'
import { Zap, Plus, Edit2, Trash2, Play, ChevronDown, ChevronUp, CheckCircle, MinusCircle, Circle, X, ToggleLeft, ToggleRight } from 'lucide-react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { flujosService, type Flujo, type FlujoInstancia, type FlujoInstanciaPaso } from '@/services/flujos.service'
import { useAuthStore } from '@/store/auth.store'

const TIPO_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  onboarding:    { label: 'Onboarding',   color: '#1e40af', bg: '#dbeafe' },
  permiso:       { label: 'Permisos',     color: '#92400e', bg: '#fef3c7' },
  evaluacion:    { label: 'Evaluación',   color: '#5b21b6', bg: '#ede9fe' },
  recurso:       { label: 'Recursos',     color: '#065f46', bg: '#d1fae5' },
  personalizado: { label: 'Personalizado',color: '#374151', bg: '#f3f4f6' },
}

const ROL_LABELS: Record<string, string> = {
  empleado: 'Empleado', supervisor: 'Supervisor', rrhh: 'RRHH', admin: 'Admin',
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem',
  border: '1px solid var(--border)', background: 'var(--bg-secondary)',
  color: 'var(--text)', boxSizing: 'border-box',
}

// ─── Paso editor row ──────────────────────────────────────────────
function PasoRow({
  paso, index, onChange, onDelete,
}: {
  paso: { nombre: string; descripcion?: string; responsable_rol: string }
  index: number
  onChange: (i: number, field: string, value: string) => void
  onDelete: (i: number) => void
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto auto', gap: '0.5rem', alignItems: 'center', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: '0.375rem' }}>
      <input
        style={{ ...inputStyle, background: 'var(--bg)' }}
        value={paso.nombre}
        onChange={(e) => onChange(index, 'nombre', e.target.value)}
        placeholder={`Paso ${index + 1}`}
      />
      <select
        style={{ ...inputStyle, background: 'var(--bg)' }}
        value={paso.responsable_rol}
        onChange={(e) => onChange(index, 'responsable_rol', e.target.value)}
      >
        {Object.entries(ROL_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <span style={{ color: 'var(--muted)', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>#{index + 1}</span>
      <button onClick={() => onDelete(index)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '0.25rem' }}>
        <X size={14} />
      </button>
    </div>
  )
}

// ─── Icono de estado de paso ──────────────────────────────────────
function PasoEstadoIcon({ estado }: { estado: string }) {
  if (estado === 'completado') return <CheckCircle size={18} style={{ color: '#10b981', flexShrink: 0 }} />
  if (estado === 'omitido')    return <MinusCircle  size={18} style={{ color: '#f59e0b', flexShrink: 0 }} />
  return <Circle size={18} style={{ color: 'var(--muted)', flexShrink: 0 }} />
}

export default function Flujos() {
  const { user } = useAuthStore()
  const [tab, setTab] = useState<'plantillas' | 'ejecuciones'>('plantillas')

  // Plantillas
  const [flujos, setFlujos] = useState<Flujo[]>([])
  const [loadingF, setLoadingF] = useState(true)

  // Instancias
  const [instancias, setInstancias] = useState<FlujoInstancia[]>([])
  const [loadingI, setLoadingI] = useState(true)
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Modal plantilla
  const [showPlantilla, setShowPlantilla] = useState(false)
  const [editingFlujo, setEditingFlujo] = useState<Flujo | null>(null)
  const [formF, setFormF] = useState({ nombre: '', descripcion: '', tipo: 'personalizado' })
  const [pasos, setPasos] = useState<Array<{ nombre: string; descripcion?: string; responsable_rol: string }>>([])

  // Modal instancia
  const [showInstancia, setShowInstancia] = useState(false)
  const [formI, setFormI] = useState({ nombre: '', flujo_id: 0, empleado_id: '' })

  const canManage = ['rrhh', 'admin', 'supervisor'].includes(user?.role || '')

  const loadFlujos = async () => {
    try {
      setLoadingF(true)
      const res = await flujosService.getAll()
      setFlujos(res.data || [])
    } catch (e: any) { setError(e.message) }
    finally { setLoadingF(false) }
  }

  const loadInstancias = async () => {
    try {
      setLoadingI(true)
      const res = await flujosService.getInstancias()
      setInstancias(res.data || [])
    } catch (e: any) { setError(e.message) }
    finally { setLoadingI(false) }
  }

  useEffect(() => { loadFlujos(); loadInstancias() }, [])

  // ── Plantilla handlers ──

  const openCrearPlantilla = () => {
    setEditingFlujo(null)
    setFormF({ nombre: '', descripcion: '', tipo: 'personalizado' })
    setPasos([{ nombre: '', responsable_rol: 'rrhh' }])
    setShowPlantilla(true)
  }

  const openEditarPlantilla = (f: Flujo) => {
    setEditingFlujo(f)
    setFormF({ nombre: f.nombre, descripcion: f.descripcion || '', tipo: f.tipo })
    setPasos(f.pasos?.map((p) => ({ nombre: p.nombre, descripcion: p.descripcion, responsable_rol: p.responsable_rol })) || [])
    setShowPlantilla(true)
  }

  const handleSavePlantilla = async () => {
    if (!formF.nombre) return
    const pasosValidos = pasos.filter((p) => p.nombre.trim())
    setSaving(true)
    try {
      if (editingFlujo) {
        await flujosService.update(editingFlujo.id, { nombre: formF.nombre, descripcion: formF.descripcion, tipo: formF.tipo })
        await flujosService.updatePasos(editingFlujo.id, pasosValidos)
      } else {
        await flujosService.create({ ...formF, pasos: pasosValidos })
      }
      setShowPlantilla(false)
      loadFlujos()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleToggleActivo = async (f: Flujo) => {
    try {
      await flujosService.update(f.id, { activo: !f.activo })
      loadFlujos()
    } catch (e: any) { setError(e.message) }
  }

  const handleDeleteFlujo = async (id: number) => {
    if (!confirm('¿Eliminar esta plantilla y todas sus ejecuciones?')) return
    try { await flujosService.delete(id); loadFlujos() }
    catch (e: any) { setError(e.message) }
  }

  const addPaso = () => setPasos((p) => [...p, { nombre: '', responsable_rol: 'rrhh' }])
  const updatePaso = (i: number, field: string, value: string) =>
    setPasos((p) => p.map((paso, idx) => idx === i ? { ...paso, [field]: value } : paso))
  const deletePaso = (i: number) => setPasos((p) => p.filter((_, idx) => idx !== i))

  // ── Instancia handlers ──

  const openNuevaInstancia = () => {
    const activos = flujos.filter((f) => f.activo)
    setFormI({ nombre: '', flujo_id: activos[0]?.id || 0, empleado_id: '' })
    setShowInstancia(true)
  }

  const handleCrearInstancia = async () => {
    if (!formI.nombre || !formI.flujo_id) return
    setSaving(true)
    try {
      await flujosService.createInstancia(formI.flujo_id, {
        nombre: formI.nombre,
        empleado_id: formI.empleado_id ? parseInt(formI.empleado_id) : undefined,
      })
      setShowInstancia(false)
      loadInstancias()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handlePasoClick = async (paso: FlujoInstanciaPaso) => {
    const nuevo = paso.estado === 'pendiente' ? 'completado' : 'pendiente'
    try {
      await flujosService.completarPaso(paso.id, nuevo as any)
      loadInstancias()
    } catch (e: any) { setError(e.message) }
  }

  const handleOmitirPaso = async (paso: FlujoInstanciaPaso) => {
    const nuevo = paso.estado === 'omitido' ? 'pendiente' : 'omitido'
    try {
      await flujosService.completarPaso(paso.id, nuevo as any)
      loadInstancias()
    } catch (e: any) { setError(e.message) }
  }

  const handleCancelarInstancia = async (id: number) => {
    if (!confirm('¿Cancelar esta ejecución?')) return
    try { await flujosService.updateInstancia(id, 'cancelado'); loadInstancias() }
    catch (e: any) { setError(e.message) }
  }

  const progresoInstancia = (inst: FlujoInstancia) => {
    const pasos = inst.pasos || []
    if (!pasos.length) return 0
    const terminados = pasos.filter((p) => p.estado !== 'pendiente').length
    return Math.round((terminados / pasos.length) * 100)
  }

  const ESTADO_INST: Record<string, { label: string; color: string; bg: string }> = {
    activo:     { label: 'En curso',    color: '#1e40af', bg: '#dbeafe' },
    completado: { label: 'Completado',  color: '#065f46', bg: '#d1fae5' },
    cancelado:  { label: 'Cancelado',   color: '#7f1d1d', bg: '#fee2e2' },
  }

  return (
    <>
      <Topbar title="Flujos" subtitle="Gestión de procesos y workflows" />

      <div style={{ padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{error}</span>
            <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700, fontSize: '1.1rem', lineHeight: 1 }}>×</button>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
          {(['plantillas', 'ejecuciones'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '0.6rem 1.25rem', border: 'none', cursor: 'pointer', fontWeight: 500,
                fontSize: '0.875rem', borderRadius: '0.375rem 0.375rem 0 0',
                background: tab === t ? 'var(--accent)' : 'transparent',
                color: tab === t ? 'white' : 'var(--muted)',
                borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent',
              }}
            >
              {t === 'plantillas' ? 'Plantillas' : 'Ejecuciones'}
            </button>
          ))}
        </div>

        {/* ── TAB PLANTILLAS ── */}
        {tab === 'plantillas' && (
          <>
            {canManage && (
              <div style={{ marginBottom: '1.5rem' }}>
                <Button onClick={openCrearPlantilla}>
                  <Plus size={15} style={{ marginRight: '0.35rem' }} /> Nueva Plantilla
                </Button>
              </div>
            )}

            {loadingF ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando flujos...</div>
            ) : flujos.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                <Zap size={48} style={{ margin: '0 auto 1rem', display: 'block', opacity: 0.3 }} />
                <p style={{ marginBottom: '1rem' }}>No hay plantillas de flujo.</p>
                {canManage && <Button onClick={openCrearPlantilla}>Crear primera plantilla</Button>}
              </div>
            ) : (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {flujos.map((f) => {
                  const tipoCfg = TIPO_CONFIG[f.tipo] || TIPO_CONFIG.personalizado
                  return (
                    <div key={f.id} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.4rem' }}>
                            <h4 style={{ margin: 0, fontWeight: 600 }}>{f.nombre}</h4>
                            <span style={{ padding: '0.15rem 0.55rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 600, color: tipoCfg.color, background: tipoCfg.bg }}>
                              {tipoCfg.label}
                            </span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                              {f.pasos?.length ?? 0} paso{f.pasos?.length !== 1 ? 's' : ''}
                            </span>
                            {(f._count?.instancias ?? 0) > 0 && (
                              <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                                · {f._count?.instancias} ejecución{f._count?.instancias !== 1 ? 'es' : ''}
                              </span>
                            )}
                          </div>
                          {f.descripcion && <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--muted)' }}>{f.descripcion}</p>}
                          {f.pasos && f.pasos.length > 0 && (
                            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                              {f.pasos.map((p, i) => (
                                <span key={p.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', padding: '0.15rem 0.5rem', background: 'var(--bg-secondary)', borderRadius: '0.25rem', color: 'var(--text)' }}>
                                  <span style={{ color: 'var(--muted)' }}>{i + 1}.</span> {p.nombre}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                          <button
                            onClick={() => handleToggleActivo(f)}
                            title={f.activo ? 'Desactivar' : 'Activar'}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: f.activo ? '#10b981' : 'var(--muted)', display: 'flex', alignItems: 'center' }}
                          >
                            {f.activo ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                          </button>
                          {canManage && (
                            <>
                              <button onClick={() => openEditarPlantilla(f)} title="Editar" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6', padding: '0.25rem' }}>
                                <Edit2 size={15} />
                              </button>
                              <button onClick={() => handleDeleteFlujo(f.id)} title="Eliminar" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '0.25rem' }}>
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {/* ── TAB EJECUCIONES ── */}
        {tab === 'ejecuciones' && (
          <>
            <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem' }}>
                {instancias.filter((i) => i.estado === 'activo').length} ejecuciones activas
              </p>
              {canManage && flujos.some((f) => f.activo) && (
                <Button onClick={openNuevaInstancia}>
                  <Play size={14} style={{ marginRight: '0.35rem' }} /> Nueva Ejecución
                </Button>
              )}
            </div>

            {loadingI ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando ejecuciones...</div>
            ) : instancias.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                <p>No hay ejecuciones registradas.</p>
                {canManage && flujos.some((f) => f.activo) && (
                  <Button onClick={openNuevaInstancia}>Iniciar primera ejecución</Button>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {instancias.map((inst) => {
                  const estadoCfg = ESTADO_INST[inst.estado] || ESTADO_INST.activo
                  const pct = progresoInstancia(inst)
                  const isOpen = expandedId === inst.id
                  const tipoCfg = TIPO_CONFIG[inst.flujo?.tipo || 'personalizado'] || TIPO_CONFIG.personalizado
                  return (
                    <div key={inst.id} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                      <div
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer', gap: '1rem' }}
                        onClick={() => setExpandedId(isOpen ? null : inst.id)}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 600 }}>{inst.nombre}</span>
                            <span style={{ padding: '0.15rem 0.55rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 600, color: tipoCfg.color, background: tipoCfg.bg }}>
                              {inst.flujo?.nombre}
                            </span>
                            <span style={{ padding: '0.15rem 0.55rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 600, color: estadoCfg.color, background: estadoCfg.bg }}>
                              {estadoCfg.label}
                            </span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ flex: 1, height: '6px', background: 'var(--bg-secondary)', borderRadius: '3px', overflow: 'hidden' }}>
                              <div style={{ height: '100%', width: `${pct}%`, background: pct === 100 ? '#10b981' : '#3b82f6', transition: 'width 0.3s', borderRadius: '3px' }} />
                            </div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', minWidth: '3rem', textAlign: 'right' }}>{pct}%</span>
                          </div>
                          <p style={{ margin: '0.4rem 0 0', fontSize: '0.75rem', color: 'var(--muted)' }}>
                            {new Date(inst.created_at).toLocaleDateString('es-AR')}
                            {inst.empleado_id && ` · Empleado #${inst.empleado_id}`}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                          {inst.estado === 'activo' && canManage && (
                            <button
                              onClick={(e) => { e.stopPropagation(); handleCancelarInstancia(inst.id) }}
                              title="Cancelar ejecución"
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: '0.25rem', fontSize: '0.75rem' }}
                            >
                              Cancelar
                            </button>
                          )}
                          {isOpen ? <ChevronUp size={18} style={{ color: 'var(--muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--muted)' }} />}
                        </div>
                      </div>

                      {isOpen && inst.pasos && (
                        <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {inst.pasos.map((paso) => (
                              <div key={paso.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.6rem 0.75rem', background: 'var(--bg-secondary)', borderRadius: '0.375rem' }}>
                                <button
                                  onClick={() => handlePasoClick(paso)}
                                  disabled={inst.estado !== 'activo'}
                                  title={paso.estado === 'completado' ? 'Marcar como pendiente' : 'Marcar como completado'}
                                  style={{ background: 'none', border: 'none', cursor: inst.estado === 'activo' ? 'pointer' : 'default', padding: 0, display: 'flex' }}
                                >
                                  <PasoEstadoIcon estado={paso.estado} />
                                </button>
                                <div style={{ flex: 1 }}>
                                  <span style={{ fontSize: '0.875rem', fontWeight: paso.estado === 'completado' ? 400 : 500, textDecoration: paso.estado === 'completado' ? 'line-through' : 'none', color: paso.estado === 'completado' ? 'var(--muted)' : 'var(--text)' }}>
                                    <span style={{ color: 'var(--muted)', marginRight: '0.4rem' }}>{paso.orden}.</span>
                                    {paso.nombre}
                                  </span>
                                </div>
                                {inst.estado === 'activo' && (
                                  <button
                                    onClick={() => handleOmitirPaso(paso)}
                                    title={paso.estado === 'omitido' ? 'Reactivar paso' : 'Omitir paso'}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: paso.estado === 'omitido' ? '#10b981' : 'var(--muted)', fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '0.25rem', border: '1px solid var(--border)' }}
                                  >
                                    {paso.estado === 'omitido' ? 'Reactivar' : 'Omitir'}
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Modal: Plantilla ── */}
      <Modal open={showPlantilla} onClose={() => setShowPlantilla(false)} title={editingFlujo ? 'Editar Plantilla' : 'Nueva Plantilla'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Nombre *</label>
              <input style={inputStyle} value={formF.nombre} onChange={(e) => setFormF({ ...formF, nombre: e.target.value })} placeholder="Ej: Onboarding nuevo empleado" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Tipo</label>
              <select style={inputStyle} value={formF.tipo} onChange={(e) => setFormF({ ...formF, tipo: e.target.value })}>
                {Object.entries(TIPO_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Descripción</label>
            <input style={inputStyle} value={formF.descripcion} onChange={(e) => setFormF({ ...formF, descripcion: e.target.value })} placeholder="Descripción opcional del flujo" />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Pasos ({pasos.length})</label>
              <button onClick={addPaso} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'none', border: '1px solid var(--border)', borderRadius: '0.375rem', padding: '0.25rem 0.6rem', cursor: 'pointer', fontSize: '0.8rem', color: 'var(--text)' }}>
                <Plus size={12} /> Agregar paso
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '240px', overflowY: 'auto' }}>
              {pasos.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.85rem', padding: '1rem 0' }}>
                  Sin pasos aún. Agregá al menos uno.
                </p>
              ) : (
                pasos.map((p, i) => (
                  <PasoRow key={i} paso={p} index={i} onChange={updatePaso} onDelete={deletePaso} />
                ))
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowPlantilla(false)}>Cancelar</Button>
            <Button onClick={handleSavePlantilla} loading={saving} disabled={!formF.nombre}>
              {editingFlujo ? 'Guardar cambios' : 'Crear Plantilla'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* ── Modal: Nueva Ejecución ── */}
      <Modal open={showInstancia} onClose={() => setShowInstancia(false)} title="Nueva Ejecución">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Plantilla *</label>
            <select style={inputStyle} value={formI.flujo_id} onChange={(e) => setFormI({ ...formI, flujo_id: parseInt(e.target.value) })}>
              {flujos.filter((f) => f.activo).map((f) => (
                <option key={f.id} value={f.id}>{f.nombre} ({f.pasos?.length ?? 0} pasos)</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Nombre de la ejecución *</label>
            <input style={inputStyle} value={formI.nombre} onChange={(e) => setFormI({ ...formI, nombre: e.target.value })} placeholder="Ej: Onboarding Juan Pérez — Mayo 2026" />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>ID Empleado (opcional)</label>
            <input type="number" style={inputStyle} value={formI.empleado_id} onChange={(e) => setFormI({ ...formI, empleado_id: e.target.value })} placeholder="Número de ID del empleado" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowInstancia(false)}>Cancelar</Button>
            <Button onClick={handleCrearInstancia} loading={saving} disabled={!formI.nombre || !formI.flujo_id}>
              Iniciar Ejecución
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
