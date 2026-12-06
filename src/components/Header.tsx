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
      </div>

      <div className="flex items-center gap-2">
        {data.features.music && <AmbientAudio />}
        <ThemeToggle />
      </div>
    </header>
  )
}
