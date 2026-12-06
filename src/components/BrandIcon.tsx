import { useId } from 'react'
import { Link as LinkIcon, Mail } from 'lucide-react'
import type { SocialIcon } from '../types'

interface BrandIconProps {
  icon: SocialIcon
  className?: string
}

export function BrandIcon({ icon, className = 'h-4 w-4' }: BrandIconProps) {
  const gradientId = `rogor-ig-${useId().replace(/:/g, '')}`

  if (icon === 'mail') return <Mail className={className} strokeWidth={1.6} aria-hidden="true" />
  if (icon === 'link') return <LinkIcon className={className} strokeWidth={1.6} aria-hidden="true" />

  if (icon === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f7b23b" />
            <stop offset="0.45" stopColor="#e0477e" />
            <stop offset="1" stopColor="#8a3ab9" />
          </linearGradient>
        </defs>
        <rect
          x="2.4"
          y="2.4"
          width="19.2"
          height="19.2"
          rx="5.4"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.7"
        />
        <circle cx="12" cy="12" r="4.2" stroke={`url(#${gradientId})`} strokeWidth="1.7" />
        <circle cx="17.2" cy="6.8" r="1.2" fill={`url(#${gradientId})`} />
      </svg>
    )
  }

  if (icon === 'x') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M17.6 3h3.1l-6.85 7.83L22 21h-6.32l-4.95-6.47L5.06 21H1.94l7.33-8.38L2 3h6.48l4.47 5.91L17.6 3Zm-1.1 16.14h1.72L7.6 4.76H5.76l10.74 14.38Z" />
      </svg>
    )
  }

  if (icon === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M21.94 4.3 18.7 19.54c-.24 1.07-.87 1.33-1.76.83l-4.87-3.59-2.35 2.26c-.26.26-.48.48-.99.48l.35-4.95 9.02-8.15c.39-.35-.08-.54-.6-.2L6.13 13.1 1.35 11.6c-1.04-.32-1.06-1.04.22-1.54L20.2 3.16c.87-.31 1.63.2 1.74 1.14Z" />
      </svg>
    )
  }

  if (icon === 'github') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
      </svg>
    )
  }

  if (icon === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 0 0 .5 7.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-4.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    )
  }

  if (icon === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M16.5 2c.3 2.1 1.5 3.7 3.5 4.2v3c-1.28 0-2.5-.4-3.5-1v6.9c0 4.3-3 6.9-6.6 6.9C6.4 22 4 19.6 4 16.5c0-3.7 3.1-6.4 6.9-6.1v3.1c-2.1-.4-3.8 1.1-3.8 3 0 1.7 1.3 3 3 3 1.8 0 3.1-1.3 3.1-3.3V2h3.3Z" />
      </svg>
    )
  }

  return <LinkIcon className={className} strokeWidth={1.6} aria-hidden="true" />
}
