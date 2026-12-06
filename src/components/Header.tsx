import { useStore } from '../store'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const { data } = useStore()

  return (
    <header className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-serif text-[21px] leading-none tracking-[0.01em] text-ink"
        aria-label="rogor.fun — back to top"
      >
        rogor<span className="text-muted">.fun</span>
      </button>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[10.5px]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/30" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink/70" />
          </span>
          <span className="max-w-[42vw] truncate">{data.profile.status}</span>
        </span>
        <ThemeToggle />
      </div>
    </header>
  )
}
