import { Eye } from 'lucide-react'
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
          className="flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/60 px-2.5 text-muted transition hover:text-ink active:scale-95"
        >
          <Eye className="h-4 w-4" />
          <span className="text-[12px] font-medium leading-none">
            {visitorCount}
          </span>
        </button>

        {data.profile.status && (
          <span className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-muted sm:text-[12px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink/70" />
            </span>
            <span className="max-w-[36vw] truncate">{data.profile.status}</span>
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {data.features.music && <AmbientAudio />}
        <ThemeToggle />
      </div>
    </header>
  )
}
