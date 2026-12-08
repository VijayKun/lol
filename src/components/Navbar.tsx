import { Bell, ChevronDown, LogOut, MessageCircle, Settings, User } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store'
import type { TabKey } from './BottomNav'

export function Navbar({
  activeTab,
  onTabChange,
  onLogout,
  profilePicture,
  initials,
}: {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
  onLogout: () => void
  profilePicture?: string
  initials?: string
}) {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { data } = useStore()
  const unread = data.messages.length + data.confessions.length

  useEffect(() => {
    if (!showUserMenu) return
    const close = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setShowUserMenu(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [showUserMenu])

  const go = (tab: TabKey) => {
    onTabChange(tab)
    setShowUserMenu(false)
  }

  return (
    <header className="studio-header fixed inset-x-0 top-0 z-40 h-14 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => go('profile')}
          className="flex items-center gap-2.5 text-left"
          aria-label="Go to profile"
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--studio-line)] bg-[var(--studio-panel)] text-[13px] font-semibold text-[var(--studio-accent)]">
            R
          </span>
          <span className="hidden sm:block">
            <span className="studio-display block text-[17px] leading-none text-[var(--studio-ink)]">
              dashboard<span className="text-[var(--studio-accent)]">.rogor</span>
            </span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
              your quiet control room
            </span>
          </span>
          <span className="studio-display text-[17px] text-[var(--studio-ink)] sm:hidden">studio</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go('inbox')}
            className="relative grid h-9 w-9 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] text-[var(--studio-ink)] transition hover:border-[var(--studio-line-strong)]"
            aria-label={`Inbox${unread > 0 ? ` (${unread})` : ''}`}
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.7} />
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-[var(--studio-accent)] px-0.5 text-[9px] font-semibold text-[var(--studio-accent-ink)]">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu((value) => !value)}
              className="flex items-center gap-2 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] py-1 pl-1 pr-2.5 text-[var(--studio-ink)] transition hover:border-[var(--studio-line-strong)]"
              aria-label="User menu"
              aria-expanded={showUserMenu}
            >
              {profilePicture ? (
                <img src={profilePicture} alt="" className="h-7 w-7 rounded-full object-cover" />
              ) : (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[color-mix(in_srgb,var(--studio-accent)_18%,transparent)] text-[12px] font-medium text-[var(--studio-accent)]">
                  {initials || 'U'}
                </span>
              )}
              <ChevronDown className="h-3.5 w-3.5 text-[var(--studio-muted)]" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-[18px] border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] p-2 shadow-xl backdrop-blur-xl">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 right-5 h-3 w-3 rotate-45 border-l border-t border-[var(--studio-line)] bg-[var(--studio-panel-strong)]"
                />
                <div className="px-3 pt-1 pb-2 text-[9px] uppercase tracking-[0.18em] text-[var(--studio-muted)]">
                  {activeTab} / quick jumps
                </div>
                <button
                  type="button"
                  onClick={() => go('inbox')}
                  className="mb-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-[var(--studio-ink)] transition hover:bg-[var(--studio-panel)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--studio-muted)]" />
                  <span className="flex-1">New messages</span>
                  <span className="text-[11px] text-[var(--studio-muted)]">{unread}</span>
                </button>
                <button
                  type="button"
                  onClick={() => go('profile')}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-[var(--studio-ink)] transition hover:bg-[var(--studio-panel)]"
                >
                  <User className="h-4 w-4 text-[var(--studio-muted)]" />
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() => go('settings')}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-[var(--studio-ink)] transition hover:bg-[var(--studio-panel)]"
                >
                  <Settings className="h-4 w-4 text-[var(--studio-muted)]" />
                  Settings
                </button>
                <hr className="my-1 border-[var(--studio-line)]" />
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false)
                    onLogout()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-[var(--studio-danger)] transition hover:bg-[var(--studio-panel)]"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
