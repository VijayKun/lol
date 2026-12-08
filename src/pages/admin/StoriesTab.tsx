import { useState } from 'react'
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import type { Story } from '../../types'
import { STORY_FALLBACKS } from '../../defaults'
import { useMediaUrl } from '../../lib/useMediaUrl'
import { uploadStoryMedia } from '../../lib/contentApi'
import { optimizeImageBlob } from '../../lib/media'
import { formatRelative } from '../../lib/utils'
import { AdminCard, Field, UploadButton } from './fields'

function StoryRow({ story, index, total }: { story: Story; index: number; total: number }) {
  const { moveStory, removeStory } = useStore()
  const media = useMediaUrl(story.thumbnailUrl || story.mediaUrl)
  const [failed, setFailed] = useState(false)
  const src = failed || !media.src ? STORY_FALLBACKS[index % STORY_FALLBACKS.length] : media.src

  return (
    <div className="flex items-center gap-3 rounded-[14px] border border-line bg-bg p-3">
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-line bg-surface-2">
        <img
          src={src}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] text-ink">{story.title}</p>
        <p className="text-[10.5px] text-muted">
          {story.mediaType} · {formatRelative(story.createdAt)}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          onClick={() => void moveStory(story.id, -1)}
          disabled={index === 0}
          aria-label="Move up"
          className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => void moveStory(story.id, 1)}
          disabled={index === total - 1}
          aria-label="Move down"
          className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink disabled:opacity-30"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => void removeStory(story.id)}
          aria-label="Delete story"
          className="grid h-7 w-7 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export function StoriesTab() {
  const { data, addStory } = useStore()
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const add = async (file: File) => {
    if (file.type.startsWith('video/') && file.size > 20 * 1024 * 1024) {
      setError('Keep story videos under 20 MB so they open quickly on mobile.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const isVideo = file.type.startsWith('video/')
      let blob: Blob = file
      if (!isVideo) blob = await optimizeImageBlob(file, 2000, 0.84)
      const uploaded = await uploadStoryMedia(blob)
      await addStory({
        title: title.trim() || (isVideo ? 'a small clip' : 'a small moment'),
        thumbnailUrl: isVideo ? '' : uploaded.url,
        mediaUrl: uploaded.url,
        mediaType: isVideo ? 'video' : 'image',
        mediaKey: uploaded.key,
      })
      setTitle('')
    } catch {
      setError('that file could not be saved. try a smaller one.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AdminCard title="stories" description="the row of rings. newest first, reorder as you like.">
      <div className="rounded-[14px] border border-line bg-bg p-3.5">
        <Field label="new story" hint="add a title, then upload a photo or a short video.">
          <input
            className="field"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={60}
            placeholder="morning light"
          />
        </Field>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <UploadButton
            accept="image/*,video/*"
            label={busy ? 'adding…' : 'upload story'}
            busy={busy}
            onFile={add}
          />
          {error && <span className="text-[11px] text-[var(--studio-danger)]">{error}</span>}
        </div>
      </div>

      {data.stories.length === 0 && (
        <p className="py-3 text-center text-[12.5px] text-muted">no stories yet. add the first one above.</p>
      )}

      {data.stories.map((story, index) => (
        <StoryRow key={story.id} story={story} index={index} total={data.stories.length} />
      ))}
    </AdminCard>
  )
}
