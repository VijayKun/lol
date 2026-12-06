import { useState } from 'react'
import { Trash2, Eye } from 'lucide-react'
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
  const [showPreview, setShowPreview] = useState(false)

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

  return (
    <div className="space-y-6">
      <AdminCard title="profile" description="the quiet introduction at the top of the page.">
        <div className="flex items-center gap-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-surface-2">
            {avatar.src && <img src={avatar.src} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <UploadButton accept="image/*" label="photo" busy={busy} onFile={uploadAvatar} />
            {data.profile.avatarUrl && (
              <button
                type="button"
                onClick={() => updateProfile({ avatarUrl: '' })}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] text-muted transition hover:text-ink"
              >
                <Trash2 className="h-4 w-4" />
                remove
              </button>
            )}
          </div>
        </div>

        {error && <p className="text-[13px] text-[var(--studio-spark-b)]">{error}</p>}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="name">
            <input
              className="field text-base sm:text-sm"
              value={data.profile.name}
              onChange={(event) => updateProfile({ name: event.target.value })}
              maxLength={40}
              placeholder="your name"
            />
          </Field>
          <Field label="status" hint="shown in header">
            <input
              className="field text-base sm:text-sm"
              value={data.profile.status}
              onChange={(event) => updateProfile({ status: event.target.value })}
              maxLength={60}
              placeholder="somewhere, online."
            />
          </Field>
        </div>

        <Field label="bio">
          <textarea
            className="field resize-none text-base sm:text-sm"
            rows={3}
            value={data.profile.bio}
            onChange={(event) => updateProfile({ bio: event.target.value })}
            maxLength={240}
            placeholder="a few soft words about you."
          />
        </Field>

        <Field label="location">
          <input
            className="field text-base sm:text-sm"
            value={data.profile.location}
            onChange={(event) => updateProfile({ location: event.target.value })}
            maxLength={60}
            placeholder="earth, lately"
          />
        </Field>
      </AdminCard>

      <AdminCard title="preview" description="how your profile appears to others">
        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className="mb-4 flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-ink text-[13px] transition hover:bg-surface-strong"
        >
          <Eye className="h-4 w-4" />
          <span>{showPreview ? 'hide' : 'show'}</span>
        </button>

        {showPreview && (
          <div className="rounded-[16px] border border-line bg-surface p-5">
            <a
              href="#/"
              className="block"
              title="View your public profile"
            >
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-line bg-surface-strong">
                  {avatar.src && <img src={avatar.src} alt="" className="h-full w-full object-cover" />}
                </div>
                <div>
                  <div className="text-[22px] font-medium text-ink">
                    {data.profile.name || 'your name'}
                  </div>
                  {data.profile.status && (
                    <div className="text-[14px] text-muted">
                      {data.profile.status}
                    </div>
                  )}
                </div>
              </div>
            </a>
            {data.profile.bio && (
              <p className="mt-4 text-[15px] text-ink">
                {data.profile.bio}
              </p>
            )}
            {data.profile.location && (
              <div className="mt-2 text-[14px] text-muted">
                {data.profile.location}
              </div>
            )}
          </div>
        )}
      </AdminCard>
    </div>
  )
}