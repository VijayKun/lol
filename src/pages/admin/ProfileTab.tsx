import { useState } from 'react'
import { Trash2 } from 'lucide-react'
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
    <AdminCard title="profile" description="the quiet introduction at the top of the page.">
      <div className="flex items-center gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line bg-surface-2">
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

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="name">
          <input
            className="field text-base sm:text-sm"
            value={data.profile.name}
            onChange={(event) => updateProfile({ name: event.target.value })}
            maxLength={40}
            placeholder="your name"
          />
        </Field>
        <Field label="status" hint="optional — shown in the top right.">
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
  )
}

