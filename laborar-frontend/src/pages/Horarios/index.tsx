import { useEffect, useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { horariosService, type Horario } from '@/services/horarios.service'
import styles from './Horarios.module.css'

const DAYS_OF_WEEK = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']

export default function Horarios() {
  const [horarios, setHorarios] = useState<Horario[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [selectedArea, setSelectedArea] = useState<string | null>(null)
  const [areas, setAreas] = useState<string[]>([])
  const [formData, setFormData] = useState({
    area: '',
    day_of_week: 0,
    start_time: '09:00',
    end_time: '17:00',
    break_time: 60,
  })

  useEffect(() => {
    fetchHorarios()
  }, [selectedArea])

  const fetchHorarios = async () => {
    try {
      setLoading(true)
      const response = await horariosService.getAll(selectedArea || undefined)
      setHorarios(response.data)
      const uniqueAreas = Array.from(new Set(response.data.map(h => h.area)))
      if (areas.length === 0) setAreas(uniqueAreas)
      if (!selectedArea && uniqueAreas.length > 0) setSelectedArea(uniqueAreas[0])
      setError(null)
    } catch (err) {
      setError((err as Error).message || 'Error al cargar horarios')
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = () => {
    setFormData({
      area: selectedArea || '',
      day_of_week: 0,
      start_time: '09:00',
      end_time: '17:00',
      break_time: 60,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    try {
      if (!formData.area) {
        setError('El área es requerida')
        return
      }
      await horariosService.create(
        formData.area,
        formData.day_of_week,
        formData.start_time,
        formData.end_time,
        formData.break_time
      )
      setShowModal(false)
      fetchHorarios()
    } catch (err) {
      setError((err as Error).message || 'Error al guardar horario')
    }
  }

  if (loading) {
    return (
      <>
        <Topbar title="Horarios" subtitle="Gestión de turnos y calendarios" />
        <div style={{ padding: '2rem 1.5rem' }}>
          <p style={{ color: 'var(--muted)' }}>Cargando...</p>
        </div>
      </>
    )
  }

  const filteredHorarios = selectedArea ? horarios.filter(h => h.area === selectedArea) : horarios
  const groupedByDay = DAYS_OF_WEEK.reduce((acc, day, index) => {
    acc[index] = filteredHorarios.filter(h => h.day_of_week === index)
    return acc
  }, {} as Record<number, Horario[]>)

  return (
    <>
      <Topbar title="Horarios" subtitle="Gestión de turnos y calendarios" />
      <div style={{ padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Filtrar por Área:</label>
            <select
              value={selectedArea || ''}
              onChange={(e) => setSelectedArea(e.target.value || null)}
              style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
            >
              {areas.map(area => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
          </div>
          <Button onClick={handleAdd} style={{ backgroundColor: '#10b981', marginTop: '1.25rem' }}>
            + Agregar Horario
          </Button>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '0.5rem', marginBottom: '1rem' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
          {DAYS_OF_WEEK.map((day, dayIndex) => (
            <div key={dayIndex} className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ margin: '0 0 1rem 0', color: dayIndex >= 5 ? '#ef4444' : 'inherit' }}>
                {day}
              </h3>
              {groupedByDay[dayIndex].length > 0 ? (
                groupedByDay[dayIndex].map(horario => (
                  <div key={horario.id} style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '0.375rem' }}>
                    <p style={{ margin: '0 0 0.5rem 0', fontWeight: 500 }}>
                      {horario.start_time} - {horario.end_time}
                    </p>
                    <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.875rem', color: 'var(--muted)' }}>
                      Área: {horario.area}
                    </p>
                    {horario.break_time && (
                      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>
                        Descanso: {horario.break_time} min
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem' }}>Sin horarios</p>
              )}
            </div>
          ))}
        </div>

        <Modal open={showModal} onClose={() => setShowModal(false)}>
          <h2 style={{ marginTop: 0 }}>Agregar Horario</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Área *</label>
              <input
                type="text"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="Ej: Desarrollo, Ventas"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Día de la Semana *</label>
              <select
                value={formData.day_of_week}
                onChange={(e) => setFormData({ ...formData, day_of_week: parseInt(e.target.value) })}
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              >
                {DAYS_OF_WEEK.map((day, index) => (
                  <option key={index} value={index}>{day}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Hora de Inicio *</label>
                <input
                  type="time"
                  value={formData.start_time}
                  onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Hora de Finalización *</label>
                <input
                  type="time"
                  value={formData.end_time}
                  onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
                />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 500 }}>Tiempo de Descanso (minutos)</label>
              <input
                type="number"
                value={formData.break_time}
                onChange={(e) => setFormData({ ...formData, break_time: parseInt(e.target.value) || 0 })}
                placeholder="60"
                style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '0.375rem' }}
              />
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
