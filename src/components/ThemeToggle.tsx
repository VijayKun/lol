import { Moon, Sun } from 'lucide-react'
import { useStore } from '../store'

export function ThemeToggle() {
  const { data, updateSettings } = useStore()
  const dark = data.settings.theme === 'dark'

  return (
    <button
      type="button"
      onClick={() => updateSettings({ theme: dark ? 'light' : 'dark' })}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light' : 'Dark'}
      className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:text-ink active:scale-95 sm:h-10 sm:w-10"
    >
      {dark ? <Sun className="h-5 w-5" strokeWidth={1.6} /> : <Moon className="h-5 w-5" strokeWidth={1.6} />}
    </button>
  )
}
