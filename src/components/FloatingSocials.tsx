import { useStore } from '../store'
import { cn } from '../lib/utils'
import { socialTile } from '../lib/socialTile'
import { BrandIcon } from './BrandIcon'

export function FloatingSocials() {
  const { data } = useStore()

  const links = data.socials.filter(
    (social) => social.visible !== false && social.mode !== 'text' && social.url && social.url !== 'https://',
  )
  if (!data.features.elsewhere || links.length === 0) return null

  const chipClass =
    'group relative grid place-items-center rounded-full border border-white/30 bg-gradient-to-br text-white shadow-lg backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110 active:scale-95'

  return (
    <>
      <nav
        aria-label="Social links"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-8"
      >
        {links.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={cn(chipClass, 'h-12 w-12', socialTile(social.icon))}
          >
            <BrandIcon icon={social.icon} mono className="h-[22px] w-[22px]" />
            <span className="pointer-events-none absolute right-full mr-3 -translate-x-1 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-bg opacity-0 shadow-soft transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {social.label}
            </span>
          </a>
        ))}
      </nav>

      <nav
        aria-label="Social links"
        className="fixed inset-x-0 z-40 flex justify-center sm:hidden"
        style={{ bottom: 'calc(0.85rem + env(safe-area-inset-bottom))' }}
      >
        <div className="flex items-center gap-2.5 rounded-full border border-white/20 bg-black/30 px-3.5 py-2.5 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
          {links.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className={cn(chipClass, 'h-12 w-12 shadow-none', socialTile(social.icon))}
            >
              <BrandIcon icon={social.icon} mono className="h-[22px] w-[22px]" />
            </a>
          ))}
        </div>
      </nav>
    </>
  )
}
