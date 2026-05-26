import { useState, useEffect } from 'react'
import { FileText, Download, Trash2, CheckCircle } from 'lucide-react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { reportesService, type Reporte, type TipoReporte } from '@/services/reportes.service'

const TIPO_CONFIG: Record<TipoReporte, { label: string; color: string; bg: string; campos: string[] }> = {
  asistencia: {
    label: 'Asistencia',
    color: '#1e40af',
    bg: '#dbeafe',
    campos: ['desde', 'hasta', 'area'],
  },
  productividad: {
    label: 'Productividad',
    color: '#065f46',
    bg: '#d1fae5',
    campos: ['desde', 'hasta'],
  },
  permisos: {
    label: 'Permisos',
    color: '#92400e',
    bg: '#fef3c7',
    campos: [],
  },
  okr: {
    label: 'OKRs',
    color: '#5b21b6',
    bg: '#ede9fe',
    campos: ['periodo'],
  },
}

const inputStyle = {
  width: '100%',
  padding: '0.5rem 0.75rem',
  borderRadius: '0.375rem',
  border: '1px solid var(--border)',
  background: 'var(--bg-secondary)',
  color: 'var(--text)',
  boxSizing: 'border-box' as const,
}

export default function Reportes() {
  const [reportes, setReportes] = useState<Reporte[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [downloadingId, setDownloadingId] = useState<number | null>(null)

  const [form, setForm] = useState({
    nombre: '',
    tipo: 'asistencia' as TipoReporte,
    desde: '',
    hasta: '',
    area: '',
    periodo: '',
  })

  const load = async () => {
    try {
      setLoading(true)
      const res = await reportesService.getAll()
      setReportes(res.data || [])
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async () => {
    if (!form.nombre || !form.tipo) return
    setSaving(true)
    try {
      const campos = TIPO_CONFIG[form.tipo].campos
      const parametros: Record<string, string> = {}
      if (campos.includes('desde') && form.desde) parametros.desde = form.desde
      if (campos.includes('hasta') && form.hasta) parametros.hasta = form.hasta
      if (campos.includes('area') && form.area) parametros.area = form.area
      if (campos.includes('periodo') && form.periodo) parametros.periodo = form.periodo

      await reportesService.create({ nombre: form.nombre, tipo: form.tipo, parametros })
      setShowModal(false)
      setForm({ nombre: '', tipo: 'asistencia', desde: '', hasta: '', area: '', periodo: '' })
      load()
    } catch (e: any) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este reporte?')) return
    try {
      await reportesService.delete(id)
      setReportes((prev) => prev.filter((r) => r.id !== id))
    } catch (e: any) {
      setError(e.message)
    }
  }

  const handleDownload = async (reporte: Reporte) => {
    setDownloadingId(reporte.id)
    try {
      await reportesService.downloadCSV(reporte)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setDownloadingId(null)
    }
  }

  const camposActivos = TIPO_CONFIG[form.tipo].campos

  return (
    <>
      <Topbar
        title="Reportes"
        subtitle="Generación y descarga de reportes"
        action={{ label: '+ Nuevo Reporte', onClick: () => setShowModal(true) }}
      />

      <div style={{ padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '0.5rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{error}</span>
            <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc2626', fontWeight: 700, fontSize: '1.1rem', lineHeight: 1 }}>×</button>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>Cargando reportes...</div>
        ) : reportes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            <FileText size={48} style={{ margin: '0 auto 1rem', display: 'block', opacity: 0.3 }} />
            <p style={{ marginBottom: '1rem' }}>No hay reportes generados aún.</p>
            <Button onClick={() => setShowModal(true)}>Generar primer reporte</Button>
          </div>
        ) : (
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Reporte</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Tipo</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Parámetros</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Generado</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Estado</th>
                  <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reportes.map((reporte) => {
                  const cfg = TIPO_CONFIG[reporte.tipo] ?? { label: reporte.tipo, color: '#374151', bg: '#f3f4f6' }
                  const paramStr = Object.entries(reporte.parametros)
                    .filter(([, v]) => v)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(' · ') || 'Sin filtros'
                  return (
                    <tr key={reporte.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <FileText size={15} style={{ color: 'var(--muted)', flexShrink: 0 }} />
                          <span style={{ fontWeight: 500 }}>{reporte.nombre}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, color: cfg.color, background: cfg.bg }}>
                          {cfg.label}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--muted)' }}>{paramStr}</td>
                      <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
                        {new Date(reporte.created_at).toLocaleDateString('es-AR')}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#10b981', fontWeight: 500, fontSize: '0.875rem' }}>
                          <CheckCircle size={14} /> Disponible
                        </span>
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                          <button
                            onClick={() => handleDownload(reporte)}
                            disabled={downloadingId === reporte.id}
                            title="Descargar CSV"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', border: 'none', background: 'none', color: '#3b82f6', fontWeight: 500, fontSize: '0.875rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', opacity: downloadingId === reporte.id ? 0.5 : 1 }}
                          >
                            <Download size={14} />
                            {downloadingId === reporte.id ? '...' : 'CSV'}
                          </button>
                          <button
                            onClick={() => handleDelete(reporte.id)}
                            title="Eliminar reporte"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer', border: 'none', background: 'none', color: '#ef4444', fontWeight: 500, fontSize: '0.875rem', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}
                          >
                            <Trash2 size={14} />
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Nuevo Reporte">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Nombre *</label>
            <input
              style={inputStyle}
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej: Asistencia Mayo 2026"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Tipo *</label>
            <select
              style={inputStyle}
              value={form.tipo}
              onChange={(e) => setForm({ ...form, tipo: e.target.value as TipoReporte })}
            >
              {(Object.entries(TIPO_CONFIG) as [TipoReporte, typeof TIPO_CONFIG[TipoReporte]][]).map(([key, cfg]) => (
                <option key={key} value={key}>{cfg.label}</option>
              ))}
            </select>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--muted)' }}>
              {form.tipo === 'asistencia' && 'Registros diarios de presencia/ausencia/retardos por período.'}
              {form.tipo === 'productividad' && 'Porcentaje de asistencia agrupado por departamento.'}
              {form.tipo === 'permisos' && 'Resumen de permisos por estado y tipo. No requiere filtros.'}
              {form.tipo === 'okr' && 'Progreso de objetivos y key results por área.'}
            </p>
          </div>

          {camposActivos.includes('desde') && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Desde</label>
                <input type="date" style={inputStyle} value={form.desde} onChange={(e) => setForm({ ...form, desde: e.target.value })} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Hasta</label>
                <input type="date" style={inputStyle} value={form.hasta} onChange={(e) => setForm({ ...form, hasta: e.target.value })} />
              </div>
            </div>
          )}

          {camposActivos.includes('area') && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Área (opcional)</label>
              <input
                style={inputStyle}
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                placeholder="Dejar vacío para incluir todas las áreas"
              />
            </div>
          )}

          {camposActivos.includes('periodo') && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem', fontWeight: 500 }}>Período (opcional)</label>
              <input
                style={inputStyle}
                value={form.periodo}
                onChange={(e) => setForm({ ...form, periodo: e.target.value })}
                placeholder="Ej: Q2-2026"
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button onClick={handleCreate} loading={saving}>Generar Reporte</Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
