import { useState } from 'react'
import {
  AlertTriangle,
  KeyRound,
  LayoutGrid,
  Moon,
  RotateCcw,
  Shield,
  Sun,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useStore } from '../../store'
import { getAdminToken, setAdminToken } from '../../lib/contentApi'
import { AdminCard, Field, StatTile, Toggle } from './fields'

export function SettingsTab() {
  const { data, updateFeatures, updateSettings, resetAll, storageWarning } = useStore()
  const [confirming, setConfirming] = useState(false)
  const [token, setToken] = useState(() => getAdminToken())

  const enabled = Object.values(data.features).filter(Boolean).length

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        <StatTile label="sections" value={`${enabled}/4`} icon={LayoutGrid} />
        <StatTile label="theme" value={data.settings.theme} icon={data.settings.theme === 'dark' ? Moon : Sun} />
        <StatTile label="api token" value={token ? 'set' : 'empty'} icon={KeyRound} />
      </div>

      <AdminCard
        icon={LayoutGrid}
        kicker="visibility"
        title="sections"
        description="switch off anything you do not want the world to see."
      >
        <div className="studio-inset">
          <div className="studio-row">
            <Toggle
              label="stories"
              description="the ring row near the top."
              checked={data.features.stories}
              onChange={(value) => updateFeatures({ stories: value })}
            />
          </div>
          <div className="studio-row">
            <Toggle
              label="music"
              description="background song, starts on arrival."
              checked={data.features.music}
              onChange={(value) => updateFeatures({ music: value })}
            />
          </div>
          <div className="studio-row">
            <Toggle
              label="confessions"
              description="the anonymous notes form."
              checked={data.features.confessions}
              onChange={(value) => updateFeatures({ confessions: value })}
            />
          </div>
          <div className="studio-row">
            <Toggle
              label="social links"
              description="floating brand icons and the elsewhere panel."
              checked={data.features.elsewhere}
              onChange={(value) => updateFeatures({ elsewhere: value })}
            />
          </div>
        </div>
      </AdminCard>

      <AdminCard
        icon={data.settings.theme === 'dark' ? Moon : Sun}
        kicker="palette"
        title="theme"
        description="the whole site follows this choice."
      >
        <div className="grid grid-cols-2 gap-2">
          {(['light', 'dark'] as const).map((theme) => {
            const active = data.settings.theme === theme
            const Icon = theme === 'dark' ? Moon : Sun
            return (
              <button
                key={theme}
                type="button"
                onClick={() => updateSettings({ theme })}
                className={cn(
                  'flex min-h-14 items-center justify-center gap-2 rounded-[14px] border text-[13px] transition',
                  active
                    ? 'border-[var(--studio-accent)] bg-[var(--studio-accent)] text-[var(--studio-accent-ink)]'
                    : 'border-[var(--studio-line)] bg-[var(--studio-panel)] text-[var(--studio-muted)] hover:text-[var(--studio-ink)]',
                )}
              >
                <Icon className="h-4 w-4" />
                {theme}
              </button>
            )
          })}
        </div>
      </AdminCard>

      <AdminCard
        icon={KeyRound}
        kicker="content api"
        title="admin token"
        description="unlocks story edits and moderation on the live site."
      >
        <Field label="server token" hint="kept only in this browser. must match the server's ADMIN_TOKEN.">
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

      <AdminCard icon={Shield} kicker="security" title="how the lock works">
        <p className="text-[12px] leading-relaxed text-[var(--studio-muted)]">
          The dashboard password comes from the{' '}
          <code className="text-[var(--studio-ink)]">VITE_ADMIN_PASSWORD</code> environment variable. Story and
          confession writes are checked again by the server with its admin token.
        </p>
      </AdminCard>

      {storageWarning && (
        <div
          className="rounded-[14px] border px-4 py-3 text-[12px] text-[var(--studio-ink)]"
          style={{
            borderColor: 'color-mix(in srgb, var(--studio-danger) 50%, transparent)',
            backgroundColor: 'color-mix(in srgb, var(--studio-danger) 10%, transparent)',
          }}
        >
          {storageWarning}
        </div>
      )}

      <AdminCard
        icon={AlertTriangle}
        kicker="careful"
        title="danger zone"
        description="start over with the original sample content."
        tone="danger"
      >
        {confirming ? (
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                resetAll()
                setConfirming(false)
              }}
              className="btn-primary min-h-10 w-full sm:w-auto"
            >
              yes, reset everything
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="btn-ghost min-h-10 w-full sm:w-auto"
            >
              cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-[12px] transition hover:brightness-110 sm:w-auto"
            style={{
              borderColor: 'color-mix(in srgb, var(--studio-danger) 60%, transparent)',
              backgroundColor: 'color-mix(in srgb, var(--studio-danger) 10%, transparent)',
              color: 'var(--studio-danger)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            reset everything
          </button>
        )}
      </AdminCard>
    </div>
  )
}
