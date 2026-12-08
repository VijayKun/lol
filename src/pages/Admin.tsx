import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { ProfileTab } from './admin/ProfileTab'
import { AppearanceTab } from './admin/AppearanceTab'
import { MusicTab } from './admin/MusicTab'
import { SocialsTab } from './admin/SocialsTab'
import { StoriesTab } from './admin/StoriesTab'
import { InboxTab } from './admin/InboxTab'
import { SettingsTab } from './admin/SettingsTab'
import { BottomNav, type TabKey } from '../components/BottomNav'
import { Navbar } from '../components/Navbar'
import { useStore } from '../store'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'askmefuck'
const SESSION_KEY = 'rogor.admin'

const TAB_ORDER: TabKey[] = ['profile', 'appearance', 'music', 'socials', 'stories', 'inbox', 'settings']

const TAB_META: Record<TabKey, { title: string; description: string }> = {
  profile: { title: 'your profile', description: 'the face and words people see first.' },
  appearance: { title: 'appearance', description: 'colors, motion and the space around you.' },
  music: { title: 'music', description: 'the song that starts when someone arrives.' },
  socials: { title: 'elsewhere', description: 'the places you live online, in your order.' },
  stories: { title: 'stories', description: 'small moments, arranged exactly how you want them.' },
  inbox: { title: 'inbox', description: 'notes people left when you were not looking.' },
  settings: { title: 'settings', description: 'the quiet controls behind the scenes.' },
}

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
          <p className="mt-2 text-center text-[13px] text-[var(--studio-danger)]">not quite. try again.</p>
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

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const { data } = useStore()
  const [tab, setTab] = useState<TabKey>('profile')
  const meta = TAB_META[tab]
  const position = TAB_ORDER.indexOf(tab) + 1
  const unread = data.messages.length + data.confessions.length

  return (
    <div className="studio relative min-h-svh overflow-x-hidden bg-[var(--studio-bg)] text-[var(--studio-ink)]">
      <Navbar
        activeTab={tab}
        onTabChange={setTab}
        onLogout={onLogout}
        profilePicture={data.profile.avatarUrl || undefined}
        initials={data.profile.name?.charAt(0)}
      />

      <main className="mx-auto w-full max-w-3xl px-4 pt-20 pb-32 sm:px-6 sm:pt-24">
        <header className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--studio-muted)]">
              studio / {tab}
            </p>
            <h1 className="studio-display mt-1 text-[32px] leading-[0.95] text-[var(--studio-ink)] sm:text-[42px]">
              {meta.title}
            </h1>
            <p className="mt-2 max-w-[52ch] text-[12px] text-[var(--studio-muted)] sm:text-[13px]">
              {meta.description}
            </p>
          </div>
          <span className="hidden shrink-0 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--studio-muted)] sm:block">
            {String(position).padStart(2, '0')} / {String(TAB_ORDER.length).padStart(2, '0')}
          </span>
        </header>

        <div key={tab} className="animate-rise">
          {tab === 'profile' && <ProfileTab />}
          {tab === 'appearance' && <AppearanceTab />}
          {tab === 'music' && <MusicTab />}
          {tab === 'socials' && <SocialsTab />}
          {tab === 'stories' && <StoriesTab />}
          {tab === 'inbox' && <InboxTab />}
          {tab === 'settings' && <SettingsTab />}
        </div>
      </main>

      <BottomNav active={tab} onChange={setTab} unread={unread} />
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
