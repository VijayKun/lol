import { Eye } from 'lucide-react'
import { useStore } from '../store'
import { useVisitorCount } from '../lib/useVisitorCount'
import { ThemeToggle } from './ThemeToggle'
import { AmbientAudio } from './AmbientAudio'

export function Header() {
  const { data } = useStore()
  const { count, refreshing, refresh } = useVisitorCount()

  return (
    <header className="flex items-center justify-between gap-2 sm:gap-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          aria-label="View visitor count"
          className="flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface/60 px-2.5 text-muted transition hover:text-ink active:scale-95 disabled:opacity-60"
        >
          <Eye className="h-4 w-4" />
          <span className="text-[12px] font-medium leading-none">
            {count ?? '—'}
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
