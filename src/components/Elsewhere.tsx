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
  const links = data.socials.filter((social) => social.url && social.url !== 'https://')

  if (links.length === 0) {
    return <p className="py-6 text-center text-[13px] text-muted">no links just yet — check back soon.</p>
  }

  return (
    <ul className="divide-y divide-line">
      {links.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 py-3.5"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-bg text-ink">
              <BrandIcon icon={social.icon} className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] text-ink">{social.label}</span>
              <span className="block truncate text-[11.5px] text-muted">{displayUrl(social.url)}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </a>
        </li>
      ))}
    </ul>
  )
}
