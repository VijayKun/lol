import { useState } from 'react'
import { ChevronDown, ChevronUp, ExternalLink, Link2, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { SocialIcon } from '../../types'
import { iconFromUrl, socialTile } from '../../lib/socialTile'
import { BrandIcon } from '../../components/BrandIcon'
import { AdminCard, EmptyState, StatTile } from './fields'

const ICONS: SocialIcon[] = [
  'instagram', 'x', 'threads', 'facebook', 'messenger', 'whatsapp',
  'line', 'wechat', 'telegram', 'pinterest', 'tiktok', 'youtube',
  'spotify', 'vimeo', 'snapchat', 'tumblr', 'twitch', 'skype',
  'reddit', 'dribbble', 'linkedin', 'soundcloud', 'behance', 'github', 'link',
]

export function SocialsTab() {
  const { data, addSocial, updateSocial, removeSocial, moveSocial } = useStore()
  const [pickerFor, setPickerFor] = useState<string | null>(null)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2">
        <StatTile label="links" value={data.socials.length} icon={Link2} />
        <StatTile label="platforms" value={new Set(data.socials.map((social) => social.icon)).size} icon={Link2} />
      </div>

      <AdminCard
        icon={Link2}
        kicker="elsewhere"
        title="social links"
        description="floating icons on desktop, a soft bar on mobile."
        action={
          <button type="button" onClick={addSocial} className="btn-ghost min-h-10">
            <Plus className="h-4 w-4" />
            add link
          </button>
        }
      >
        {data.socials.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-2.5">
            <span className="mr-1 text-[9px] uppercase tracking-[0.16em] text-[var(--studio-muted)]">
              as it appears
            </span>
            {data.socials.map((social) => (
              <span
                key={social.id}
                title={social.label || social.icon}
                className={`grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br text-white ${socialTile(social.icon)}`}
              >
                <BrandIcon icon={social.icon} mono className="h-4 w-4" />
              </span>
            ))}
          </div>
        )}

        {data.socials.length === 0 ? (
          <EmptyState icon={Link2} title="no links yet" hint="Add one above and it will appear on the public page." />
        ) : (
          <div className="studio-inset">
            {data.socials.map((social, index) => {
              const expanded = pickerFor === social.id
              const canOpen = /^https?:\/\//.test(social.url)
              return (
                <div key={social.id} className="studio-row">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-[13px] border border-[var(--studio-line)] bg-gradient-to-br text-white ${socialTile(social.icon)}`}
                    >
                      <BrandIcon icon={social.icon} mono className="h-5 w-5" />
                    </span>
                    <input
                      className="field min-w-0 flex-1"
                      value={social.label}
                      onChange={(event) => updateSocial(social.id, { label: event.target.value })}
                      placeholder="Label"
                      maxLength={40}
                      aria-label="Label"
                    />
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveSocial(social.id, -1)}
                        disabled={index === 0}
                        aria-label="Move up"
                        className="grid h-8 w-8 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)] disabled:opacity-30"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSocial(social.id, 1)}
                        disabled={index === data.socials.length - 1}
                        aria-label="Move down"
                        className="grid h-8 w-8 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)] disabled:opacity-30"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      {canOpen && (
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${social.label || 'link'}`}
                          className="grid h-8 w-8 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-accent)]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => removeSocial(social.id)}
                        aria-label="Remove link"
                        className="grid h-8 w-8 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPickerFor(expanded ? null : social.id)}
                      aria-expanded={expanded}
                      title={`icon: ${social.icon} · tap to change`}
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-gradient-to-br text-white transition hover:scale-105 ${socialTile(social.icon)}`}
                    >
                      <BrandIcon icon={social.icon} mono className="h-5 w-5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <input
                        className="field"
                        value={social.url}
                        onChange={(event) => {
                          const url = event.target.value
                          const detected = iconFromUrl(url)
                          updateSocial(social.id, detected === 'link' ? { url } : { url, icon: detected })
                        }}
                        placeholder="https://instagram.com/you"
                        aria-label="URL"
                      />
                      <p className="mt-1 text-[10px] text-[var(--studio-muted)]">
                        logo follows the link automatically · tap the tile to override
                      </p>
                    </div>
                  </div>

                  {expanded && (
                    <div className="mt-2 grid grid-cols-8 gap-1 rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] p-2 sm:grid-cols-12">
                      {ICONS.map((icon) => (
                        <button
                          key={icon}
                          type="button"
                          onClick={() => {
                            updateSocial(social.id, { icon })
                            setPickerFor(null)
                          }}
                          aria-label={`Use ${icon}`}
                          title={icon}
                          className={`grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br text-white transition hover:scale-105 ${socialTile(icon)} ${social.icon === icon ? 'ring-2 ring-[var(--studio-accent)] ring-offset-1 ring-offset-[var(--studio-bg)]' : ''}`}
                        >
                          <BrandIcon icon={icon} mono className="h-4 w-4" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </AdminCard>
    </div>
  )
}
