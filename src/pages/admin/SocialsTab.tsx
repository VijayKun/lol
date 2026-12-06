import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { SocialIcon } from '../../types'
import { cn } from '../../lib/utils'
import { socialTile } from '../../lib/socialTile'
import { BrandIcon } from '../../components/BrandIcon'
import { AdminCard } from './fields'

const ICONS: SocialIcon[] = ['instagram', 'x', 'threads', 'pinterest', 'github', 'tiktok', 'youtube', 'link']

export function SocialsTab() {
  const { data, addSocial, updateSocial, removeSocial, moveSocial } = useStore()

  return (
    <AdminCard
      title="social links"
      description="these appear as floating icons — right side on desktop, a soft bar on mobile."
action={
        <button type="button" onClick={addSocial} className="btn-ghost w-full sm:w-auto min-h-[44px] text-[14px] sm:text-[13px]">
          <Plus className="h-4 w-4" />
          add
        </button>
      }
    >
      {data.socials.length === 0 && (
        <p className="py-4 text-center text-[14px] text-muted">no links yet. add one above.</p>
      )}

{data.socials.map((social, index) => (
        <div key={social.id} className="rounded-[18px] border border-line bg-bg p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/30 bg-gradient-to-br text-bg',
                socialTile(social.icon),
              )}
            >
              <BrandIcon icon={social.icon} mono className="h-5 w-5" />
            </span>

            <input
              className="field min-w-0 flex-1 text-base sm:text-sm"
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
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => moveSocial(social.id, 1)}
                disabled={index === data.socials.length - 1}
                aria-label="Move down"
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => removeSocial(social.id)}
                aria-label="Remove link"
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <select
              className="field appearance-none text-base sm:text-sm"
              value={social.icon}
              onChange={(event) => updateSocial(social.id, { icon: event.target.value as SocialIcon })}
              aria-label="Icon"
            >
              {ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
            <input
              className="field w-full text-base sm:text-sm"
              value={social.url}
              onChange={(event) => updateSocial(social.id, { url: event.target.value })}
              placeholder="https://example.com/you"
              aria-label="URL"
            />
          </div>
        </div>
      ))}
    </AdminCard>
  )
}
