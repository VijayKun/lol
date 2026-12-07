import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import { Loader2, Play, X } from 'lucide-react'
import type { Story } from '../types'
import { useMediaUrl } from '../lib/useMediaUrl'
import { formatRelative } from '../lib/utils'

const IMAGE_DURATION = 6000

interface StoryViewerProps {
  stories: Story[]
  initialIndex: number
  ownerName: string
  ownerAvatar: string
  onClose: () => void
}

export function StoryViewer({ stories, initialIndex, ownerName, ownerAvatar, onClose }: StoryViewerProps) {
  const [index, setIndex] = useState(() =>
    Math.min(Math.max(initialIndex, 0), Math.max(stories.length - 1, 0)),
  )
  const [paused, setPaused] = useState(false)
  const [token, setToken] = useState(0)
  const [videoProgress, setVideoProgress] = useState(0)
  const [needsTap, setNeedsTap] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const pressStart = useRef<{ time: number; x: number; y: number } | null>(null)

  const current: Story | undefined = stories[index]
  const media = useMediaUrl(current?.mediaUrl ?? '')
  const avatar = useMediaUrl(ownerAvatar)

  const goNext = useCallback(() => {
    if (index >= stories.length - 1) {
      onClose()
      return
    }
    setIndex(index + 1)
  }, [index, stories.length, onClose])

  const goPrev = useCallback(() => {
    if (index <= 0) {
      setToken((value) => value + 1)
      return
    }
    setIndex(index - 1)
  }, [index])

  useEffect(() => {
    setVideoProgress(0)
    setPaused(false)
    setNeedsTap(false)
  }, [index])

  const playVideo = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.playsInline = true
    const result = video.play()
    if (result) {
      result.then(() => setNeedsTap(false)).catch(() => setNeedsTap(true))
    }
  }, [])

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        goNext()
      } else if (event.key === 'ArrowLeft') {
        goPrev()
      } else if (event.key === ' ') {
        event.preventDefault()
        setPaused((value) => !value)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev, onClose])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (paused) {
      video.pause()
      return
    }
    playVideo()
  }, [paused, media.src, index, token, playVideo])

  if (!current) return null

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pressStart.current = { time: performance.now(), x: event.clientX, y: event.clientY }
    setPaused(true)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const started = pressStart.current
    pressStart.current = null
    setPaused(false)
    if (!started) return

    const elapsed = performance.now() - started.time
    const dx = event.clientX - started.x
    const dy = event.clientY - started.y
    const horizontal = Math.abs(dx) > Math.abs(dy)

    if (!horizontal && dy > 90) {
      onClose()
      return
    }
    if (horizontal && Math.abs(dx) > 50) {
      if (dx < 0) goNext()
      else goPrev()
      return
    }
    if (elapsed > 240) return

    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    if (ratio < 1 / 3) goPrev()
    else goNext()
  }

  const stopPress = () => {
    pressStart.current = null
    setPaused(false)
  }

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-0 backdrop-blur-[2px] sm:p-6">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`Stories from ${ownerName}`}
        className="relative z-10 flex h-svh w-full max-w-[432px] animate-fade-in flex-col overflow-hidden overscroll-contain bg-black outline-none sm:h-[min(92svh,820px)] sm:rounded-[24px] sm:shadow-soft"
      >
        <div className="absolute inset-0 overflow-hidden bg-[#141310]">
          {!media.src ? (
            <div className="grid h-full w-full place-items-center text-white/40">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : current.mediaType === 'video' ? (
            <video
              key={`${current.id}-${token}`}
              ref={videoRef}
              src={media.src}
              className="absolute inset-0 h-full w-full object-cover"
              playsInline
              muted
              autoPlay
              loop
              preload="auto"
              onLoadedData={playVideo}
              onCanPlay={playVideo}
              onTimeUpdate={(event) => {
                const { currentTime, duration } = event.currentTarget
                setVideoProgress(duration > 0 ? currentTime / duration : 0)
                if (currentTime > 0) setNeedsTap(false)
              }}
              onLoadedMetadata={() => setVideoProgress(0)}
              onEnded={goNext}
            />
          ) : (
            <img
              key={`${current.id}-${token}`}
              src={media.src}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-contain max-w-full max-h-full"
              draggable={false}
            />
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/70 via-black/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <div
            className="absolute inset-0 z-20 cursor-pointer touch-none"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerLeave={stopPress}
            onPointerCancel={stopPress}
            role="presentation"
          />

          {needsTap && current.mediaType === 'video' && !paused && (
            <button
              type="button"
              onClick={playVideo}
              aria-label="Play video"
              className="absolute inset-0 z-40 m-auto grid h-16 w-16 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75 active:scale-95"
            >
              <Play className="h-7 w-7 translate-x-0.5" fill="currentColor" />
            </button>
          )}
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 flex gap-1.5 px-3"
          style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
        >
          {stories.map((story, storyIndex) => (
            <div key={story.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
              {storyIndex < index && <div className="h-full w-full bg-white/90" />}
              {storyIndex === index &&
                (current.mediaType === 'image' ? (
                  <div
                    key={`${current.id}-${token}`}
                    className="h-full w-full origin-left bg-white/95"
                    style={{
                      animation: `rogor-story-progress ${IMAGE_DURATION}ms linear forwards`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                    onAnimationEnd={goNext}
                  />
                ) : (
                  <div
                    className="h-full bg-white/95 transition-[width] duration-150 ease-linear"
                    style={{ width: `${videoProgress * 100}%` }}
                  />
                ))}
            </div>
          ))}
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center gap-2.5 px-4"
          style={{ paddingTop: 'calc(env(safe-area-inset-top) + 2.4rem)' }}
        >
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white/20 ring-1 ring-white/50">
            {avatar.src && <img src={avatar.src} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="min-w-0 flex-1 leading-tight text-white">
            <p className="truncate text-[15px] font-semibold">{ownerName}</p>
            <p className="text-[12px] text-white/60">{formatRelative(current.createdAt)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stories"
            className="pointer-events-auto grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-5"
          style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
        >
          <p className="font-serif text-[26px] font-medium leading-tight text-white/95">{current.title}</p>
          <p className="mt-1.5 text-[12px] uppercase tracking-[0.18em] text-white/50">
            {index + 1} / {stories.length}
          </p>
        </div>
      </div>
    </div>
  )
}
