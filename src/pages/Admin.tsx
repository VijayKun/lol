import { useEffect, useState, type FormEvent } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { ProfileTab } from './admin/ProfileTab'
import { AppearanceTab } from './admin/AppearanceTab'
import { SocialsTab } from './admin/SocialsTab'
import { InboxTab } from './admin/InboxTab'
import { SettingsTab } from './admin/SettingsTab'
import { TemplatesTab } from './admin/TemplatesTab'
import { BottomNav, type TabKey } from '../components/BottomNav'
import { Navbar } from '../components/Navbar'
import { useStore } from '../store'
import { LogoMark } from '../components/Logo'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'askmefuck'
const SESSION_KEY = 'rogor.admin'

const TAB_POSITIONS: Partial<Record<TabKey, number>> = {
  inbox: 1,
  socials: 2,
  appearance: 3,
  templates: 4,
  settings: 5,
}

const TAB_META: Record<TabKey, { title: string; description: string }> = {
  profile: { title: 'your profile', description: 'the face and words people see first.' },
  appearance: { title: 'appearance', description: 'colors, motion, and the song that plays.' },
  socials: { title: 'elsewhere', description: 'the places you live online, in your order.' },
  inbox: { title: 'inbox', description: 'notes and stories people left behind.' },
  templates: { title: 'templates', description: 'ready-made profile designs to apply instantly.' },
  settings: { title: 'settings', description: 'the quiet controls behind the scenes.' },
}

const DEFAULT_TAB: TabKey = 'inbox'

function readTabFromHash(): TabKey {
  const hash = window.location.hash.replace('#/', '')
  const validTabs: TabKey[] = ['inbox', 'socials', 'appearance', 'templates', 'settings', 'profile']
  return validTabs.includes(hash as TabKey) ? (hash as TabKey) : DEFAULT_TAB
}

function writeTabToHash(tab: TabKey) {
  const newHash = `#/${tab}`
  if (window.location.hash !== newHash) {
    history.replaceState(null, '', newHash)
  }
}

function AuthGate({ onUnlock }: { onUnlock: () => void }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [visible, setVisible] = useState(false)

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
    <div className="studio grid min-h-svh place-items-center overflow-hidden px-4 py-10">
      <div className="relative w-full max-w-[420px] animate-rise">
        <div className="mb-6 text-center">
          <LogoMark size={56} className="mx-auto text-[var(--studio-accent)] drop-shadow-[0_12px_32px_rgba(0,113,227,0.35)]" />
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1 text-[9px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--studio-switch)]" />
            private studio
          </div>
          <h1 className="studio-display studio-title mt-4 text-[40px] leading-[1.05] text-[var(--studio-ink)] sm:text-[46px]">
            studio<span className="text-[var(--studio-accent)]">.rogor</span>
          </h1>
          <p className="mt-2 text-[13px] text-[var(--studio-muted)]">a small door, just for you.</p>
        </div>

        <form onSubmit={submit} className="studio-card rounded-[24px] p-5 sm:p-6">
          <label className="mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--studio-muted)]">
            password
          </label>
          <div className="relative">
            <input
              type={visible ? 'text' : 'password'}
              value={value}
              onChange={(event) => {
                setValue(event.target.value)
                setError(false)
              }}
              placeholder="enter your password"
              autoFocus
              aria-label="Password"
              className="field pr-11"
            />
            <button
              type="button"
              onClick={() => setVisible((current) => !current)}
              aria-label={visible ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)]"
            >
              {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          {error && (
            <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[var(--studio-danger)]">
              <AlertTriangle className="h-3.5 w-3.5" />
              not quite. try again.
            </p>
          )}

          <button type="submit" className="btn-primary mt-4 w-full">
            unlock
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="#/"
            className="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 text-[12px] text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            back to the site
          </a>
        </form>

        <p className="mt-4 text-center text-[10px] text-[var(--studio-muted)]">
          only you hold this key
        </p>
      </div>
    </div>
  )
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { data } = useStore()
  const [tab, setTab] = useState<TabKey>(() => readTabFromHash())
  const meta = TAB_META[tab]
  const position = TAB_POSITIONS[tab]
  const unread = data.messages.length + data.confessions.length

  useEffect(() => {
    writeTabToHash(tab)
  }, [tab])

  useEffect(() => {
    const onHashChange = () => {
      const newTab = readTabFromHash()
      setTab(newTab)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const handleTabChange = (newTab: TabKey) => {
    setTab(newTab)
  }

  return (
    <div className="studio relative min-h-svh overflow-x-hidden bg-[var(--studio-bg)] text-[var(--studio-ink)]">
      <Navbar
        onTabChange={handleTabChange}
        onLogout={onLogout}
        profilePicture={data.profile.avatarUrl || undefined}
        initials={data.profile.name?.charAt(0)}
      />

      <main
        className={`mx-auto w-full max-w-3xl px-4 pb-32 sm:px-6 ${
          tab === 'socials' ? 'pt-16 sm:pt-20' : 'pt-20 sm:pt-24'
        }`}
      >
        {tab !== 'socials' && (
          <header className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--studio-muted)]">
                studio / {tab}
              </p>
              <h1 className="studio-display studio-title mt-1 text-[32px] leading-[1.05] text-[var(--studio-ink)] sm:text-[42px]">
                {meta.title}
              </h1>
              <p className="mt-2 max-w-[52ch] text-[12px] text-[var(--studio-muted)] sm:text-[13px]">
                {meta.description}
              </p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--studio-muted)] sm:block">
              {position ? `${String(position).padStart(2, '0')} / 05` : 'menu'}
            </span>
          </header>
        )}

        <div key={tab} className="animate-rise">
          {tab === 'profile' && <ProfileTab />}
          {tab === 'appearance' && <AppearanceTab onOpenTemplates={() => handleTabChange('templates')} />}
          {tab === 'socials' && <SocialsTab />}
          {tab === 'inbox' && <InboxTab />}
          {tab === 'templates' && <TemplatesTab />}
          {tab === 'settings' && <SettingsTab />}
        </div>
      </main>

      <BottomNav active={tab} onChange={handleTabChange} unread={unread} />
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

  const logout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY)
    } catch {
      void 0
    }
    setUnlocked(false)
  }

  return unlocked ? <Dashboard onLogout={logout} /> : <AuthGate onUnlock={unlock} />
}
