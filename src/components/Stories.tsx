import { useState } from 'react'
import { STORY_FALLBACKS } from '../defaults'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'
import type { Story } from '../types'
import { SectionLabel } from './SectionLabel'
import { StoryViewer } from './StoryViewer'

function StoryThumb({
  story,
  index,
  onOpen,
}: {
  story: Story
  index: number
  onOpen: () => void
}) {
  const media = useMediaUrl(story.thumbnailUrl || story.mediaUrl)
  const [failed, setFailed] = useState(false)
  const fallback = STORY_FALLBACKS[index % STORY_FALLBACKS.length]
  const needsFallback = story.mediaType === 'video' && !story.thumbnailUrl
  const src = failed || needsFallback || !media.src ? fallback : media.src

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-[82px] shrink-0 snap-start flex-col items-center gap-2.5 active:scale-95 sm:w-[92px]"
      aria-label={`Open story: ${story.title}`}
    >
      <span className="story-ring block rounded-full p-[2.5px] transition duration-300 group-hover:shadow-[0_12px_30px_-14px_rgba(0,0,0,0.65)]">
        <span className="block rounded-full bg-bg p-[3.5px]">
          <span className="relative block h-[66px] w-[66px] overflow-hidden rounded-full bg-surface sm:h-[76px] sm:w-[76px]">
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
      <span className="w-full truncate text-center text-[13px] text-muted transition group-hover:text-ink">
        {story.title}
      </span>
    </button>
  )
}

export function Stories() {
  const { data } = useStore()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!data.features.stories || data.stories.length === 0) return null

  return (
    <section aria-label="Stories">
      <SectionLabel>stories</SectionLabel>

      <div className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:justify-center sm:gap-5 sm:scroll-px-0 sm:px-0">
        {data.stories.map((story, index) => (
          <StoryThumb key={story.id} story={story} index={index} onOpen={() => setOpenIndex(index)} />
        ))}
      </div>

      {openIndex !== null && (
        <StoryViewer
          stories={data.stories}
          initialIndex={openIndex}
          ownerName={data.profile.name}
          ownerAvatar={data.profile.avatarUrl}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  )
}
