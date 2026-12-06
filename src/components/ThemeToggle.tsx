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
      className="grid h-10 w-10 place-items-center rounded-full text-muted transition hover:text-ink active:scale-95 sm:h-8 sm:w-8"
    >
      {dark ? <Sun className="h-[17px] w-[17px]" strokeWidth={1.5} /> : <Moon className="h-[17px] w-[17px]" strokeWidth={1.5} />}
    </button>
  )
}
