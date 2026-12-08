import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../store'
import { BrandIcon } from './BrandIcon'

function displayUrl(url: string): string {
  if (url.startsWith('mailto:')) return url.slice(7)
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')
    const path = parsed.pathname === '/' ? '' : parsed.pathname
    return `${host}${path}`
  } catch {
    return url
  }
}

export function Elsewhere() {
  const { data } = useStore()
  const links = data.socials.filter(
    (social) => social.visible !== false && social.url && social.url !== 'https://',
  )

  if (links.length === 0) {
    return <p className="py-6 text-center text-[15px] text-muted">no links just yet — check back soon.</p>
  }

  return (
    <ul className="divide-y divide-line">
      {links.map((social) => (
        <li key={social.id} className="flex items-center gap-4 py-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface/60 text-ink backdrop-blur-xl">
            <BrandIcon icon={social.icon} className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] text-ink">{social.label}</span>
            <span className="block truncate text-[13px] text-muted">
              {social.mode === 'text' ? social.url : displayUrl(social.url)}
            </span>
          </span>
          {social.mode !== 'text' && (
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${social.label}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
