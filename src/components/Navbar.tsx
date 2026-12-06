import { Bell, Menu, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export function Navbar({
  onMenuClick,
  profilePicture,
  initials,
}: {
  onMenuClick: () => void
  profilePicture?: string
  initials?: string
}) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <header className="fixed top-0 z-40 h-14 w-full border-b border-[#243651] bg-[#111D35] px-4 sm:px-6">
      <div className="mx-auto flex h-14 items-center justify-between">
        <button
          type="button"
          onClick={onMenuClick}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#243651] bg-[#102744] text-[#E6EDF7] hover:bg-[#2870DF]/20"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#243651] bg-[#102744] text-[#E6EDF7] hover:bg-[#2870DF]/20"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 rounded-full border border-[#243651] bg-[#102744] px-2.5 py-1 text-[#E6EDF7] hover:bg-[#2870DF]/20"
              aria-label="User menu"
              aria-expanded={showUserMenu}
            >
              {profilePicture ? (
                <img
                  src={profilePicture}
                  alt=""
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2870DF]/20 text-[#2870DF] font-medium text-sm">
                  {initials || 'U'}
                </div>
              )}
              <ChevronDown className="h-4 w-4" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-[#243651] bg-[#102744] p-2 shadow-lg">
                <button
                  type="button"
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#E6EDF7] transition-colors hover:bg-[#243651]/50"
                >
                  Profile
                </button>
                <button
                  type="button"
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#E6EDF7] transition-colors hover:bg-[#243651]/50"
                >
                  Settings
                </button>
                <hr className="my-1 border-[#243651]" />
                <button
                  type="button"
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#91A5C2] transition-colors hover:bg-[#243651]/50"
                >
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