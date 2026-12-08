import { Eye, Link2, LayoutGrid, MessageCircle, Palette, Settings } from 'lucide-react'
import { cn } from '../lib/utils'

export type TabKey = 'profile' | 'appearance' | 'socials' | 'inbox' | 'settings' | 'templates'

type NavItem = {
  key: Exclude<TabKey, 'profile'>
  label: string
  icon: typeof MessageCircle
}

const LEFT_ITEMS: NavItem[] = [
  { key: 'inbox', label: 'inbox', icon: MessageCircle },
  { key: 'socials', label: 'links', icon: Link2 },
]

const RIGHT_ITEMS: NavItem[] = [
  { key: 'appearance', label: 'customize', icon: Palette },
  { key: 'templates', label: 'templates', icon: LayoutGrid },
  { key: 'settings', label: 'settings', icon: Settings },
]

function NavButton({
  item,
  active,
  unread,
  onClick,
}: {
  item: NavItem
  active: boolean
  unread: number
  onClick: () => void
}) {
  const Icon = item.icon
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      aria-label={item.key}
      className={cn(
        'flex min-h-[52px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 text-[10px] uppercase tracking-[0.08em] transition',
        active ? 'text-[var(--studio-accent)]' : 'text-[var(--studio-muted)] hover:text-[var(--studio-ink)]',
      )}
    >
      <span
        className="relative grid h-7 w-9 place-items-center rounded-xl transition"
        style={
          active
            ? { backgroundColor: 'color-mix(in srgb, var(--studio-accent) 14%, transparent)' }
            : undefined
        }
      >
        <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2 : 1.7} />
        {item.key === 'inbox' && unread > 0 && (
          <span className="absolute -top-0.5 right-0.5 grid h-3.5 min-w-[14px] place-items-center rounded-full bg-[var(--studio-accent)] px-0.5 text-[9px] font-semibold text-[var(--studio-accent-ink)]">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </span>
      <span className="w-full truncate text-center">{item.label}</span>
    </button>
  )
}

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
        className="mx-auto grid w-full max-w-lg grid-cols-[1fr_1fr_auto_1fr_1fr] items-end gap-0.5 px-2 pt-1.5"
        style={{ paddingBottom: 'calc(0.4rem + env(safe-area-inset-bottom))' }}
      >
        {LEFT_ITEMS.map((item) => (
          <NavButton
            key={item.key}
            item={item}
            active={active === item.key}
            unread={unread}
            onClick={() => onChange(item.key)}
          />
        ))}

        <div className="flex flex-col items-center justify-end">
          <a
            href="#/"
            aria-label="Preview the public site"
            className="-mt-7 grid h-14 w-14 place-items-center rounded-full border-[3px] border-[var(--studio-bg)] bg-[var(--studio-preview)] text-[var(--studio-preview-ink)] transition hover:scale-105 active:scale-95"
            style={{ boxShadow: '0 10px 24px -8px color-mix(in srgb, var(--studio-preview) 70%, transparent)' }}
          >
            <Eye className="h-6 w-6" strokeWidth={1.8} />
          </a>
          <span className="mt-1 text-[10px] uppercase tracking-[0.08em] text-[var(--studio-muted)]">
            preview
          </span>
        </div>

        {RIGHT_ITEMS.map((item) => (
          <NavButton
            key={item.key}
            item={item}
            active={active === item.key}
            unread={unread}
            onClick={() => onChange(item.key)}
          />
        ))}
      </div>
    </nav>
  )
}
