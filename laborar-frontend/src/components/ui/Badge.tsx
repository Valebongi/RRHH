import s from './Badge.module.css'

interface BadgeProps {
  label: string
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
}

export default function Badge({ label, variant = 'default' }: BadgeProps) {
  return <span className={`${s.badge} ${s[variant]}`}>{label}</span>
}
