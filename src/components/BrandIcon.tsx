import { useId } from 'react'
import { Link as LinkIcon } from 'lucide-react'
import type { SocialIcon } from '../types'

interface BrandIconProps {
  icon: SocialIcon
  className?: string
  mono?: boolean
}

export function BrandIcon({ icon, className = 'h-5 w-5', mono = false }: BrandIconProps) {
  const gradientId = `rogor-${icon}-${useId().replace(/:/g, '')}`
  const stroke = mono ? 'currentColor' : `url(#${gradientId})`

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
        <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="5.4" stroke={stroke} strokeWidth="1.7" />
        <circle cx="12" cy="12" r="4.2" stroke={stroke} strokeWidth="1.7" />
        <circle cx="17.2" cy="6.8" r="1.2" fill={stroke} />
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

  if (icon === 'threads') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.53 2.96 8.35 7 9.79v-6.57L8.5 15h7l-1-5h-5V8h6V6.21C17.04 5.43 18.82 4 21 4v4l-3.5 2 1 5h5V12c0 3.31-2.69 6-6 6v4c4.42 0 8-3.58 8-8 0-3.58-2.33-6.61-5.5-7.47V6C18.87 5.26 20 4.15 20 3" />
      </svg>
    )
  }

  if (icon === 'pinterest') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.58 2 2 6.58 2 12c0 4.1 2.65 7.57 6.23 9.01-.09-.78-.17-2.01.04-2.92.18-.79 1.03-5.03 1.03-5.03s-.83-1.71-2.54-2.1c-.86-.35-1.8-.3-2.63-.06-.78.18-1.24.82-1.24 1.58 0 1.77 1.14 3.08 2.58 3.08.78 0 1.5-.65 1.5-1.44 0-.77-.55-2.06-1.58-2.42-.61-.31-1.25.03-1.25.68 0 .53.56.96.77 1.24.22.28.29.53.29.82-.06 3.18-3.31 4.92-6.65 5.38-.4.35-.9.7-.9 1.28 0 .95.3 1.73.75 2.14-.73.17-1.48.74-1.48 1.67 0 1.2.98 2.19 2.3 2.19.61 0 1.18-.32 1.44-.77.61 1.18 2.36 1.82 4.12 1.82 5.43 0 8-4.56 8-10.58 0-5.75-4.25-10.44-10-10.44Z" />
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

export function SocialTile({ icon }: { icon: SocialIcon }) {
  if (icon === 'threads' || icon === 'pinterest') {
    const tileGradientId = `social-${icon}-${useId().replace(/:/g, '')}`
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <defs>
          <linearGradient id={tileGradientId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#f7b23b" />
            <stop offset="0.45" stopColor="#e0477e" />
            <stop offset="1" stopColor="#8a3ab9" />
          </linearGradient>
        </defs>
        {icon === 'threads' ? (
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.53 2.96 8.35 7 9.79v-6.57L8.5 15h7l-1-5h-5V8h6V6.21C17.04 5.43 18.82 4 21 4v4l-3.5 2 1 5h5V12c0 3.31-2.69 6-6 6v4c4.42 0 8-3.58 8-8 0-3.58-2.33-6.61-5.5-7.47V6C18.87 5.26 20 4.15 20 3" />
        ) : (
          <path d="M12 2C6.58 2 2 6.58 2 12c0 4.1 2.65 7.57 6.23 9.01-.09-.78-.17-2.01.04-2.92.18-.79 1.03-5.03 1.03-5.03s-.83-1.71-2.54-2.1c-.86-.35-1.8-.3-2.63-.06-.78.18-1.24.82-1.24 1.58 0 1.77 1.14 3.08 2.58 3.08.78 0 1.5-.65 1.5-1.44 0-.77-.55-2.06-1.58-2.42-.61-.31-1.25.03-1.25.68 0 .53.56.96.77 1.24.22.28.29.53.29.82-.06 3.18-3.31 4.92-6.65 5.38-.4.35-.9.7-.9 1.28 0 .95.3 1.73.75 2.14-.73.17-1.48.74-1.48 1.67 0 1.2.98 2.19 2.3 2.19.61 0 1.18-.32 1.44-.77.61 1.18 2.36 1.82 4.12 1.82 5.43 0 8-4.56 8-10.58 0-5.75-4.25-10.44-10-10.44Z" />
        )}
      </svg>
    )
  }

  return null
}