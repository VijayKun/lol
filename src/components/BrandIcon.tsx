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
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.36l4.73 6.258L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
      </svg>
    )
  }

  if (icon === 'threads') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M11.246 12.316a5.75 5.75 0 0 1-5.75-5.75v-.15c0-3.314 2.686-6 6-6h.05c3.314 0 6 2.686 6 6v.15a5.75 5.75 0 0 1-5.75 5.75h-.35a3.5 3.5 0 0 0-3.5 3.5v.35a5.75 5.75 0 0 0 5.75 5.75h.3c3.314 0 6-2.686 6-6v-.05c0-.414.336-.75.75-.75s.75.336.75.75v.05c0 4.142-3.358 7.5-7.5 7.5h-.3a7.25 7.25 0 0 1-7.25-7.25v-.35a5 5 0 0 1 5-5h.35a4.25 4.25 0 0 0 4.25-4.25v-.15c0-2.485-2.015-4.5-4.5-4.5h-.05c-2.485 0-4.5 2.015-4.5 4.5v.15a7.25 7.25 0 0 0 7.25 7.25h.35a2 2 0 1 1 0 4h-.3c-4.142 0-7.5-3.358-7.5-7.5v-.35a6.5 6.5 0 0 1 6.5-6.5h.3c4.142 0 7.5 3.358 7.5 7.5v.15c0 2.485-2.015 4.5-4.5 4.5h-.35a5.75 5.75 0 0 1-5.75-5.75v-.35z" />
      </svg>
    )
  }

  if (icon === 'pinterest') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 4.707 2.766 8.761 6.75 10.658-.096-.906-.182-2.296.038-3.29.197-.89 1.282-5.437 1.282-5.437s-.329-.658-.329-1.63c0-1.527.886-2.666 1.986-2.666.937 0 1.389.704 1.389 1.549 0 .944-.6 2.362-.911 3.672-.26 1.09.18 2.096 1.3 2.096 1.56 0 2.764-1.646 2.764-4.025 0-2.106-1.514-3.578-3.676-3.578-2.5 0-3.968 1.865-3.968 3.794 0 .753.29 1.565.65 2.003.072.088.082.166.059.256-.062.247-.202.793-.23.903-.035.137-.15.18-.28.13-.77-.31-1.25-1.29-1.25-2.094 0-1.705 1.238-3.674 3.568-3.674 1.87 0 3.328 1.336 3.328 3.102 0 1.854-1.168 3.344-2.79 3.344-.87 0-1.702-.454-1.984-.988-.429-.824-.555-2.148-.225-3.292.298-1.018 1.384-3.418 1.384-3.418s-.188.756-.54 2.822c-.276 1.62-.054 3.03.367 3.864.444.882 1.31 1.332 2.14 1.332 3.16 0 5.48-3.23 5.48-7.55C20.64 5.373 17.06 0 12 0z" />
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

  if (icon === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H17V3.6c-.3 0-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.9H7.7V13h2.69v8h3.11Z" />
      </svg>
    )
  }

  if (icon === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.25.7-1.4 1.3-1.95 1.35-.52.06-1.17.06-1.9-.12-.44-.1-1-.32-1.72-.63-3.03-1.3-5-4.35-5.16-4.55-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.37.81-.37h.58c.19 0 .44-.07.69.53.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.15.31-.29.48l-.44.48c-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.16.28.1 1.78.84 2.08.99.3.15.5.22.57.34.07.13.07.74-.17 1.42Z" />
      </svg>
    )
  }

  if (icon === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.54v16.92c0 .86.69 1.54 1.55 1.54h16.9c.86 0 1.55-.68 1.55-1.54V3.54C22 2.68 21.31 2 20.45 2ZM8.06 18.75H4.98V9.9h3.08v8.85ZM6.52 8.5a1.79 1.79 0 1 1 0-3.58 1.79 1.79 0 0 1 0 3.58Zm12.23 10.25h-3.07v-4.3c0-1.03-.02-2.36-1.43-2.36-1.44 0-1.66 1.12-1.66 2.28v4.38H9.52V9.9h2.95v1.21h.04c.41-.78 1.42-1.6 2.92-1.6 3.12 0 3.7 2.05 3.7 4.72v4.52Z" />
      </svg>
    )
  }

  if (icon === 'spotify') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" strokeWidth="1.4" />
        <path d="M6.5 9.2c4-1.1 8.4-.7 11.7 1" strokeWidth="1.7" />
        <path d="M7 12.5c3.3-.9 7-.6 9.8.9" strokeWidth="1.6" />
        <path d="M7.6 15.6c2.7-.7 5.7-.5 8 .7" strokeWidth="1.5" />
      </svg>
    )
  }

  if (icon === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M21.9 4.3 2.2 11.6c-.9.4-.9 1.6-.1 1.9l4.8 1.5 1.8 5.4c.3.9 1.4 1.1 2 .4l2.6-2.7 4.8 3.5c.8.6 1.9.2 2.1-.8l3.2-15c.2-1.1-.9-1.9-1.7-1.5ZM8.5 14.6l9.4-6.1-7.6 8.1.2 2.7-1.8-4.7Z" />
      </svg>
    )
  }

  if (icon === 'reddit') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="13" r="8.5" />
        <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
        <path d="M8.7 16.2c2 1.3 4.6 1.3 6.6 0" strokeLinecap="round" />
        <path d="m18.5 5.8 1.2-1.6" strokeLinecap="round" />
      </svg>
    )
  }

  if (icon === 'twitch') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M4 3h17v11l-5 5h-4l-3 3v-3H4V3Zm4 4v7h3V7H8Zm6 0v7h3V7h-3Z" />
      </svg>
    )
  }

  if (icon === 'dribbble') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M4.6 6.5c4 3 7 8 8 14.4M2.9 12.5c5.2-2 10.4-1 15 2.2M8.3 3.4c4 4 7 9.2 8.1 17.3" />
      </svg>
    )
  }

  if (icon === 'discord') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M19.5 5.3A17 17 0 0 0 15.4 4l-.5 1a15 15 0 0 1 3.9 1.3A13 13 0 0 0 12 5c-1.3 0-2.6.2-3.8.6A15 15 0 0 1 12 4l-.5-1A17 17 0 0 0 7.5 5.3C4.8 8.7 4 12 4.3 15.3a17 17 0 0 0 5.2 2.6l1-1.7a11 11 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 9.6 0l.4.3a11 11 0 0 1-1.7.8l1 1.7a17 17 0 0 0 5.2-2.6c.4-3.9-.6-7.2-2.2-10ZM9.3 14.2c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm5.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
      </svg>
    )
  }

  if (icon === 'paypal') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M7.5 20 9 4h6.2c3.3 0 5.2 1.6 4.7 4.4-.4 3-2.8 4.7-6.2 4.7h-2.6l-.9 6.9H7.5Zm4-7h1.8c1.6 0 2.7-.7 2.9-2 .2-1.2-.6-1.9-2.2-1.9h-1.7l-.8 3.9Z" />
      </svg>
    )
  }

  if (icon === 'roblox') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="2" transform="rotate(-12 12 12)" />
        <path d="m9.5 10 5-1.2M8.8 14l5-1.2" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }

  if (icon === 'steam') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <circle cx="15" cy="9" r="3.2" />
        <path d="M5.2 17.4c2.6-1 4.7-2.6 6.3-4.9" strokeLinecap="round" />
        <circle cx="6.6" cy="17.8" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (icon === 'patreon') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <rect x="9.2" y="6.5" width="2.6" height="11" rx="1.3" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (icon === 'email') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.8" y="5" width="18.4" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    )
  }

  if (icon === 'figma') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <circle cx="9" cy="5" r="3" />
        <circle cx="15" cy="5" r="3" />
        <circle cx="9" cy="12" r="3" />
        <circle cx="15" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="9" cy="19" r="3" />
      </svg>
    )
  }

  const monograms: Partial<Record<SocialIcon, string>> = {
    messenger: 'M',
    vimeo: 'v',
    snapchat: 'S',
    tumblr: 't',
    line: 'LINE',
    wechat: 'W',
    skype: 'S',
    soundcloud: 'S',
    behance: 'Bē',
  }
  const label = monograms[icon]
  if (label) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fontSize={label.length > 2 ? 6.5 : label.length > 1 ? 9 : 13}
          fontWeight="700"
          fill="currentColor"
          fontFamily="inherit"
        >
          {label}
        </text>
      </svg>
    )
  }

  return <LinkIcon className={className} strokeWidth={1.6} aria-hidden="true" />
}

