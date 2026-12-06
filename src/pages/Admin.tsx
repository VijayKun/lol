import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Inbox, Lock, Music2, Palette, Power, Upload, User } from 'lucide-react'
import { ProfileTab } from './admin/ProfileTab'
import { AppearanceTab } from './admin/AppearanceTab'
import { MusicTab } from './admin/MusicTab'
import { SocialsTab } from './admin/SocialsTab'
import { StoriesTab } from './admin/StoriesTab'
import { InboxTab } from './admin/InboxTab'
import { SettingsTab } from './admin/SettingsTab'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'rogor'
const SESSION_KEY = 'rogor.admin'

type TabKey = 'profile' | 'appearance' | 'music' | 'socials' | 'stories' | 'inbox' | 'settings'

const TABS = [
  { key: 'profile', label: 'profile', icon: User },
  { key: 'appearance', label: 'appearance', icon: Palette },
  { key: 'music', label: 'music', icon: Music2 },
  { key: 'socials', label: 'links', icon: ArrowUpRight },
  { key: 'stories', label: 'stories', icon: Upload },
  { key: 'inbox', label: 'inbox', icon: Inbox },
  { key: 'settings', label: 'settings', icon: Lock },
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
    <div className="grid min-h-svh place-items-center bg-bg px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-[380px] animate-rise rounded-[22px] border border-line bg-surface-2 p-7 shadow-soft"
      >
        <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-bg text-ink">
          <Lock className="h-4 w-4" />
        </div>
        <h1 className="mt-5 text-center font-serif text-[28px] leading-none text-ink">studio</h1>
        <p className="mt-1.5 text-center text-[12px] text-muted">a small door, just for you.</p>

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

        {error && <p className="mt-2 text-center text-[11.5px] text-[#b4574a]">not quite. try again.</p>}

        <button type="submit" className="btn-primary mt-3 w-full">
          unlock
        </button>
        <a
          href="#/"
          className="mt-4 block text-center text-[10.5px] uppercase tracking-[0.18em] text-muted transition hover:text-ink"
        >
          back to the site
        </a>
      </form>
    </div>
  )
}

function Dashboard({ onLock }: { onLock: () => void }) {
  const [tab, setTab] = useState<TabKey>('profile')

  return (
    <div className="min-h-svh bg-bg">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#/"
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            site
          </a>
          <span className="font-serif text-[18px] leading-none text-ink">
            studio<span className="text-muted">.rogor</span>
          </span>
          <button
            type="button"
            onClick={onLock}
            className="inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] text-muted transition hover:text-ink"
          >
            <Power className="h-3.5 w-3.5" />
            lock
          </button>
        </div>

        <nav className="no-scrollbar mx-auto flex max-w-3xl gap-1.5 overflow-x-auto px-4 pb-2.5 sm:px-6">
          {TABS.map((entry) => {
            const Icon = entry.icon
            const active = tab === entry.key
            return (
              <button
                key={entry.key}
                type="button"
                onClick={() => setTab(entry.key)}
                className={[
                  'inline-flex min-h-10 shrink-0 touch-manipulation items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] transition active:scale-95',
                  active
                    ? 'border-ink bg-accent text-accent-ink'
                    : 'border-line text-muted hover:border-line-strong hover:text-ink',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5" />
                {entry.label}
              </button>
            )
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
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
