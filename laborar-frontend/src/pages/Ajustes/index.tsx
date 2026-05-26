import { useState } from 'react'
import Topbar from '@/components/layout/Topbar'
import { Moon, Sun, CheckCircle2, Key, LogOut } from 'lucide-react'
import { useThemeStore } from '@/store/theme.store'
import { useAuthStore } from '@/store/auth.store'

export default function Ajustes() {
  const { theme, toggleTheme } = useThemeStore()
  const { user, logout } = useAuthStore()
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <>
      <Topbar title="Ajustes" subtitle="Configuración de la aplicación" />
      <div style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
        {saved && (
          <div style={{ padding: '1rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '0.375rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <CheckCircle2 size={18} />
            Cambios guardados correctamente
          </div>
        )}

        {/* Tema */}
        <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1.5rem 0' }}>Apariencia</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 0.25rem 0', fontWeight: 500 }}>Tema</p>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--muted)' }}>Cambia entre tema claro y oscuro</p>
            </div>
            <button
              onClick={toggleTheme}
              style={{
                padding: '0.5rem 1.5rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {theme === 'dark' ? (
                <>
                  <Moon size={16} />
                  Oscuro
                </>
              ) : (
                <>
                  <Sun size={16} />
                  Claro
                </>
              )}
            </button>
          </div>
        </div>

        {/* Notificaciones */}
        <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1.5rem 0' }}>Notificaciones</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>Notificaciones por email</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>Recordatorios de asistencia</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked />
              <span>Alertas de permisos</span>
            </label>
          </div>
          <button
            onClick={handleSave}
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Guardar cambios
          </button>
        </div>

        {/* Información */}
        <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1.5rem 0' }}>Tu Cuenta</h3>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Nombre</p>
            <p style={{ margin: 0, fontWeight: 500 }}>{user?.name}</p>
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Email</p>
            <p style={{ margin: 0, fontWeight: 500 }}>{user?.email}</p>
          </div>
          <div>
            <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Rol</p>
            <p style={{ margin: 0, fontWeight: 500 }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  backgroundColor: '#dbeafe',
                  color: '#1e40af',
                  borderRadius: '9999px',
                  fontSize: '0.875rem',
                }}
              >
                {user?.role}
              </span>
            </p>
          </div>
          {user?.area && (
            <div style={{ marginTop: '1rem' }}>
              <p style={{ margin: '0 0 0.5rem 0', color: 'var(--muted)', fontSize: '0.875rem' }}>Área</p>
              <p style={{ margin: 0, fontWeight: 500 }}>{user.area}</p>
            </div>
          )}
        </div>

        {/* Seguridad */}
        <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 1.5rem 0' }}>Seguridad</h3>
          <button
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'transparent',
              color: '#3b82f6',
              border: '1px solid #3b82f6',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              marginRight: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Key size={16} />
            Cambiar contraseña
          </button>
          <button
            onClick={() => {
              logout()
              window.location.href = '/'
            }}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>

        {/* Acerca de */}
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>LaborAr v1.0.0</h4>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem' }}>Sistema de Gestión de Recursos Humanos</p>
        </div>
      </div>
    </>
  )
}

