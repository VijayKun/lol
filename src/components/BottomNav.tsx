import { BookOpen, Link2, MessageCircle, Music2, Palette, Settings, User, type LucideIcon } from 'lucide-react'
import { cn } from '../lib/utils'

export type TabKey = 'profile' | 'appearance' | 'music' | 'socials' | 'stories' | 'inbox' | 'settings'

type NavItem = {
  key: TabKey
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { key: 'profile', label: 'profile', icon: User },
  { key: 'appearance', label: 'look', icon: Palette },
  { key: 'music', label: 'music', icon: Music2 },
  { key: 'socials', label: 'links', icon: Link2 },
  { key: 'stories', label: 'stories', icon: BookOpen },
  { key: 'inbox', label: 'inbox', icon: MessageCircle },
  { key: 'settings', label: 'settings', icon: Settings },
]

export function BottomNav({
  active,
  onChange,
  unread = 0,
}: {
  active: TabKey
  onChange: (tab: TabKey) => void
  unread?: number
}) {
  return (
    <nav aria-label="Dashboard sections" className="studio-nav fixed inset-x-0 bottom-0 z-40">
      <div
        className="mx-auto flex w-full max-w-2xl items-stretch justify-between px-1.5 pt-1.5"
        style={{ paddingBottom: 'calc(0.4rem + env(safe-area-inset-bottom))' }}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.key}
              className={cn(
                'flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 text-[10px] uppercase tracking-[0.08em] transition',
                isActive ? 'text-[var(--studio-accent)]' : 'text-[var(--studio-muted)] hover:text-[var(--studio-ink)]',
              )}
            >
              <span
                className="relative grid h-7 w-9 place-items-center rounded-xl transition"
                style={
                  isActive
                    ? { backgroundColor: 'color-mix(in srgb, var(--studio-accent) 14%, transparent)' }
                    : undefined
                }
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2 : 1.7} />
                {item.key === 'inbox' && unread > 0 && (
                  <span className="absolute -top-0.5 right-0.5 grid h-3.5 min-w-[14px] place-items-center rounded-full bg-[var(--studio-accent)] px-0.5 text-[9px] font-semibold text-[var(--studio-accent-ink)]">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </span>
              <span className="w-full truncate text-center">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