export function SocialTile({ icon }: { icon: SocialIcon }) {
  const tileGradientId = `social-${icon}-${useId().replace(/:/g, '')}`
  if (icon === 'threads' || icon === 'pinterest') {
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
          <path d="M11.246 12.316a5.75 5.75 0 0 1-5.75-5.75v-.15c0-3.314 2.686-6 6-6h.05c3.314 0 6 2.686 6 6v.15a5.75 5.75 0 0 1-5.75 5.75h-.35a3.5 3.5 0 0 0-3.5 3.5v.35a5.75 5.75 0 0 0 5.75 5.75h.3c3.314 0 6-2.686 6-6v-.05c0-.414.336-.75.75-.75s.75.336.75.75v.05c0 4.142-3.358 7.5-7.5 7.5h-.3a7.25 7.25 0 0 1-7.25-7.25v-.35a5 5 0 0 1 5-5h.35a4.25 4.25 0 0 0 4.25-4.25v-.15c0-2.485-2.015-4.5-4.5-4.5h-.05c-2.485 0-4.5 2.015-4.5 4.5v.15a7.25 7.25 0 0 0 7.25 7.25h.35a2 2 0 1 1 0 4h-.3c-4.142 0-7.5-3.358-7.5-7.5v-.35a6.5 6.5 0 0 1 6.5-6.5h.3c4.142 0 7.5 3.358 7.5 7.5v.15c0 2.485-2.015 4.5-4.5 4.5h-.35a5.75 5.75 0 0 1-5.75-5.75v-.35z" />
        ) : (
          <path d="M12 0C5.373 0 0 5.373 0 12c0 4.707 2.766 8.761 6.75 10.658-.096-.906-.182-2.296.038-3.29.197-.89 1.282-5.437 1.282-5.437s-.329-.658-.329-1.63c0-1.527.886-2.666 1.986-2.666.937 0 1.389.704 1.389 1.549 0 .944-.6 2.362-.911 3.672-.26 1.09.18 2.096 1.3 2.096 1.56 0 2.764-1.646 2.764-4.025 0-2.106-1.514-3.578-3.676-3.578-2.5 0-3.968 1.865-3.968 3.794 0 .753.29 1.565.65 2.003.072.088.082.166.059.256-.062.247-.202.793-.23.903-.035.137-.15.18-.28.13-.77-.31-1.25-1.29-1.25-2.094 0-1.705 1.238-3.674 3.568-3.674 1.87 0 3.328 1.336 3.328 3.102 0 1.854-1.168 3.344-2.79 3.344-.87 0-1.702-.454-1.984-.988-.429-.824-.555-2.148-.225-3.292.298-1.018 1.384-3.418 1.384-3.418s-.188.756-.54 2.822c-.276 1.62-.054 3.03.367 3.864.444.882 1.31 1.332 2.14 1.332 3.16 0 5.48-3.23 5.48-7.55C20.64 5.373 17.06 0 12 0z" />
        )}
      </svg>
    )
  }

  return null
}