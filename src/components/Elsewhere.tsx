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
    return <p className="py-6 text-center text-[15px] text-muted">no links just yet — check back soon.</p>
  }

  return (
    <ul className="divide-y divide-line">
      {links.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 py-4"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface/60 text-ink backdrop-blur-xl">
              <BrandIcon icon={social.icon} className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] text-ink">{social.label}</span>
              <span className="block truncate text-[13px] text-muted">{displayUrl(social.url)}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
          </a>
        </li>
      ))}
    </ul>
  )
}
