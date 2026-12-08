import { useCallback, useRef, useState } from 'react'
import { Camera, MessageCircle, Search, Trash2, X } from 'lucide-react'
import { useStore } from '../../store'
import { formatRelative } from '../../lib/utils'
import { StoryViewer } from '../../components/StoryViewer'
import { uploadStoryMedia } from '../../lib/contentApi'
import { optimizeImageBlob } from '../../lib/media'
import { useMediaUrl } from '../../lib/useMediaUrl'
import { STORY_FALLBACKS } from '../../defaults'

const STORY_RING_GRADIENT = 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'
const STORY_RING_GRADIENT_ALT = 'linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)'

function StoryThumb({
  story,
  index,
  onOpen,
  isAddButton = false,
  avatarUrl,
}: {
  story?: { id: string; title: string; mediaUrl: string; thumbnailUrl: string; mediaType: 'image' | 'video'; createdAt: string }
  index: number
  onOpen: () => void
  isAddButton?: boolean
  avatarUrl?: string
}) {
  const media = useMediaUrl(story?.thumbnailUrl || story?.mediaUrl || '')
  const avatarMedia = useMediaUrl(avatarUrl || '')
  const [failed, setFailed] = useState(false)
  const fallback = STORY_FALLBACKS[index % STORY_FALLBACKS.length]
  const needsFallback = story?.mediaType === 'video' && !story?.thumbnailUrl
  const src = failed || needsFallback || !media.src ? fallback : media.src

  if (isAddButton) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="group flex w-[82px] shrink-0 snap-start flex-col items-center gap-2.5 active:scale-95 sm:w-[92px]"
        aria-label="Add story"
      >
        <span className="relative">
          <span className="block rounded-full p-[2.5px] bg-[var(--studio-bg)]">
            <span className="relative block h-[66px] w-[66px] overflow-hidden rounded-full bg-[var(--studio-panel)] sm:h-[76px] sm:w-[76px]">
              {avatarMedia.src ? (
                <img
                  src={avatarMedia.src}
                  alt=""
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888]">
                  <Camera className="h-8 w-8 text-white" />
                </div>
              )}
            </span>
          </span>
          <span className="absolute bottom-0 right-0 grid h-7 w-7 place-items-center rounded-full bg-[var(--studio-accent)] ring-3 ring-[var(--studio-bg)]">
            <span className="h-3 w-3 rounded-full bg-white" />
          </span>
        </span>
        <span className="w-full truncate text-center text-[11px] font-medium text-[var(--studio-muted)] group-hover:text-[var(--studio-ink)] transition-colors">
          Your Story
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-[82px] shrink-0 snap-start flex-col items-center gap-2.5 active:scale-95 sm:w-[92px]"
      aria-label={`Open story: ${story?.title}`}
    >
      <span className="relative">
        <span
          className="block rounded-full p-[2.5px] transition duration-300 group-hover:shadow-[0_12px_30px_-14px_var(--c-ink)]"
          style={{
            background: story && index % 2 === 0 ? STORY_RING_GRADIENT : STORY_RING_GRADIENT_ALT,
          }}
        >
          <span className="block rounded-full bg-[var(--studio-bg)] p-[3.5px]">
            <span className="relative block h-[66px] w-[66px] overflow-hidden rounded-full bg-[var(--studio-panel)] sm:h-[76px] sm:w-[76px]">
              <img
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                onError={() => setFailed(true)}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </span>
          </span>
        </span>
      </span>
      <span className="w-full truncate text-center text-[11px] text-[var(--studio-muted)] group-hover:text-[var(--studio-ink)] transition-colors">
        {story?.title || 'Story'}
      </span>
    </button>
  )
}

function MessageRow({
  message,
  onClick,
  onDelete,
}: {
  message: {
    id: string
    name: string
    text: string
    createdAt: string
    type: 'confession' | 'message'
  }
  onClick: () => void
  onDelete: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="studio-row flex w-full items-center gap-3 px-1 py-2 text-left transition hover:bg-[var(--studio-panel-strong)]"
    >
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888]">
        <div className="absolute inset-1 bg-[var(--studio-bg)] rounded-full">
          <span className="flex h-full w-full items-center justify-center text-[14px] font-semibold text-white">
            {message.name.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[14px] font-medium text-[var(--studio-ink)]">
            {message.name}
          </p>
          <time className="shrink-0 text-[10px] text-[var(--studio-muted)]">
            {formatRelative(message.createdAt)}
          </time>
        </div>
        <p className="mt-1 truncate text-[13px] text-[var(--studio-muted)]">
          {message.text}
        </p>
      </div>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onDelete(); }}
        aria-label="Delete message"
        className="shrink-0 grid h-8 w-8 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </button>
  )
}

