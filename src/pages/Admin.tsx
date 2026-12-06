import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Inbox, Menu, Music2, Palette, Settings, Upload, User } from 'lucide-react'
import { ProfileTab } from './admin/ProfileTab'
import { AppearanceTab } from './admin/AppearanceTab'
import { MusicTab } from './admin/MusicTab'
import { SocialsTab } from './admin/SocialsTab'
import { StoriesTab } from './admin/StoriesTab'
import { InboxTab } from './admin/InboxTab'
import { SettingsTab } from './admin/SettingsTab'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'askmefuck'
const SESSION_KEY = 'rogor.admin'

type TabKey = 'profile' | 'appearance' | 'music' | 'socials' | 'stories' | 'inbox' | 'settings'

const TABS = [
  { key: 'profile', label: 'profile', icon: User },
  { key: 'appearance', label: 'appearance', icon: Palette },
  { key: 'music', label: 'music', icon: Music2 },
  { key: 'socials', label: 'links', icon: ArrowUpRight },
  { key: 'stories', label: 'stories', icon: Upload },
  { key: 'inbox', label: 'inbox', icon: Inbox },
  { key: 'settings', label: 'settings', icon: Settings },
] as const

function AuthGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (value === ADMIN_PASSWORD) {
      onUnlock()
      return
    }
    setError(true)
    setValue('')
  }

  return (
    <div className="studio grid min-h-svh place-items-center px-4 py-10">
      <form
        onSubmit={submit}
        className="studio-card w-full max-w-[430px] animate-rise rounded-[16px] sm:rounded-[30px] p-5 sm:p-7"
      >
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] text-[var(--studio-ink)]">
          <Check className="h-6 w-6" strokeWidth={1.7} />
        </div>
        <p className="studio-display mt-5 text-center text-[38px] leading-[0.9] text-[var(--studio-ink)] sm:text-[48px]">
          dashboard<span className="text-[var(--studio-accent)]">.rogor</span>
        </p>
        <p className="mt-3 text-center text-[13px] text-[var(--studio-muted)]">a small door, just for you.</p>

        <input
          type="password"
          value={value}
          onChange={(event) => {
            setValue(event.target.value)
            setError(false)
          }}
          placeholder="password"
          autoFocus
          aria-label="Password"
          className="field mt-5 text-center"
        />

        {error && (
          <p className="mt-2 text-center text-[13px] text-[var(--studio-muted)]">not quite. try again.</p>
        )}

        <button type="submit" className="btn-primary mt-3 w-full">
          unlock
        </button>
        <a
          href="#/"
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center text-[12px] uppercase tracking-[0.16em] text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]"
        >
          back to the site
        </a>
      </form>
    </div>
  )
}

function MobileMenu({ open, onClose, tab, setTab }: { 
  open: boolean
  onClose: () => void
  tab: TabKey
  setTab: (tab: TabKey) => void
}) {
  if (!open) return null
  
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-y-0 left-0 z-50 w-64 bg-studio-panel shadow-xl transform transition-transform duration-300 ease-out translate-x-0"
        aria-hidden={!open}
      >
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] text-[var(--studio-ink)]"
            aria-label="Close menu"
          >
            <Check className="h-4 w-4" />
          </button>
          <nav className="mt-16 px-4 space-y-2">
            {TABS.map((entry) => {
              const Icon = entry.icon
              const active = tab === entry.key
              return (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => {
                    setTab(entry.key)
                    onClose()
                  }}
                  data-active={active}
                  aria-pressed={active}
                  className="flex w-full items-center gap-3 rounded-[12px] border px-4 py-3 text-left transition"
                  style={{
                    backgroundColor: active ? 'var(--studio-accent)' : 'var(--studio-panel)',
                    borderColor: 'var(--studio-line)',
                    color: active ? 'var(--studio-accent-ink)' : 'var(--studio-ink)',
                  }}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-[15px]">{entry.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </>
  )
}

function Dashboard({ onLock }: { onLock: () => void }) {
  const [tab, setTab] = useState<TabKey>('profile')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="studio min-h-svh">
      <header className="sticky top-0 z-20 border-b bg-studio-panel/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="sm:hidden inline-flex h-10 w-10 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] text-[var(--studio-ink)]"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="#/"
            aria-label="Back to the site"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-[12px] uppercase tracking-[0.1em]">site</span>
          </a>

          <span className="text-[22px] font-medium text-[var(--studio-ink)] sm:text-[26px]">
            dashboard<span className="text-[var(--studio-accent)]">.</span>rogor
          </span>

          <button type="button" onClick={onLock} aria-label="Save and Exit" className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[var(--studio-ink)] transition hover:text-[var(--studio-ink)]">
            <Check className="h-4 w-4" />
            <span className="text-[12px] uppercase tracking-[0.1em]">save</span>
          </button>
        </div>

        <nav className="mx-auto flex gap-1 overflow-x-auto px-4 pb-2 sm:flex sm:gap-2 sm:px-6">
          {TABS.map((entry) => {
            const Icon = entry.icon
            const active = tab === entry.key
            return (
              <button
                key={entry.key}
                type="button"
                onClick={() => setTab(entry.key)}
                data-active={active}
                aria-pressed={active}
                className="flex flex-col items-center gap-0.5 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] transition"
                style={{
                  backgroundColor: active ? 'var(--studio-accent)' : 'var(--studio-panel)',
                  borderColor: 'var(--studio-line)',
                  color: active ? 'var(--studio-accent-ink)' : 'var(--studio-ink)',
                }}
              >
                <Icon className="h-4 w-4" />
                <span>{entry.label}</span>
              </button>
            )
          })}
        </nav>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        tab={tab}
        setTab={setTab}
      />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-5 sm:px-6 sm:py-8">
        {tab === 'profile' && <ProfileTab />}
        {tab === 'appearance' && <AppearanceTab />}
        {tab === 'music' && <MusicTab />}
        {tab === 'socials' && <SocialsTab />}
        {tab === 'stories' && <StoriesTab />}
        {tab === 'inbox' && <InboxTab />}
        {tab === 'settings' && <SettingsTab />}
      </main>
    </div>
  )
}

export function Admin() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'ok'
    } catch {
      return false
    }
  })

  const unlock = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, 'ok')
    } catch {
      void 0
    }
    setUnlocked(true)
  }

  const lock = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      void 0
    }
    setUnlocked(false)
  }

  return unlocked ? <Dashboard onLock={lock} /> : <AuthGate onUnlock={unlock} />
}