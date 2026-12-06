import { useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { ProfileTab } from './admin/ProfileTab'
import { AppearanceTab } from './admin/AppearanceTab'
import { MusicTab } from './admin/MusicTab'
import { SocialsTab } from './admin/SocialsTab'
import { StoriesTab } from './admin/StoriesTab'
import { InboxTab } from './admin/InboxTab'
import { SettingsTab } from './admin/SettingsTab'
import { NavigationDrawer } from '../components/NavigationDrawer'
import { Navbar } from '../components/Navbar'
import { useStore } from '../store'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'askmefuck'
const SESSION_KEY = 'rogor.admin'

type TabKey = 'profile' | 'appearance' | 'music' | 'socials' | 'stories' | 'inbox' | 'settings'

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

function Dashboard() {
  const { data } = useStore()
  const [tab, setTab] = useState<TabKey>('profile')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative min-h-svh bg-[#0B1425] text-[#E6EDF7]">
      <Navbar
        onMenuClick={() => setMenuOpen(true)}
        profilePicture={data.profile.avatarUrl || undefined}
        initials={data.profile.name?.charAt(0)}
      />

      <NavigationDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeTab={tab}
        onTabChange={setTab as (tab: string) => void}
      />

      <main className="mx-auto pt-14 max-w-4xl w-full pb-24 px-4 sm:px-6">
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

  return unlocked ? <Dashboard /> : <AuthGate onUnlock={unlock} />
}