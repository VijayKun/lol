import { useState } from 'react'
import { Moon, RotateCcw, Sun } from 'lucide-react'
import { useStore } from '../../store'
import { AdminCard, Toggle } from './fields'

export function SettingsTab() {
  const { data, updateFeatures, updateSettings, resetAll, storageWarning } = useStore()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="space-y-5">
      <AdminCard title="sections" description="choose what the page shows. hidden sections disappear completely.">
        <Toggle
          label="stories"
          description="the ring row near the top."
          checked={data.features.stories}
          onChange={(value) => updateFeatures({ stories: value })}
        />
        <Toggle
          label="music"
          description="the little now-playing card."
          checked={data.features.music}
          onChange={(value) => updateFeatures({ music: value })}
        />
        <Toggle
          label="confessions"
          description="anonymous notes form."
          checked={data.features.confessions}
          onChange={(value) => updateFeatures({ confessions: value })}
        />
        <Toggle
          label="messages"
          description="open message form."
          checked={data.features.messages}
          onChange={(value) => updateFeatures({ messages: value })}
        />
        <Toggle
          label="social links"
          description="floating brand icons and the elsewhere panel."
          checked={data.features.elsewhere}
          onChange={(value) => updateFeatures({ elsewhere: value })}
        />
      </AdminCard>

      <AdminCard title="appearance" description="the palette switches the whole site, gently.">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'light' })}
            className={[
              'flex items-center justify-center gap-2 rounded-[14px] border px-4 py-3 text-[12.5px] transition',
              data.settings.theme === 'light'
                ? 'border-ink bg-bg text-ink'
                : 'border-line bg-bg/50 text-muted hover:text-ink',
            ].join(' ')}
          >
            <Sun className="h-4 w-4" />
            light
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'dark' })}
            className={[
              'flex items-center justify-center gap-2 rounded-[14px] border px-4 py-3 text-[12.5px] transition',
              data.settings.theme === 'dark'
                ? 'border-ink bg-bg text-ink'
                : 'border-line bg-bg/50 text-muted hover:text-ink',
            ].join(' ')}
          >
            <Moon className="h-4 w-4" />
            dark
          </button>
        </div>
      </AdminCard>

      <AdminCard title="security" description="a soft lock, for now.">
        <p className="text-[12px] leading-relaxed text-muted">
          The dashboard password is set with the <code className="text-ink">VITE_ADMIN_PASSWORD</code> environment
          variable. Without one, the default is <code className="text-ink">rogor</code>. This is a client-side gate —
          real accounts and server checks arrive with Supabase in Phase 3.
        </p>
      </AdminCard>

      {storageWarning && (
        <div className="rounded-[14px] border border-peach/60 bg-peach/20 px-4 py-3 text-[12px] text-ink">
          {storageWarning}
        </div>
      )}

      <AdminCard title="danger zone" description="start over, with the sample content.">
        {confirming ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetAll()
                setConfirming(false)
              }}
              className="btn-primary"
            >
              yes, reset everything
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="btn-ghost">
              cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="btn-ghost">
            <RotateCcw className="h-3.5 w-3.5" />
            reset everything
          </button>
        )}
      </AdminCard>
    </div>
  )
}
