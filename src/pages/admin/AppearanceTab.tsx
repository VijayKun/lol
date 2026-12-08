import { useState } from 'react'
import { Check, LayoutGrid, Palette, RotateCcw, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { BackgroundSettings } from '../../types'
import { managedUrl, useMediaUrl } from '../../lib/useMediaUrl'
import { putMedia } from '../../lib/idb'
import { optimizeImageBlob } from '../../lib/media'
import { cn, uid } from '../../lib/utils'
import { AdminCard, Field, StatTile, Toggle, UploadButton } from './fields'
import { MusicTab } from './MusicTab'

const SWATCHES = ['#f8f5ef', '#f6eee9', '#eef1ec', '#f1edf4', '#e9edf1', '#1b1a17']
const TYPES = ['color', 'image', 'video'] as const

type Busy = 'image' | 'video' | 'fallback' | null

export function AppearanceTab({ onOpenTemplates }: { onOpenTemplates: () => void }) {
  const { data, updateBackground } = useStore()
  const [draft, setDraft] = useState<BackgroundSettings>(data.background)
  const [busy, setBusy] = useState<Busy>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const media = useMediaUrl(draft.mediaUrl)
  const fallback = useMediaUrl(draft.fallbackUrl)

  const patch = (value: Partial<BackgroundSettings>) =>
    setDraft((current) => ({ ...current, ...value }))

  const uploadImage = async (file: File) => {
    setBusy('image')
    setError('')
    try {
      const blob = await optimizeImageBlob(file, 2200, 0.84)
      const id = uid()
      await putMedia(id, blob)
      patch({ type: 'image', mediaUrl: managedUrl(id) })
    } catch {
      setError('That image could not be saved. Try a smaller one.')
    } finally {
      setBusy(null)
    }
  }

  const uploadVideo = async (file: File) => {
    if (file.size > 40 * 1024 * 1024) {
      setError('That video is over 40 MB. Keep it short and light so it loads on mobile.')
      return
    }
    setBusy('video')
    setError('')
    try {
      const id = uid()
      await putMedia(id, file)
      patch({ type: 'video', mediaUrl: managedUrl(id) })
    } catch {
      setError('That video could not be saved. Try a smaller or shorter one.')
    } finally {
      setBusy(null)
    }
  }

  const uploadFallback = async (file: File) => {
    setBusy('fallback')
    setError('')
    try {
      const blob = await optimizeImageBlob(file, 2200, 0.84)
      const id = uid()
      await putMedia(id, blob)
      patch({ fallbackUrl: managedUrl(id) })
    } catch {
      setError('That image could not be saved. Try a smaller one.')
    } finally {
      setBusy(null)
    }
  }

  const baseColor = draft.color === 'auto' ? 'var(--c-bg)' : draft.color
  const tint = draft.overlayTint === 'dark' ? '#0b0b09' : '#f6f1e6'
  const mediaStyle = {
    filter: draft.blur > 0 ? `blur(${draft.blur}px)` : undefined,
    transform: draft.blur > 0 ? 'scale(1.06)' : undefined,
  }
  const dirty = JSON.stringify(draft) !== JSON.stringify(data.background)

  const publish = () => {
    updateBackground(draft)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        <StatTile label="layer" value={draft.type} icon={Palette} />
        <StatTile label="grain" value={draft.grain ? 'on' : 'off'} icon={Palette} />
        <StatTile label="overlay" value={`${Math.round(draft.overlay * 100)}%`} icon={Palette} />
      </div>

    <AdminCard
      icon={Palette}
      kicker="background"
      title="your light"
      description="a color, a photo, or a quiet video under everything."
      action={busy ? <span className="text-[12px] text-[var(--studio-muted)]">uploading…</span> : undefined}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line"
        style={{ backgroundColor: baseColor }}
      >
        {draft.type === 'video' && fallback.src && (
          <img
            src={fallback.src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={mediaStyle}
          />
        )}
        {draft.type === 'video' && media.src && (
          <video
            key={media.src}
            src={media.src}
            className="absolute inset-0 h-full w-full object-cover"
            style={mediaStyle}
            autoPlay
            muted
            loop
            playsInline
          />
        )}
        {draft.type === 'image' && media.src && (
          <img
            src={media.src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={mediaStyle}
          />
        )}
        {draft.type !== 'color' && draft.overlay > 0 && (
          <div className="absolute inset-0" style={{ backgroundColor: tint, opacity: draft.overlay }} />
        )}
        <span className="absolute bottom-2 left-3 text-[10px] uppercase tracking-[0.18em] text-white/80 mix-blend-difference">
          preview
        </span>
      </div>

      {error && <p className="text-[13px] text-[var(--studio-danger)]">{error}</p>}

      <div className="grid grid-cols-3 gap-2">
        {TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => patch({ type })}
            className={cn(
              'min-h-11 rounded-full border px-3 py-2.5 text-[13px] uppercase tracking-[0.1em] transition',
              draft.type === type
                ? 'border-ink bg-surface text-ink'
                : 'border-line text-muted hover:text-ink',
            )}
          >
            {type}
          </button>
        ))}
      </div>

      {draft.type === 'color' && (
        <Field label="wall color" hint="auto follows the light and dark palette.">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => patch({ color: 'auto' })}
              className={cn(
                'min-h-10 rounded-full border px-3.5 py-2 text-[13px] transition',
                draft.color === 'auto' ? 'border-ink text-ink' : 'border-line text-muted',
              )}
            >
              auto
            </button>
            {SWATCHES.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => patch({ color })}
                aria-label={`Use ${color}`}
                className={cn(
                  'h-10 w-10 rounded-full border transition',
                  draft.color === color ? 'border-ink ring-2 ring-ink/20' : 'border-line',
                )}
                style={{ backgroundColor: color }}
              />
            ))}
            <button
              type="button"
              onClick={() => {
                const color = prompt('Enter hex color (e.g., #ffffff)', draft.color === 'auto' ? '#ffffff' : draft.color)
                if (color && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color)) {
                  patch({ color })
                }
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-3 py-2 text-[13px] text-muted"
            >
              custom
            </button>
            <button
              type="button"
              onClick={() => {
                const color = draft.color === 'auto' ? '#ffffff' : draft.color
                navigator.clipboard.writeText(color).catch(() => {})
              }}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[12px] text-muted hover:bg-bg"
              title="Copy color code"
            >
              copy
            </button>
          </div>
        </Field>
      )}

      {draft.type === 'image' && (
        <Field label="image" hint="upload your own photo — large images are gently compressed.">
          <div className="flex flex-wrap items-center gap-2">
            <UploadButton
              accept="image/*"
              label="upload image"
              busy={busy === 'image'}
              onFile={uploadImage}
            />
            {draft.mediaUrl && (
              <button
                type="button"
                onClick={() => patch({ mediaUrl: '' })}
                className="btn-quiet"
              >
                <Trash2 className="h-3.5 w-3.5" />
                remove
              </button>
            )}
          </div>
        </Field>
      )}

      {draft.type === 'video' && (
        <>
          <Field label="video" hint="autoplays muted and loops softly. keep it short and calm.">
            <div className="flex flex-wrap items-center gap-2">
              <UploadButton
                accept="video/*"
                label="upload video"
                busy={busy === 'video'}
                onFile={uploadVideo}
              />
              {draft.mediaUrl && (
                <button
                  type="button"
                  onClick={() => patch({ mediaUrl: '' })}
                  className="btn-quiet"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  remove
                </button>
              )}
            </div>
          </Field>

          <Field label="fallback image" hint="shown while the video loads, or if it can't play.">
            <div className="flex flex-wrap items-center gap-2">
              <UploadButton
                accept="image/*"
                label="upload fallback"
                busy={busy === 'fallback'}
                onFile={uploadFallback}
              />
              {draft.fallbackUrl && (
                <button
                  type="button"
                  onClick={() => patch({ fallbackUrl: '' })}
                  className="btn-quiet"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  remove
                </button>
              )}
            </div>
          </Field>
        </>
      )}

      {draft.type !== 'color' && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={`blur — ${draft.blur}px`}>
              <input
                type="range"
                min={0}
                max={24}
                step={1}
                value={draft.blur}
                onChange={(event) => patch({ blur: Number(event.target.value) })}
                className="w-full"
                style={{ accentColor: 'var(--c-ink)' }}
              />
            </Field>
            <Field label={`overlay — ${Math.round(draft.overlay * 100)}%`}>
              <input
                type="range"
                min={0}
                max={0.9}
                step={0.05}
                value={draft.overlay}
                onChange={(event) => patch({ overlay: Number(event.target.value) })}
                className="w-full"
                style={{ accentColor: 'var(--c-ink)' }}
              />
            </Field>
          </div>

          <Field label="overlay tint" hint="soften the media so the words stay readable.">
            <div className="grid grid-cols-2 gap-2">
              {(['dark', 'light'] as const).map((tintName) => (
                <button
                  key={tintName}
                  type="button"
                  onClick={() => patch({ overlayTint: tintName })}
                  className={cn(
                    'min-h-11 rounded-full border px-3 py-2.5 text-[13px] uppercase tracking-[0.1em] transition',
                    draft.overlayTint === tintName
                      ? 'border-ink bg-surface text-ink'
                      : 'border-line text-muted hover:text-ink',
                  )}
                >
                  {tintName}
                </button>
              ))}
            </div>
          </Field>
        </>
      )}

      <Toggle
        label="soft grain"
        description="a faint paper texture over everything."
        checked={draft.grain}
        onChange={(value) => patch({ grain: value })}
      />

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" onClick={publish} className="btn-primary">
          {saved ? (
            <>
              <Check className="h-4 w-4" />
              saved
            </>
          ) : (
            'publish background'
          )}
        </button>
        <button
          type="button"
          onClick={() => setDraft(data.background)}
          disabled={!dirty}
          className="btn-ghost disabled:opacity-40"
        >
          <RotateCcw className="h-4 w-4" />
          discard
        </button>
        {dirty && <span className="text-[12px] text-muted">unpublished changes</span>}
      </div>
    </AdminCard>

    {/* Templates Quick Access */}
    <AdminCard
      icon={LayoutGrid}
      kicker="templates"
      title="profile templates"
      description="browse and apply ready-made designs instantly."
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-medium text-[var(--studio-ink)]">Template Gallery</p>
          <p className="mt-0.5 text-[11px] text-[var(--studio-muted)]">Saved image & video layouts for your profile.</p>
        </div>
        <button
          type="button"
          onClick={onOpenTemplates}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--studio-accent)] bg-[var(--studio-accent)] px-4 py-2 text-[12px] font-medium text-[var(--studio-accent-ink)] transition hover:opacity-90"
        >
          <LayoutGrid className="h-4 w-4" />
          Open Templates
        </button>
      </div>
    </AdminCard>

      <MusicTab />
    </div>
  )
}
