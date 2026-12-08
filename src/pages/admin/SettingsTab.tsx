import { useState } from 'react'
import {
  AlertTriangle,
  BarChart2,
  BookOpen,
  Globe,
  KeyRound,
  LayoutGrid,
  Loader2,
  MessageCircle,
  Moon,
  Music,
  RotateCcw,
  Shield,
  Sun,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useStore } from '../../store'
import { getAdminToken, setAdminToken } from '../../lib/contentApi'
import { AdminCard, Field, StatTile } from './fields'

function FeatureToggle({
  label,
  description,
  icon: Icon,
  checked,
  onChange,
}: {
  label: string
  description: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="studio-row flex items-center justify-between gap-3 py-1">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--studio-panel)] text-[var(--studio-accent)] border border-[var(--studio-line)]">
          <Icon className="h-4 w-4" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-[var(--studio-ink)] truncate">{label}</p>
          <p className="text-[11px] text-[var(--studio-muted)] truncate">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-accent)]"
        style={{
          position: 'relative',
          display: 'block',
          width: 44,
          height: 26,
          padding: 0,
          border: 0,
          borderRadius: 999,
          background: checked ? 'var(--studio-accent)' : 'var(--studio-line-strong)',
          transition: 'background-color 0.22s ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 20 : 2,
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: '#ffffff',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.1)',
            transition: 'left 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {checked && (
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ToggleRight className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
            </span>
          )}
          {!checked && (
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ToggleLeft className="h-3.5 w-3.5 text-[var(--studio-muted)]" />
            </span>
          )}
        </span>
      </button>
    </div>
  )
}

function ThemeButton({
  theme,
  active,
  onClick,
}: {
  theme: 'light' | 'dark'
  active: boolean
  onClick: () => void
}) {
  const Icon = theme === 'dark' ? Moon : Sun
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 min-h-11 rounded-[14px] border px-4 py-2 transition-all duration-200',
        active
          ? 'border-[var(--studio-accent)] bg-[color-mix(in_srgb,var(--studio-accent)_10%,transparent)] justify-center'
          : 'border-[var(--studio-line)] bg-[var(--studio-panel)] hover:border-[var(--studio-line-strong)] hover:bg-[var(--studio-panel-strong)] justify-start',
      )}
    >
      <div
        className={cn(
          'grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors',
          active
            ? 'bg-[var(--studio-accent)] text-[var(--studio-accent-ink)]'
            : 'bg-[var(--studio-bg)] text-[var(--studio-muted)]',
        )}
      >
        <Icon className="h-5 w-5" strokeWidth={1.8} />
      </div>
      <span className={cn('text-[14px] font-medium', active ? 'text-[var(--studio-accent)]' : 'text-[var(--studio-ink)]')}>
        {theme}
      </span>
    </button>
  )
}

