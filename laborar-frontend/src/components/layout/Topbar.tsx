import { Menu, Moon, Sun, Search, Bell } from 'lucide-react'
import { useThemeStore } from '@/store/theme.store'
import { useNotificationsStore } from '@/store/notifications.store'
import s from './Topbar.module.css'

interface TopbarProps {
  title: string
  subtitle?: string
  action?: { label: string; onClick: () => void }
}

export default function Topbar({ title, subtitle, action }: TopbarProps) {
  const { theme, toggleTheme } = useThemeStore()
  const { unreadCount } = useNotificationsStore()

  return (
    <div className={s.topbar}>
      <div className={s.left}>
        <button className={s.menuToggle}>
          <Menu size={20} />
        </button>
        <div>
          <h1 className={s.title}>{title}</h1>
          {subtitle && <p className={s.subtitle}>{subtitle}</p>}
        </div>
      </div>

      <div className={s.right}>
        <div className={s.searchWrapper}>
          <Search size={16} />
          <input type="text" placeholder="Buscar..." className={s.search} />
        </div>

        <button className={s.iconBtn} onClick={toggleTheme} title="Cambiar tema">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className={s.notifBtn}>
          <Bell size={18} />
          {unreadCount > 0 && <span className={s.notifDot}>{unreadCount}</span>}
        </button>

        {action && (
          <button className={s.actionBtn} onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>
    </div>
  )
}
