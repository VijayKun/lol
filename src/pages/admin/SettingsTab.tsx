import { useEffect, useState } from 'react'
import { Moon, RotateCcw, Sun } from 'lucide-react'
import { useStore } from '../../store'
import { getAdminToken, setAdminToken } from '../../lib/contentApi'
import { AdminCard, Field, Toggle } from './fields'

export function SettingsTab() {
  const { data, updateFeatures, updateSettings, resetAll, storageWarning } = useStore()
  const [confirming, setConfirming] = useState(false)
  const [token, setToken] = useState('')

  useEffect(() => {
    setToken(getAdminToken())
  }, [])

  return (
    <div className="space-y-4">
      <AdminCard title="sections" description="choose what the page shows. hidden sections disappear completely.">
        <Toggle
          label="stories"
          description="the ring row near the top."
          checked={data.features.stories}
          onChange={(value) => updateFeatures({ stories: value })}
        />
        <Toggle
          label="music"
          description="background song, starts on arrival."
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
          label="social links"
          description="floating brand icons and the elsewhere panel."
          checked={data.features.elsewhere}
          onChange={(value) => updateFeatures({ elsewhere: value })}
        />
      </AdminCard>

      <AdminCard title="appearance" description="the palette switches the whole site, gently.">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'light' })}
            className={[
              'flex items-center justify-center gap-2 rounded-[12px] sm:rounded-[14px] border px-4 py-2.5 text-[13px] sm:text-[14px] transition min-h-[44px]',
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
              'flex items-center justify-center gap-2 rounded-[12px] sm:rounded-[14px] border px-4 py-2.5 text-[13px] sm:text-[14px] transition min-h-[44px]',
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

      <AdminCard title="content api" description="the token that unlocks story edits and moderation.">
        <Field label="admin token" hint="stored only in this browser. must match the server's ADMIN_TOKEN.">
          <input
            type="password"
            className="field"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            onBlur={() => setAdminToken(token)}
            placeholder="server admin token"
            autoComplete="off"
          />
        </Field>
      </AdminCard>

      <AdminCard title="security" description="a soft lock, for now.">
        <p className="text-[12px] leading-relaxed text-muted">
          The dashboard password is set with the <code className="text-ink">VITE_ADMIN_PASSWORD</code> environment
          variable. Without one, the default is <code className="text-ink">askmefuck</code>. This is a client-side gate —
          story and confession writes are checked by the server.
        </p>
      </AdminCard>

      {storageWarning && (
        <div className="rounded-[14px] border border-peach/60 bg-peach/20 px-4 py-3 text-[12px] text-ink">
          {storageWarning}
        </div>
      )}

      <AdminCard title="danger zone" description="start over, with the sample content.">
        {confirming ? (
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetAll()
                setConfirming(false)
              }}
              className="btn-primary w-full sm:w-auto"
            >
              yes, reset everything
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="btn-ghost w-full sm:w-auto">
              cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="btn-ghost w-full sm:w-auto">
            <RotateCcw className="h-3.5 w-3.5" />
            reset everything
          </button>
        )}
      </AdminCard>
    </div>
  )
}