export function SettingsTab() {
  const { data, updateFeatures, updateSettings, resetAll, storageWarning } = useStore()
  const [confirming, setConfirming] = useState(false)
  const [token, setToken] = useState(() => getAdminToken())
  const [tokenSaving, setTokenSaving] = useState(false)
  const [tokenSaved, setTokenSaved] = useState(false)

  const handleTokenSave = () => {
    setTokenSaving(true)
    setAdminToken(token)
    setTokenSaved(true)
    setTimeout(() => {
      setTokenSaving(false)
      setTokenSaved(false)
    }, 2000)
  }

  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2">
        <StatTile
          label="features"
          value={`${Object.values(data.features).filter(Boolean).length}/4`}
          icon={LayoutGrid}
        />
        <StatTile
          label="theme"
          value={data.settings.theme}
          icon={data.settings.theme === 'dark' ? Moon : Sun}
        />
        <StatTile
          label="api token"
          value={token ? 'set' : 'unset'}
          icon={KeyRound}
        />
      </div>

      {/* Feature Toggles */}
      <AdminCard
        icon={LayoutGrid}
        kicker="visibility"
        title="features"
        description="toggle what visitors see on your site."
      >
        <div className="studio-inset space-y-1">
          <FeatureToggle
            icon={BookOpen}
            label="Stories"
            description="the ring row near the top of your page."
            checked={data.features.stories}
            onChange={(value) => updateFeatures({ stories: value })}
          />
          <FeatureToggle
            icon={Music}
            label="Music"
            description="background song that starts on arrival."
            checked={data.features.music}
            onChange={(value) => updateFeatures({ music: value })}
          />
          <FeatureToggle
            icon={MessageCircle}
            label="Messages"
            description="the anonymous notes visitors can leave."
            checked={data.features.confessions}
            onChange={(value) => updateFeatures({ confessions: value })}
          />
          <FeatureToggle
            icon={Globe}
            label="Social Links"
            description="floating brand icons and the elsewhere panel."
            checked={data.features.elsewhere}
            onChange={(value) => updateFeatures({ elsewhere: value })}
          />
        </div>
      </AdminCard>

      {/* Theme Selector */}
      <AdminCard
        icon={data.settings.theme === 'dark' ? Moon : Sun}
        kicker="palette"
        title="theme"
        description="the whole site follows this choice instantly."
      >
        <div className="grid grid-cols-2 gap-3">
          {(['light', 'dark'] as const).map((theme) => {
            const active = data.settings.theme === theme
            return (
              <ThemeButton
                key={theme}
                theme={theme}
                active={active}
                onClick={() => updateSettings({ theme })}
              />
            )
          })}
        </div>
      </AdminCard>

      {/* Admin Token */}
      <AdminCard
        icon={KeyRound}
        kicker="content api"
        title="admin token"
        description="unlocks story edits and moderation on the live site."
      >
        <Field
          label="server token"
          hint="kept only in this browser. must match the server's ADMIN_TOKEN."
        >
          <div className="relative">
            <input
              type="password"
              className="field pr-12"
              value={token}
              onChange={(event) => {
                setToken(event.target.value)
                setTokenSaved(false)
              }}
              onBlur={handleTokenSave}
              placeholder="server admin token"
              autoComplete="off"
              disabled={tokenSaving}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
              {tokenSaving && <Loader2 className="h-4 w-4 animate-spin text-[var(--studio-muted)]" />}
              {tokenSaved && !tokenSaving && (
                <span className="text-[11px] font-medium text-[var(--studio-switch)]">saved</span>
              )}
            </div>
          </div>
        </Field>
      </AdminCard>

      {/* Analytics */}
      <AdminCard
        icon={BarChart2}
        kicker="insights"
        title="analytics"
        description="view your profile visits and engagement."
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-[var(--studio-ink)]">Profile Analytics</p>
            <p className="mt-0.5 text-[11px] text-[var(--studio-muted)]">Track views, clicks, and visitor sources.</p>
          </div>
          <a
            href="https://analytics.example.com"  // Replace with actual analytics URL
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--studio-accent)] bg-[var(--studio-accent)] px-4 py-2 text-[12px] font-medium text-[var(--studio-accent-ink)] transition hover:opacity-90"
          >
            <BarChart2 className="h-4 w-4" />
            Open Dashboard
          </a>
        </div>
      </AdminCard>

      {/* Security Info */}
      <AdminCard
        icon={Shield}
        kicker="security"
        title="how the lock works"
        description="understand the two-layer protection."
      >
        <div className="space-y-3 text-[12px] leading-relaxed text-[var(--studio-muted)]">
          <p>
            <strong className="text-[var(--studio-ink)]">Dashboard password:</strong> comes from the{' '}
            <code className="text-[var(--studio-ink)] bg-[var(--studio-panel)] px-1.5 py-0.5 rounded text-[11px]">
              VITE_ADMIN_PASSWORD
            </code>{' '}
            environment variable.
          </p>
          <p>
            <strong className="text-[var(--studio-ink)]">Content API token:</strong> story edits and moderation
            are verified by the server with its admin token.
          </p>
        </div>
      </AdminCard>

      {/* Storage Warning */}
      {storageWarning && (
        <div
          className="flex items-start gap-3 rounded-[14px] p-4"
          style={{
            borderColor: 'color-mix(in srgb, var(--studio-danger) 50%, transparent)',
            backgroundColor: 'color-mix(in srgb, var(--studio-danger) 10%, transparent)',
            borderWidth: '1px',
            borderStyle: 'solid',
          }}
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-[var(--studio-danger)]" />
          <p className="text-[12px] text-[var(--studio-ink)]">{storageWarning}</p>
        </div>
      )}

      {/* Danger Zone */}
      <AdminCard
        icon={AlertTriangle}
        kicker="careful"
        title="danger zone"
        description="irreversible actions — think twice."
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