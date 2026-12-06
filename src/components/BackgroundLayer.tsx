import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

const DEFAULT_MOBILE_VIDEO = '/dtla-night-540.mp4'
const DEFAULT_DESKTOP_VIDEO = '/dtla-night.mp4'

type NetworkInformation = {
  saveData?: boolean
  effectiveType?: string
}

export function BackgroundLayer() {
  const { data } = useStore()
  const background = data.background
  const media = useMediaUrl(background.mediaUrl)
  const fallback = useMediaUrl(background.fallbackUrl)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [canAutoplay, setCanAutoplay] = useState(false)

  useEffect(() => {
    const onFirstInteraction = () => {
      setCanAutoplay(true)
      window.removeEventListener('touchstart', onFirstInteraction)
      window.removeEventListener('click', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }

    window.addEventListener('touchstart', onFirstInteraction, { passive: true })
    window.addEventListener('click', onFirstInteraction, { passive: true })
    window.addEventListener('keydown', onFirstInteraction, { passive: true })

    return () => {
      window.removeEventListener('touchstart', onFirstInteraction)
      window.removeEventListener('click', onFirstInteraction)
      window.removeEventListener('keydown', onFirstInteraction)
    }
  }, [])

  useEffect(() => {
    setVideoFailed(false)
    setShouldLoadVideo(false)

    if (background.type !== 'video' || !media.src) return

    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = connection?.saveData
    const slowNetwork = /(^|-)2g$/.test(connection?.effectiveType ?? '')
    if (reducedMotion || saveData || slowNetwork) return

    const timer = window.setTimeout(
      () => setShouldLoadVideo(true),
      window.matchMedia('(max-width: 639px)').matches ? 300 : 250,
    )
    return () => window.clearTimeout(timer)
  }, [background.type, media.src])

  useEffect(() => {
    if (!shouldLoadVideo || background.type !== 'video') return
    const video = videoRef.current
    if (!video) return

    const tryPlay = () => {
      video.play().catch(() => setVideoFailed(true))
    }

    if (canAutoplay) {
      tryPlay()
    } else {
      const onInteraction = () => {
        tryPlay()
        window.removeEventListener('touchstart', onInteraction)
        window.removeEventListener('click', onInteraction)
      }
      window.addEventListener('touchstart', onInteraction, { once: true })
      window.addEventListener('click', onInteraction, { once: true })
    }
  }, [background.type, media.src, shouldLoadVideo, canAutoplay])

  useEffect(() => {
    if (!shouldLoadVideo || background.type !== 'video') return
    const video = videoRef.current
    if (!video) return

    const retry = () => {
      if (video.paused) video.play().catch(() => undefined)
    }
    window.addEventListener('pointerdown', retry, { once: true })
    window.addEventListener('touchstart', retry, { once: true })
    window.addEventListener('keydown', retry, { once: true })

    return () => {
      window.removeEventListener('pointerdown', retry)
      window.removeEventListener('touchstart', retry)
      window.removeEventListener('keydown', retry)
    }
  }, [background.type, media.src, shouldLoadVideo])

  useEffect(() => {
    if (!shouldLoadVideo) return
    const onVisibility = () => {
      const video = videoRef.current
      if (!video) return
      if (document.hidden) video.pause()
      else video.play().catch(() => undefined)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [shouldLoadVideo])

  const baseColor = background.color === 'auto' ? 'var(--c-bg)' : background.color
  const tint = background.overlayTint === 'dark' ? '#0b0b09' : '#f6f1e6'
  const showOverlay = background.type !== 'color' || background.color !== 'auto'
  const mediaStyle = {
    filter: background.blur > 0 ? `blur(${background.blur}px)` : undefined,
    transform: background.blur > 0 ? 'scale(1.06)' : undefined,
  }

  const isDefaultVideo = media.src === DEFAULT_MOBILE_VIDEO || media.src === DEFAULT_DESKTOP_VIDEO
  const showVideo = background.type === 'video' && Boolean(media.src) && !videoFailed
  const showImage = background.type === 'image' && Boolean(media.src)
  const showFallback = background.type === 'video' && Boolean(fallback.src)

  const shouldPlayVideo = showVideo && shouldLoadVideo

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {showVideo && !shouldPlayVideo && showFallback && (
        <img
          src={fallback.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          decoding="async"
          fetchPriority="high"
        />
      )}

      {showFallback && !showVideo && (
        <img
          src={fallback.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          decoding="async"
          fetchPriority="high"
        />
      )}

      {showVideo && shouldPlayVideo && (
        <video
          key={media.src}
          ref={videoRef}
          src={isDefaultVideo ? undefined : media.src}
          poster={fallback.src || undefined}
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={() => {}}
          onError={() => setVideoFailed(true)}
        >
          {isDefaultVideo && (
            <>
              <source src={DEFAULT_DESKTOP_VIDEO} media="(min-width: 640px)" />
              <source src={DEFAULT_MOBILE_VIDEO} />
            </>
          )}
        </video>
      )}

      {showImage && (
        <img
          src={media.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          decoding="async"
        />
      )}

      {showOverlay && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ backgroundColor: tint, opacity: background.overlay }}
        />
      )}
    </div>
  )
}