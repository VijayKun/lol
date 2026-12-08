import { useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp, ImageIcon, Trash2, Video } from 'lucide-react'
import { useStore } from '../../store'
import type { Story } from '../../types'
import { STORY_FALLBACKS } from '../../defaults'
import { useMediaUrl } from '../../lib/useMediaUrl'
import { uploadStoryMedia } from '../../lib/contentApi'
import { optimizeImageBlob } from '../../lib/media'
import { formatRelative } from '../../lib/utils'
import { AdminCard, EmptyState, Field, StatTile, UploadButton } from './fields'

function StoryRow({ story, index, total }: { story: Story; index: number; total: number }) {
  const { moveStory, removeStory } = useStore()
  const media = useMediaUrl(story.thumbnailUrl || story.mediaUrl)
  const [failed, setFailed] = useState(false)
  const src = failed || !media.src ? STORY_FALLBACKS[index % STORY_FALLBACKS.length] : media.src

  return (
    <div className="studio-row flex items-center gap-3 transition hover:bg-[var(--studio-panel-strong)]">
      <span className="w-4 shrink-0 text-center text-[10px] text-[var(--studio-muted)]">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)]">
        <img
          src={src}
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] text-[var(--studio-ink)]">{story.title}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-[10px] text-[var(--studio-muted)]">
          <span className="uppercase tracking-[0.1em] text-[var(--studio-accent)]">{story.mediaType}</span>
          <span>·</span>
          <span>{formatRelative(story.createdAt)}</span>
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-0.5">
        <button
          type="button"
          onClick={() => void moveStory(story.id, -1)}
          disabled={index === 0}
          aria-label="Move up"
          className="grid h-7 w-7 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)] disabled:opacity-30"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => void moveStory(story.id, 1)}
          disabled={index === total - 1}
          aria-label="Move down"
          className="grid h-7 w-7 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)] disabled:opacity-30"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => void removeStory(story.id)}
          aria-label="Delete story"
          className="grid h-7 w-7 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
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

  const images = data.stories.filter((story) => story.mediaType !== 'video').length
  const videos = data.stories.length - images

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        <StatTile label="stories" value={data.stories.length} icon={BookOpen} />
        <StatTile label="photos" value={images} icon={ImageIcon} />
        <StatTile label="videos" value={videos} icon={Video} />
      </div>

      <AdminCard
        icon={BookOpen}
        kicker="composer"
        title="add a story"
        description="a title and one small moment — photo or short video."
      >
        <div className="rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] p-3.5">
          <Field label="story title" hint="leave it empty and we will use a quiet default.">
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
      </AdminCard>

      <AdminCard
        icon={BookOpen}
        kicker="collection"
        title="your stories"
        description="drag-free ordering — use the arrows to arrange them."
        action={
          <span className="rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[11px] text-[var(--studio-muted)]">
            {data.stories.length} in row
          </span>
        }
      >
        {data.stories.length === 0 ? (
          <EmptyState icon={BookOpen} title="the story row is empty" hint="Upload a photo or a short video above to begin." />
        ) : (
          <div className="studio-inset">
            {data.stories.map((story, index) => (
              <StoryRow
                key={story.id}
                story={story}
                index={index}
                total={data.stories.length}
              />
            ))}
          </div>
        )}
      </AdminCard>
    </div>
  )
}
