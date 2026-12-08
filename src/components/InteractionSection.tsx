import { useState } from 'react'
import { ArrowUpRight, PenLine } from 'lucide-react'
import { useStore } from '../store'
import { cn } from '../lib/utils'
import { socialTile } from '../lib/socialTile'
import { BrandIcon } from './BrandIcon'
import { SectionLabel } from './SectionLabel'
import { ConfessionForm } from './ConfessionForm'

type Panel = 'confession' | null

export function InteractionSection() {
  const { data } = useStore()
  const [panel, setPanel] = useState<Panel>(null)

  const socialLinks = data.socials.filter(
    (social) => social.visible !== false && social.url && social.url !== 'https://',
  )
  const showSocials = data.features.elsewhere && socialLinks.length > 0
  const showConfession = data.features.confessions

  if (!showConfession && !showSocials) return null

  const close = () => setPanel(null)

  return (
    <section aria-label="Interactions" className="mt-14 sm:mt-16">
      <SectionLabel>little things</SectionLabel>

      <div className="mt-5 flex flex-col items-center gap-4 sm:mt-6">
        {showConfession && (
          <button
            type="button"
            onClick={() => setPanel('confession')}
            aria-haspopup="dialog"
            className="confess-card group relative flex min-h-[62px] w-full max-w-[430px] items-center gap-3 overflow-hidden rounded-full px-3 py-2.5 pr-4 text-left active:scale-[0.99] sm:min-h-[66px] sm:gap-3.5 sm:px-3.5 sm:pr-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-blush/25 blur-3xl transition duration-500 group-hover:scale-125 group-hover:bg-blush/40"
            />

            <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 bg-gradient-to-br from-[#f7b23b] via-[#e0477e] to-[#8a3ab9] text-bg shadow-[0_14px_30px_-12px_rgba(224,71,126,0.85)] sm:h-12 sm:w-12">
              <PenLine className="h-5 w-5" strokeWidth={1.7} />
            </span>

            <span className="relative z-10 min-w-0 flex-1">
              <span className="block truncate font-serif text-[21px] font-medium leading-none tracking-[-0.02em] text-ink sm:text-[23px]">
                confess something
              </span>
              <span className="mt-1 block text-[9.5px] uppercase tracking-[0.2em] text-muted">
                an anonymous note
              </span>
            </span>

            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-bg shadow-[0_10px_24px_-12px_rgba(53,51,47,0.9)] transition duration-300 group-hover:scale-105 group-hover:-rotate-3 sm:h-10 sm:w-10">
              <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-[18px] sm:w-[18px]" />
            </span>
          </button>
        )}

        {showSocials && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socialLinks.map((social) =>
              social.mode === 'text' ? (
                <span
                  key={social.id}
                  title={social.label}
                  className="rounded-full border border-ink/20 bg-surface/70 px-3.5 py-2 text-[12px] text-ink backdrop-blur-xl"
                >
                  {social.url}
                </span>
              ) : (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-full border border-ink/30 bg-gradient-to-br text-bg backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110 active:scale-95',
                    socialTile(social.icon),
                  )}
                >
                  <BrandIcon icon={social.icon} mono className="h-5 w-5" />
                </a>
              ),
            )}
          </div>
        )}
      </div>

      <ConfessionForm open={panel === 'confession'} onClose={close} />
    </section>
  )
}
