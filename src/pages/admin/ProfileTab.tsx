import { useState } from 'react'
import { Eye, MapPin, PenLine, Trash2, UserRound } from 'lucide-react'
import { useStore } from '../../store'
import { managedUrl, useMediaUrl } from '../../lib/useMediaUrl'
import { putMedia } from '../../lib/idb'
import { optimizeImageBlob } from '../../lib/media'
import { uid } from '../../lib/utils'
import { AdminCard, Field, UploadButton } from './fields'

export function ProfileTab() {
  const { data, updateProfile } = useStore()
  const avatar = useMediaUrl(data.profile.avatarUrl)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [showPreview, setShowPreview] = useState(true)

  const uploadAvatar = async (file: File) => {
    setBusy(true)
    setError('')
    try {
      const blob = await optimizeImageBlob(file, 800, 0.86)
      const id = uid()
      await putMedia(id, blob)
      updateProfile({ avatarUrl: managedUrl(id) })
    } catch {
      setError('That image could not be saved. Try a smaller one.')
    } finally {
      setBusy(false)
    }
  }

  const bioLines = data.profile.bio ? data.profile.bio.split('\n') : []

  return (
    <div className="space-y-5">
      <AdminCard
        icon={UserRound}
        kicker="identity"
        title="your profile"
        description="the face and the first few words people meet."
        action={
          <UploadButton accept="image/*" label="photo" busy={busy} onFile={uploadAvatar} />
        }
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[var(--studio-line)] bg-[var(--studio-panel-strong)] shadow-[0_10px_30px_-16px_var(--studio-shadow)]">
            {avatar.src && <img src={avatar.src} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="studio-display truncate text-[24px] leading-tight text-[var(--studio-ink)]">
              {data.profile.name || 'your name'}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[var(--studio-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {data.profile.location || 'no location yet'}
            </p>
          </div>
          {data.profile.avatarUrl && (
            <button
              type="button"
              onClick={() => updateProfile({ avatarUrl: '' })}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[12px] text-[var(--studio-muted)] transition hover:text-[var(--studio-danger)] sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              remove photo
            </button>
          )}
        </div>
        {error && <p className="text-[12px] text-[var(--studio-danger)]">{error}</p>}
      </AdminCard>

      <AdminCard
        icon={PenLine}
        kicker="details"
        title="the words"
        description="short, honest, and in your own voice."
      >
        <Field label="name">
          <input
            className="field"
            value={data.profile.name}
            onChange={(event) => updateProfile({ name: event.target.value })}
            maxLength={40}
            placeholder="your name"
          />
        </Field>
        <Field label="bio" hint={`${data.profile.bio.length}/240 characters · one thought per line`}>
          <textarea
            className="field resize-none"
            rows={4}
            value={data.profile.bio}
            onChange={(event) => updateProfile({ bio: event.target.value })}
            maxLength={240}
            placeholder="a few soft words about you."
          />
        </Field>
        <Field label="location">
          <input
            className="field"
            value={data.profile.location}
            onChange={(event) => updateProfile({ location: event.target.value })}
            maxLength={60}
            placeholder="e.g. city, country"
          />
        </Field>
      </AdminCard>

      <AdminCard
        icon={Eye}
        kicker="public view"
        title="preview"
        description="exactly how it reads on the other side."
        action={
          <button
            type="button"
            onClick={() => setShowPreview((value) => !value)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[12px] text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]"
          >
            <Eye className="h-3.5 w-3.5" />
            {showPreview ? 'hide' : 'show'}
          </button>
        }
      >
        {showPreview ? (
          <div className="rounded-[16px] border border-[var(--studio-line)] bg-[var(--studio-panel)] p-5">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[var(--studio-line)] bg-[var(--studio-panel-strong)]">
                {avatar.src && <img src={avatar.src} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0">
                <p className="studio-display truncate text-[22px] text-[var(--studio-ink)]">
                  {data.profile.name || 'your name'}
                </p>
                {data.profile.location && (
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[var(--studio-muted)]">
                    <MapPin className="h-3 w-3" />
                    {data.profile.location}
                  </p>
                )}
              </div>
            </div>
            {bioLines.length > 0 && (
              <div className="mt-4 space-y-1.5">
                {bioLines.map((line, index) => {
                  const processed = line.trim()
                  const urlMatch = processed.match(/https?:\/\/[^\s]+/)
                  if (urlMatch) {
                    const url = urlMatch[0]
                    const text = processed.replace(/https?:\/\/[^\s]+/g, '').trim()
                    return (
                      <p key={index} className="text-[14px] text-[var(--studio-ink)]">
                        {text}{' '}
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="underline text-[var(--studio-accent)] hover:text-[var(--studio-ink)]"
                        >
                          {url}
                        </a>
                      </p>
                    )
                  }
                  return <p key={index} className="text-[14px] text-[var(--studio-ink)]">{processed}</p>
                })}
              </div>
            )}
          </div>
        ) : (
          <p className="py-3 text-center text-[12px] text-[var(--studio-muted)]">
            preview hidden. tap show to take another look.
          </p>
        )}
      </AdminCard>
    </div>
  )
}
