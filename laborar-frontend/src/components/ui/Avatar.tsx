import s from './Avatar.module.css'

interface AvatarProps {
  name?: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

export default function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const initials = name
    ? name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase()
    : '?'

  if (src) {
    return <img src={src} alt={name} className={`${s.avatar} ${s[size]}`} />
  }

  return (
    <div className={`${s.avatar} ${s[size]} ${s.initials}`}>
      {initials}
    </div>
  )
}
