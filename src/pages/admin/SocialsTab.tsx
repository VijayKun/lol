import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { SocialIcon } from '../../types'
import { BrandIcon } from '../../components/BrandIcon'
import { AdminCard } from './fields'

const ICONS: SocialIcon[] = ['instagram', 'x', 'telegram', 'mail', 'github', 'tiktok', 'youtube', 'link']

export function SocialsTab() {
  const { data, addSocial, updateSocial, removeSocial, moveSocial } = useStore()

  return (
    <AdminCard
      title="social links"
      description="these appear as floating icons — right side on desktop, a soft bar on mobile."
      action={
        <button type="button" onClick={addSocial} className="btn-ghost">
          <Plus className="h-3.5 w-3.5" />
          add
        </button>
      }
    >
      {data.socials.length === 0 && (
        <p className="py-4 text-center text-[12.5px] text-muted">no links yet. add one above.</p>
      )}

      {data.socials.map((social, index) => (
        <div key={social.id} className="rounded-[14px] border border-line bg-bg p-3.5">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink">
              <BrandIcon icon={social.icon} className="h-4 w-4" />
            </span>

            <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
              <input
                className="field"
                value={social.label}
                onChange={(event) => updateSocial(social.id, { label: event.target.value })}
                placeholder="Label"
                maxLength={40}
                aria-label="Label"
              />
              <select
                className="field appearance-none"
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
            </div>

            <div className="flex shrink-0 items-center gap-0.5">
              <button
                type="button"
                onClick={() => moveSocial(social.id, -1)}
                disabled={index === 0}
                aria-label="Move up"
                className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSocial(social.id, 1)}
                disabled={index === data.socials.length - 1}
                aria-label="Move down"
                className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => removeSocial(social.id)}
                aria-label="Remove link"
                className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <input
            className="field mt-2 w-full text-[12px]"
            value={social.url}
            onChange={(event) => updateSocial(social.id, { url: event.target.value })}
            placeholder="https://example.com/you"
            aria-label="URL"
          />
        </div>
      ))}
    </AdminCard>
  )
}
