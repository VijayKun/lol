import { useStore } from '../store'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const { data } = useStore()

  return (
    <header className="flex items-center justify-between gap-4">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-serif text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink sm:text-[28px]"
        aria-label="rogor.fun — back to top"
      >
        rogor<span className="text-muted">.fun</span>
      </button>

      <div className="flex items-center gap-2 sm:gap-3">
        {data.profile.status && (
          <span className="flex items-center gap-2 text-[11.5px] uppercase tracking-[0.16em] text-muted sm:text-[12px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/30" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink/70" />
            </span>
            <span className="max-w-[36vw] truncate">{data.profile.status}</span>
          </span>
        )}
        <ThemeToggle />
      </div>
    </header>
  )
}
