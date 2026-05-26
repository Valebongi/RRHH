import { io, Socket } from 'socket.io-client'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export interface Notificacion {
  id: number
  user_id: number
  type: 'info' | 'warning' | 'error' | 'success'
  title: string
  message: string
  data?: Record<string, any>
  read: boolean
  read_at?: string
  created_at: string
  updated_at: string
}

class NotificationService {
  private socket: Socket | null = null
  private listeners: Record<string, Function[]> = {}

  connect(userId: number) {
    this.socket = io(API_URL, {
      auth: { userId },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    })

    this.socket.on('connection:success', (data) => {
      console.log('✅ Connected to notifications', data)
      this.emit('connected', data)
    })

    this.socket.on('notification:new', (notification: Notificacion) => {
      this.emit('notification', notification)
    })

    this.socket.on('notification:broadcast', (data) => {
      this.emit('broadcast', data)
    })

    this.socket.on('disconnect', () => {
      console.log('❌ Disconnected from notifications')
      this.emit('disconnected', {})
    })
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)
  }

  off(event: string, callback: Function) {
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback)
    }
  }

  private emit(event: string, data: any) {
    if (this.listeners[event]) {
      this.listeners[event].forEach((callback) => callback(data))
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false
  }
}

export const notificationService = new NotificationService()
