import { useState, useEffect } from 'react'
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import Topbar from '@/components/layout/Topbar'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { okrService, type OKRObjetivo, type OKRKeyResult } from '@/services/okr.service'
import { useAuthStore } from '@/store/auth.store'

const SEMAFORO_COLOR: Record<string, string> = {
  verde: '#10b981',
  amarillo: '#f59e0b',
  rojo: '#ef4444',
}

const SEMAFORO_LABEL: Record<string, string> = {
  verde: 'En camino',
  amarillo: 'En riesgo',
  rojo: 'Crítico',
}

const SEMAFORO_ICON: Record<string, JSX.Element> = {
  verde: <CheckCircle size={14} />,
  amarillo: <AlertTriangle size={14} />,
  rojo: <XCircle size={14} />,
}

export default function OKRsPage() {
  const { user } = useAuthStore()
  const [objetivos, setObjetivos] = useState<OKRObjetivo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expanded, setExpanded] = useState<number | null>(null)
  const [showNuevoObj, setShowNuevoObj] = useState(false)
  const [showNuevoKR, setShowNuevoKR] = useState<number | null>(null)
  const [showCheckin, setShowCheckin] = useState<OKRKeyResult | null>(null)
  const [filtroArea, setFiltroArea] = useState('')
  const [filtroPeriodo, setFiltroPeriodo] = useState('')

  const [formObj, setFormObj] = useState({ titulo: '', descripcion: '', periodo: '', area: '' })
  const [formKR, setFormKR] = useState({ descripcion: '', valor_target: '', valor_base: '0', tipo: 'numero' })
  const [formCheckin, setFormCheckin] = useState({ valor: '', comentario: '' })
  const [saving, setSaving] = useState(false)

  const canManage = ['supervisor', 'rrhh', 'admin'].includes(user?.role || '')

  const load = async () => {
    try {
      setLoading(true)
      const res = await okrService.getObjetivos({
        ...(filtroArea && { area: filtroArea }),
        ...(filtroPeriodo && { periodo: filtroPeriodo }),
      })
      setObjetivos(res.data || [])
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [filtroArea, filtroPeriodo])

  const handleCrearObjetivo = async () => {
    if (!formObj.titulo || !formObj.periodo || !formObj.area) return
    setSaving(true)
    try {
      await okrService.createObjetivo(formObj)
      setShowNuevoObj(false)
      setFormObj({ titulo: '', descripcion: '', periodo: '', area: '' })
      load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleCrearKR = async () => {
    if (!formKR.descripcion || !formKR.valor_target || showNuevoKR === null) return
    setSaving(true)
    try {
      await okrService.addKeyResult(showNuevoKR, {
        descripcion: formKR.descripcion,
        valor_target: parseFloat(formKR.valor_target),
        valor_base: parseFloat(formKR.valor_base),
        tipo: formKR.tipo,
      })
      setShowNuevoKR(null)
      setFormKR({ descripcion: '', valor_target: '', valor_base: '0', tipo: 'numero' })
      load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleCheckin = async () => {
    if (!formCheckin.valor || !showCheckin) return
    setSaving(true)
    try {
      await okrService.addCheckin(showCheckin.id, {
        valor: parseFloat(formCheckin.valor),
        comentario: formCheckin.comentario || undefined,
      })
      setShowCheckin(null)
      setFormCheckin({ valor: '', comentario: '' })
      load()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleCambiarEstado = async (id: number, estado: string) => {
    try {
      await okrService.updateObjetivo(id, { estado })
      load()
    } catch (e: any) { setError(e.message) }
  }

  const areas = [...new Set(objetivos.map((o) => o.area))].filter(Boolean)
  const periodos = [...new Set(objetivos.map((o) => o.periodo))].filter(Boolean)

  return (
    <>
      <Topbar
        title="OKRs"
        subtitle="Objetivos y Resultados Clave"
        action={canManage ? { label: '+ Nuevo Objetivo', onClick: () => setShowNuevoObj(true) } : undefined}
      />

      <div style={{ padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <select
            value={filtroArea}
            onChange={(e) => setFiltroArea(e.target.value)}
            style={{ padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.875rem' }}
          >
            <option value="">Todas las áreas</option>
            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
          <select
            value={filtroPeriodo}
            onChange={(e) => setFiltroPeriodo(e.target.value)}
            style={{ padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.875rem' }}
          >
            <option value="">Todos los períodos</option>
            {periodos.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando objetivos...</div>
        ) : objetivos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            <p>No hay objetivos aún.</p>
            {canManage && <Button onClick={() => setShowNuevoObj(true)}>Crear primer objetivo</Button>}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {objetivos.map((obj) => (
              <div key={obj.id} className="card" style={{ padding: '1.5rem' }}>
                <div
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer' }}
                  onClick={() => setExpanded(expanded === obj.id ? null : obj.id)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                      <h3 style={{ margin: 0 }}>{obj.titulo}</h3>
                      <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '9999px', background: 'var(--bg-secondary)', color: 'var(--muted)' }}>
                        {obj.area}
                      </span>
                      <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '9999px', background: 'var(--bg-secondary)', color: 'var(--muted)' }}>
                        {obj.periodo}
                      </span>
                      {obj.estado !== 'activo' && (
                        <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '9999px', background: '#fef3c7', color: '#92400e' }}>
                          {obj.estado}
                        </span>
                      )}
                    </div>
                    {obj.descripcion && <p style={{ margin: '0 0 1rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>{obj.descripcion}</p>}

                    {/* Progress bar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ flex: 1, height: '8px', background: 'var(--bg-secondary)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{
                          height: '100%',
                          width: `${obj.progreso ?? 0}%`,
                          background: SEMAFORO_COLOR[obj.semaforo ?? 'rojo'],
                          borderRadius: '4px',
                          transition: 'width 0.3s',
                        }} />
                      </div>
                      <span style={{ fontWeight: 700, color: SEMAFORO_COLOR[obj.semaforo ?? 'rojo'], minWidth: '3rem', textAlign: 'right' }}>
                        {obj.progreso ?? 0}%
                      </span>
                      <span style={{ fontSize: '0.8rem', color: SEMAFORO_COLOR[obj.semaforo ?? 'rojo'], minWidth: '8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        {SEMAFORO_ICON[obj.semaforo ?? 'rojo']}
                        {SEMAFORO_LABEL[obj.semaforo ?? 'rojo']}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '1rem' }}>
                    {canManage && (
                      <select
                        value={obj.estado}
                        onChange={(e) => { e.stopPropagation(); handleCambiarEstado(obj.id, e.target.value) }}
                        onClick={(e) => e.stopPropagation()}
                        style={{ padding: '0.3rem 0.5rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', fontSize: '0.75rem' }}
                      >
                        <option value="activo">Activo</option>
                        <option value="completado">Completado</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    )}
                    <span style={{ color: 'var(--muted)' }}>{expanded === obj.id ? '▲' : '▼'}</span>
                  </div>
                </div>

                {/* Key Results expandibles */}
                {expanded === obj.id && (
                  <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h4 style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Key Results ({obj.keyresults?.length ?? 0})
                      </h4>
                      {canManage && (
                        <Button size="sm" onClick={() => setShowNuevoKR(obj.id)}>+ KR</Button>
                      )}
                    </div>

                    {obj.keyresults?.length === 0 ? (
                      <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Sin Key Results. Agregá uno para medir el progreso.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {obj.keyresults?.map((kr) => {
                          const rango = kr.valor_target - kr.valor_base
                          const pct = rango > 0 ? Math.min(100, Math.max(0, ((kr.valor_actual - kr.valor_base) / rango) * 100)) : 0
                          return (
                            <div key={kr.id} style={{ background: 'var(--bg-secondary)', borderRadius: '0.5rem', padding: '1rem' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: 500 }}>{kr.descripcion}</span>
                                <Button size="sm" variant="secondary" onClick={() => setShowCheckin(kr)}>
                                  Check-in
                                </Button>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                                <span>{kr.valor_actual} / {kr.valor_target} {kr.tipo === 'porcentaje' ? '%' : ''}</span>
                              </div>
                              <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${pct}%`, background: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444', transition: 'width 0.3s' }} />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Nuevo Objetivo */}
      <Modal open={showNuevoObj} onClose={() => setShowNuevoObj(false)} title="Nuevo Objetivo">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Título *</label>
            <input
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }}
              value={formObj.titulo}
              onChange={(e) => setFormObj({ ...formObj, titulo: e.target.value })}
              placeholder="Ej: Aumentar satisfacción del cliente"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Descripción</label>
            <textarea
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box', resize: 'vertical', minHeight: '80px' }}
              value={formObj.descripcion}
              onChange={(e) => setFormObj({ ...formObj, descripcion: e.target.value })}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Área *</label>
              <input
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }}
                value={formObj.area}
                onChange={(e) => setFormObj({ ...formObj, area: e.target.value })}
                placeholder="Ej: Ventas"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Período *</label>
              <input
                style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }}
                value={formObj.periodo}
                onChange={(e) => setFormObj({ ...formObj, periodo: e.target.value })}
                placeholder="Ej: Q2-2026"
              />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowNuevoObj(false)}>Cancelar</Button>
            <Button onClick={handleCrearObjetivo} loading={saving}>Crear Objetivo</Button>
          </div>
        </div>
      </Modal>

      {/* Modal: Nuevo Key Result */}
      <Modal open={showNuevoKR !== null} onClose={() => setShowNuevoKR(null)} title="Nuevo Key Result">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Descripción *</label>
            <input
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }}
              value={formKR.descripcion}
              onChange={(e) => setFormKR({ ...formKR, descripcion: e.target.value })}
              placeholder="Ej: Alcanzar 3 ventas mensuales"
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Valor inicial</label>
              <input type="number" style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={formKR.valor_base} onChange={(e) => setFormKR({ ...formKR, valor_base: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Meta *</label>
              <input type="number" style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={formKR.valor_target} onChange={(e) => setFormKR({ ...formKR, valor_target: e.target.value })} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Tipo</label>
              <select style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }} value={formKR.tipo} onChange={(e) => setFormKR({ ...formKR, tipo: e.target.value })}>
                <option value="numero">Número</option>
                <option value="porcentaje">Porcentaje</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowNuevoKR(null)}>Cancelar</Button>
            <Button onClick={handleCrearKR} loading={saving}>Agregar KR</Button>
          </div>
        </div>
      </Modal>

      {/* Modal: Check-in */}
      <Modal open={showCheckin !== null} onClose={() => setShowCheckin(null)} title={`Check-in: ${showCheckin?.descripcion}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem' }}>
            Meta: {showCheckin?.valor_actual} → {showCheckin?.valor_target}
          </p>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Valor actual *</label>
            <input
              type="number"
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box' }}
              value={formCheckin.valor}
              onChange={(e) => setFormCheckin({ ...formCheckin, valor: e.target.value })}
              placeholder={`Ej: ${showCheckin?.valor_actual ?? 0}`}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Comentario</label>
            <textarea
              style={{ width: '100%', padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text)', boxSizing: 'border-box', resize: 'vertical', minHeight: '80px' }}
              value={formCheckin.comentario}
              onChange={(e) => setFormCheckin({ ...formCheckin, comentario: e.target.value })}
              placeholder="¿Qué avanzaste esta semana?"
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowCheckin(null)}>Cancelar</Button>
            <Button onClick={handleCheckin} loading={saving}>Registrar Check-in</Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