export function InboxTab() {
  const { data, addStory, removeConfession, removeMessage } = useStore()
  const [query, setQuery] = useState('')
  const [openStoryIndex, setOpenStoryIndex] = useState<number | null>(null)
  const [showAddStory, setShowAddStory] = useState(false)
  const [addStoryTitle, setAddStoryTitle] = useState('')
  const [addStoryBusy, setAddStoryBusy] = useState(false)
  const [addStoryError, setAddStoryError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const allMessages = [
    ...data.confessions.map((c) => ({
      id: c.id,
      name: 'Anonymous',
      text: c.text,
      createdAt: c.createdAt,
      type: 'confession' as const,
    })),
    ...data.messages.map((m) => ({
      id: m.id,
      name: m.name || 'Someone',
      text: m.text,
      createdAt: m.createdAt,
      type: 'message' as const,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const filteredMessages = allMessages.filter(
    (msg) =>
      msg.text.toLowerCase().includes(query.trim().toLowerCase()) ||
      msg.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const handleDelete = useCallback((msg: (typeof allMessages)[0]) => {
    if (msg.type === 'confession') {
      void removeConfession(msg.id)
    } else {
      removeMessage(msg.id)
    }
  }, [removeConfession, removeMessage])

  const handleAddStoryFile = useCallback(async (file: File) => {
    if (file.type.startsWith('video/') && file.size > 20 * 1024 * 1024) {
      setAddStoryError('Keep story videos under 20 MB so they open quickly on mobile.')
      return
    }
    setAddStoryBusy(true)
    setAddStoryError('')
    try {
      const isVideo = file.type.startsWith('video/')
      let blob: Blob = file
      if (!isVideo) blob = await optimizeImageBlob(file, 2000, 0.84)
      const uploaded = await uploadStoryMedia(blob)
      await addStory({
        title: addStoryTitle.trim() || (isVideo ? 'a small clip' : 'a small moment'),
        thumbnailUrl: isVideo ? '' : uploaded.url,
        mediaUrl: uploaded.url,
        mediaType: isVideo ? 'video' : 'image',
        mediaKey: uploaded.key,
      })
      setAddStoryTitle('')
      setShowAddStory(false)
    } catch {
      setAddStoryError('that file could not be saved. try a smaller one.')
    } finally {
      setAddStoryBusy(false)
    }
  }, [addStory, addStoryTitle])

  const handleStoryClick = useCallback((index: number) => {
    if (index === 0) {
      setShowAddStory(true)
    } else {
      setOpenStoryIndex(index - 1)
    }
  }, [])

  const handleStoryClose = useCallback(() => {
    setOpenStoryIndex(null)
  }, [])

  return (
    <div className="space-y-6 pb-8 pt-2">
      {/* Stories Section */}
      <section aria-label="Stories" className="px-4 sm:px-6">
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto pb-2 sm:mx-0 sm:justify-start sm:gap-4 sm:scroll-px-0 sm:px-0">
          <StoryThumb
            index={0}
            isAddButton={true}
            onOpen={() => handleStoryClick(0)}
            avatarUrl={data.profile.avatarUrl}
          />
          {data.stories.map((story, index) => (
            <StoryThumb
              key={story.id}
              story={story}
              index={index + 1}
              onOpen={() => handleStoryClick(index + 1)}
            />
          ))}
        </div>
      </section>

      {/* Add Story Modal */}
      {showAddStory && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setShowAddStory(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Add story"
        >
          <div
            className="w-full max-w-sm rounded-t-[24px] bg-[var(--studio-bg)] p-4 sm:mx-4 sm:rounded-[24px] sm:max-w-[420px] sm:p-6 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="studio-display text-[20px] text-[var(--studio-ink)]">Add Story</h2>
              <button
                type="button"
                onClick={() => setShowAddStory(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-[var(--studio-panel)] text-[var(--studio-ink)] transition hover:bg-[var(--studio-panel-strong)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] text-[var(--studio-muted)] mb-2">
                  Story Title
                </label>
                <input
                  type="text"
                  value={addStoryTitle}
                  onChange={(e) => setAddStoryTitle(e.target.value)}
                  maxLength={60}
                  placeholder="morning light"
                  className="field w-full"
                />
              </div>

              <div className="rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] p-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    event.target.value = ''
                    if (file) handleAddStoryFile(file)
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={addStoryBusy}
                  className="w-full flex min-h-[120px] items-center justify-center gap-3 rounded-[12px] border-2 border-dashed border-[var(--studio-line)] bg-[var(--studio-panel-strong)] text-center transition hover:border-[var(--studio-accent)] disabled:opacity-50"
                >
                  <div className="flex flex-col items-center gap-2 text-[var(--studio-muted)]">
                    <Camera className="h-10 w-10" />
                    <span className="text-[13px]">Upload Photo or Video</span>
                    <span className="text-[11px]">Tap or drag file here</span>
                  </div>
                </button>
                {addStoryError && (
                  <p className="mt-2 text-center text-[11px] text-[var(--studio-danger)]">{addStoryError}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowAddStory(false)}
                className="w-full min-h-11 flex items-center justify-center gap-2 rounded-full border border-[var(--studio-line)] bg-transparent text-[13px] text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel)] hover:text-[var(--studio-ink)]"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Story Viewer */}
      {openStoryIndex !== null && (
        <StoryViewer
          stories={data.stories}
          initialIndex={openStoryIndex}
          ownerName={data.profile.name || 'You'}
          ownerAvatar={data.profile.avatarUrl}
          onClose={handleStoryClose}
        />
      )}

      {/* Messages Section */}
      <section aria-label="Messages" className="px-4 sm:px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="studio-display text-[18px] font-semibold text-[var(--studio-ink)]">Messages</h2>
        </div>

        <div className="relative mb-4">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--studio-muted)]"
            strokeWidth={1.8}
          />
          <input
            className="field pl-9 pr-9 w-full"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search messages..."
            aria-label="Search messages"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="studio-card rounded-[20px] overflow-hidden">
          {filteredMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <MessageCircle className="h-10 w-10 text-[var(--studio-muted)] mb-3" />
              <p className="text-[14px] text-[var(--studio-ink)]">No conversations yet.</p>
              <p className="mt-1 text-[12px] text-[var(--studio-muted)] max-w-[280px]">
                {query ? 'No messages match your search.' : 'Messages from visitors will appear here.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--studio-line)]">
              {filteredMessages.map((msg) => (
                <MessageRow
                  key={msg.id}
                  message={msg}
                  onClick={() => {}}
                  onDelete={() => handleDelete(msg)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}