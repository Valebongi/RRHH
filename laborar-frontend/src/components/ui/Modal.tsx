import { X } from 'lucide-react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import s from './Modal.module.css'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export default function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className={s.overlay} onClick={onClose}>
      <div className={`${s.box} ${s[size]}`} onClick={(e) => e.stopPropagation()}>
        {title && (
          <div className={s.header}>
            <h3 className={s.title}>{title}</h3>
            <button className={s.closeBtn} onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        )}
        <div className={s.body}>{children}</div>
      </div>
    </div>,
    document.body
  )
}
