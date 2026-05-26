import s from './Toast.module.css'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useNotificationsStore } from '@/store/notifications.store'

export default function Toast() {
  const { notifications, dismiss } = useNotificationsStore()

  if (notifications.length === 0) return null

  return createPortal(
    <div className={s.container}>
      {notifications.map((notif) => (
        <div key={notif.id} className={`${s.toast} ${s[notif.type]}`}>
          <span>{notif.message}</span>
          <button onClick={() => dismiss(notif.id)} className={s.closeBtn}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>,
    document.body
  )
}
