import { useState } from 'react'
import { Check, Music2, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { Track } from '../../types'
import { managedUrl, useMediaUrl } from '../../lib/useMediaUrl'
import { putMedia } from '../../lib/idb'
import { optimizeImageBlob } from '../../lib/media'
import { uid } from '../../lib/utils'
import { AdminCard, Field, UploadButton } from './fields'

export function MusicTab() {
  const { data, setTrack } = useStore()
  const [draft, setDraft] = useState<Track>(data.track)
  const [busy, setBusy] = useState<'audio' | 'artwork' | null>(null)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const audio = useMediaUrl(draft.audioUrl)
  const artwork = useMediaUrl(draft.artworkUrl)

  const patch = (value: Partial<Track>) => setDraft((current) => ({ ...current, ...value }))

  const uploadAudio = async (file: File) => {
    if (file.size > 20 * 1024 * 1024) {
      setError('That audio file is over 20 MB. Try a smaller file.')
      return
    }
    setBusy('audio')
    setError('')
    try {
      const id = uid()
      await putMedia(id, file)
      patch({ audioUrl: managedUrl(id) })
    } catch {
      setError('That audio file could not be saved. Try a smaller one.')
    } finally {
      setBusy(null)
    }
  }

  const uploadArtwork = async (file: File) => {
    setBusy('artwork')
    setError('')
    try {
      const blob = await optimizeImageBlob(file, 900, 0.86)
      const id = uid()
      await putMedia(id, blob)
      patch({ artworkUrl: managedUrl(id) })
    } catch {
      setError('That image could not be saved. Try a smaller one.')
    } finally {
      setBusy(null)
    }
  }

  const publish = () => {
    setTrack(draft)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <AdminCard
      icon={Music2}
      kicker="soundtrack"
      title="music"
      description="the song that begins when someone arrives."
      action={
        <button type="button" onClick={publish} className="btn-primary min-h-10">
          {saved ? (
            <>
              <Check className="h-3.5 w-3.5" />
              saved
            </>
          ) : (
            'publish track'
          )}
        </button>
      }
    >
      <div className="flex items-center gap-4 rounded-[16px] border border-[var(--studio-line)] bg-[var(--studio-panel)] p-3.5">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel-strong)]">
          {artwork.src && <img src={artwork.src} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--studio-muted)]">now playing</p>
          <p className="studio-display mt-1 truncate text-[21px] leading-tight text-[var(--studio-ink)]">
            {draft.title || 'nothing yet'}
          </p>
          <p className="mt-0.5 truncate text-[12px] text-[var(--studio-muted)]">
            {draft.artist || 'a song will live here'}
          </p>
        </div>
        <Music2 className="h-5 w-5 shrink-0 text-[var(--studio-accent)]" strokeWidth={1.5} />
      </div>

      {audio.src ? (
        <div className="rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-2.5">
          <audio src={audio.src} controls className="w-full" />
        </div>
      ) : (
        <p className="rounded-[14px] border border-dashed border-[var(--studio-line)] px-3 py-3 text-center text-[11px] text-[var(--studio-muted)]">
          no audio uploaded yet.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="title">
          <input
            className="field"
            value={draft.title}
            onChange={(event) => patch({ title: event.target.value })}
            maxLength={80}
            placeholder="song name"
          />
        </Field>
        <Field label="artist">
          <input
            className="field"
            value={draft.artist}
            onChange={(event) => patch({ artist: event.target.value })}
            maxLength={80}
            placeholder="who made it"
          />
        </Field>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="audio file" hint="browsers may wait for a first tap before sound starts.">
          <div className="flex flex-wrap items-center gap-2">
            <UploadButton
              accept="audio/*"
              label="upload audio"
              busy={busy === 'audio'}
              onFile={uploadAudio}
            />
            {draft.audioUrl && (
              <button type="button" onClick={() => patch({ audioUrl: '' })} className="btn-quiet">
                <Trash2 className="h-3.5 w-3.5" />
                remove
              </button>
            )}
          </div>
        </Field>
        <Field label="cover art" hint="square images look best.">
          <div className="flex flex-wrap items-center gap-2">
            <UploadButton
              accept="image/*"
              label="upload cover"
              busy={busy === 'artwork'}
              onFile={uploadArtwork}
            />
            {draft.artworkUrl && (
              <button type="button" onClick={() => patch({ artworkUrl: '' })} className="btn-quiet">
                <Trash2 className="h-3.5 w-3.5" />
                remove
              </button>
            )}
          </div>
        </Field>
      </div>

      {error && <p className="text-[11px] text-[var(--studio-danger)]">{error}</p>}

      <button type="button" onClick={() => setDraft(data.track)} className="btn-ghost">
        discard changes
      </button>
    </AdminCard>
  )
}
