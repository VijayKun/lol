import { Eye, Moon, Sun } from 'lucide-react'
import { useStore } from '../store'
import { ThemeToggle } from './ThemeToggle'
import { AmbientAudio } from './AmbientAudio'

export function Header() {
  const { data } = useStore()
  const visitorCount = data.messages.filter((m) => m.name || m.text).length

  return (
    <header className="flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="View visitor count"
          className="relative grid h-8 w-8 place-items-center rounded-full border border-line bg-surface/60 text-muted transition hover:text-ink active:scale-95"
        >
          <Eye className="h-4 w-4 text-muted" />
          <div className="absolute -bottom-6 -left-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-medium text-bg bg-ink">
            {visitorCount > 0 ? visitorCount : '0'}
          </div>
        </button>
      </div>
      
      {data.profile.status && (
        <span className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-muted sm:text-[12px]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/30" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ink/70" />
          </span>
          <span className="max-w-[36vw] truncate">{data.profile.status}</span>
        </span>
      )}
      
      <div className="flex items-center gap-2">
        {data.features.music && <AmbientAudio />}
        <Moon className="h-5 w-5 sm:h-6 sm:w-6" />
        <Sun className="h-5 w-5 sm:h-6 sm:w-6 hidden" />
        <ThemeToggle />
      </div>
    </header>
  )
}