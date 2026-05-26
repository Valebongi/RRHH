import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Clock,
  FolderOpen,
  Zap,
  BarChart2,
  AlertTriangle,
  FileText,
  Plug,
  Settings,
  LogOut,
  Layers,
  Target,
  BookOpen,
} from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import s from './Sidebar.module.css'

const NAV_MAIN = [
  { to: '/app', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/app/empleados', icon: Users, label: 'Empleados' },
  { to: '/app/asistencia', icon: CalendarCheck, label: 'Asistencia' },
  { to: '/app/horarios', icon: Clock, label: 'Horarios' },
  { to: '/app/okrs', icon: Target, label: 'OKRs' },
  { to: '/app/cursos', icon: BookOpen, label: 'Cursos' },
  { to: '/app/recursos', icon: FolderOpen, label: 'Recursos' },
  { to: '/app/flujos', icon: Zap, label: 'Flujos' },
]

const NAV_ANALISIS = [
  { to: '/app/analytics', icon: BarChart2, label: 'Analytics' },
  { to: '/app/alertas', icon: AlertTriangle, label: 'Alertas', badge: 3 },
  { to: '/app/reportes', icon: FileText, label: 'Reportes' },
]

const NAV_CONFIG = [
  { to: '/app/integraciones', icon: Plug, label: 'Integraciones' },
  { to: '/app/ajustes', icon: Settings, label: 'Ajustes' },
]

const NAV_ADMIN = [
  { to: '/app/admin/areas', icon: Layers, label: 'Gestión de Áreas' },
]

interface NavItem {
  to: string
  icon: any
  label: string
  end?: boolean
  badge?: number
}

function NavItems({ items }: { items: NavItem[] }) {
  return (
    <>
      {items.map(({ to, icon: Icon, label, badge, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `${s.navBtn} ${isActive ? s.active : ''}`}
        >
          <span className={s.navIco}>
            <Icon size={16} />
          </span>
          {label}
          {badge && <span className={s.badge}>{badge}</span>}
        </NavLink>
      ))}
    </>
  )
}

export default function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : '??'

  const isAdmin = user?.role === 'admin'

  return (
    <aside className={s.sidebar}>
      <div className={s.header} onClick={() => navigate('/app')}>
        Labor<span className={s.accent}>Ar</span>
      </div>

      <nav className={s.scroll}>
        <span className={s.sectionLabel}>Principal</span>
        <NavItems items={NAV_MAIN} />

        <span className={s.sectionLabel}>Análisis</span>
        <NavItems items={NAV_ANALISIS} />

        <span className={s.sectionLabel}>Config</span>
        <NavItems items={NAV_CONFIG} />

        {isAdmin && (
          <>
            <span className={s.sectionLabel}>Administración</span>
            <NavItems items={NAV_ADMIN} />
          </>
        )}
      </nav>

      <div className={s.userRow}>
        <div className={s.avatar}>{initials}</div>
        <div className={s.userInfo}>
          <div className={s.userName}>{user?.name || 'Usuario'}</div>
          <div className={s.userRole}>{user?.role || 'HR'}</div>
        </div>
        <button className={s.logoutBtn} onClick={logout} title="Cerrar sesión">
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  )
}

