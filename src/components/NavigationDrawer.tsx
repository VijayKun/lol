import {
  BookOpen,
  LogOut,
  MessageCircle,
  Palette,
  Star,
  User,
  Share2,
  Settings as SettingsIcon,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { cn } from '../lib/utils'

const AudioWaveform = (props: { className?: string; strokeWidth?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={props.className} strokeWidth={props.strokeWidth ?? 1.5}>
    <path d="M2 9v6h2V9H2zm4 0v6h2V9H6zm4 0v6h2V9h-2zm4 0v6h2V9h-2zm4 0v6h2V9h-2zM8 5v14h2V5H8zm4 0v14h2V5h-2zm4 0v14h2V5h-2z" />
  </svg>
)

type NavigationGroup = {
  label: string
  items: NavigationItem[]
}

type NavigationItem = {
  key: string
  label: string
  icon: LucideIcon | React.FC<{ className?: string; strokeWidth?: number }>
}

const navigationGroups: NavigationGroup[] = [
  {
    label: 'MAIN',
    items: [
      { key: 'profile', label: 'My Profile', icon: User },
      { key: 'appearance', label: 'Customize Profile', icon: Palette },
      { key: 'stories', label: 'Stories', icon: BookOpen },
    ],
  },
  {
    label: 'INTERACTIONS',
    items: [
      { key: 'inbox', label: 'Messages', icon: MessageCircle },
      { key: 'socials', label: 'Social Links', icon: Share2 },
      { key: 'confessions', label: 'Confessions', icon: Star },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { key: 'music', label: 'Background Music', icon: AudioWaveform },
      { key: 'settings', label: 'Account Settings', icon: SettingsIcon },
      { key: 'theme', label: 'Appearance', icon: Palette },
    ],
  },
]

export function NavigationDrawer({
  open,
  onClose,
  activeTab,
  onTabChange,
}: {
  open: boolean
  onClose: () => void
  activeTab: string
  onTabChange: (tab: string) => void
}) {
  const drawerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose()
        }
      }
      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = ''
        document.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [open, onClose])

  const handleTouchStart = (event: TouchEvent) => {
    if (event.touches.length === 1 && drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
      onClose()
    }
  }

  useEffect(() => {
    if (open) {
      document.addEventListener('touchend', handleTouchStart)
      return () => document.removeEventListener('touchend', handleTouchStart)
    }
  }, [open, onClose])

  if (!open) return null
  
  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={drawerRef}
        className="fixed inset-y-0 left-0 z-50 w-[70%] max-w-[320px] bg-[#102744] transform transition-transform duration-300 ease-out translate-x-0"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[#243651] p-4">
            <div>
              <div className="text-2xl font-medium text-[#E6EDF7]">Rogor</div>
              <div className="text-xs text-[#91A5C2] uppercase tracking-wider">Dashboard</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-full border border-[#243651] bg-[#111D35] text-[#91A5C2] hover:text-[#E6EDF7]"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
          
          <nav className="flex-1 overflow-y-auto p-2">
            {navigationGroups.map((group) => (
              <div key={group.label} className="mb-4">
                <div className="mb-1 px-3 text-xs uppercase tracking-[0.12em] text-[#91A5C2] font-medium">
                  {group.label}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon
                  const isActive = activeTab === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        onTabChange(item.key)
                        onClose()
                      }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        isActive
                          ? 'bg-[#2870DF]/15 text-[#2870DF] font-medium'
                          : 'text-[#91A5C2] hover:bg-[#243651]/50 hover:text-[#E6EDF7]'
                      )}
                    >
                      <Icon
                        className={cn(
                          'h-5 w-5',
                          isActive ? 'text-[#2870DF]' : 'text-[#91A5C2]'
                        )}
                      />
                      <span className="text-sm leading-tight">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </nav>
          
          <div className="border-t border-[#243651] p-4">
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors text-[#91A5C2] hover:bg-[#243651]/50 hover:text-[#E6EDF7]"
            >
              <LogOut className="h-5 w-5" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}