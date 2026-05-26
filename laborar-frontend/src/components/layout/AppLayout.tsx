import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuthStore } from '@/store/auth.store'
import { useNotificationsStore } from '@/store/notifications.store'
import { notificacionesService } from '@/services/notificaciones.service'
import { io } from 'socket.io-client'
import s from './AppLayout.module.css'

const NOTIFICATIONS_URL = import.meta.env.VITE_NOTIFICATIONS_URL || 'http://localhost:3005'

export default function AppLayout() {
  const { user } = useAuthStore()
  const { addNotification } = useNotificationsStore()

  useEffect(() => {
    if (!user) return

    // Load initial unread notifications
    const loadNotifications = async () => {
      try {
        const response = await notificacionesService.getUnread()
        response.data.forEach((notif) => {
          addNotification({
            message: `${notif.title}: ${notif.message}`,
            type: notif.type,
          })
        })
      } catch (err) {
        console.error('Error loading notifications:', err)
      }
    }

    loadNotifications()

    // Connect to WebSocket (notifications-service, not gateway)
    const socket = io(NOTIFICATIONS_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    })

    socket.on('connect', () => {
      console.log('✅ Connected to notifications service')
      // Emit user connection event
      socket.emit('user:connect', user.id)
    })

    socket.on('notification:new', (notification: any) => {
      console.log('📬 New notification:', notification)
      addNotification({
        message: `${notification.title}: ${notification.message}`,
        type: notification.type,
      })
    })

    socket.on('notification:broadcast', (data: any) => {
      console.log('📢 Broadcast:', data)
      addNotification({
        message: data.message,
        type: data.type || 'info',
      })
    })

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from notifications')
    })

    return () => {
      socket.disconnect()
    }
  }, [user, addNotification])

  return (
    <div className={s.shell}>
      <Sidebar />
      <div className={s.content}>
        <Outlet />
      </div>
    </div>
  )
}
