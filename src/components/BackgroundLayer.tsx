import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

const DEFAULT_MOBILE_VIDEO = '/dtla-night-540.mp4'
const DEFAULT_DESKTOP_VIDEO = '/dtla-night.mp4'

export function BackgroundLayer() {
  const { data } = useStore()
  const background = data.background
  const media = useMediaUrl(background.mediaUrl)
  const fallback = useMediaUrl(background.fallbackUrl)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoLoaded, setVideoLoaded] = useState(false)

  const baseColor = background.color === 'auto' ? 'var(--c-bg)' : background.color
  const tint = background.overlayTint === 'dark' ? '#0b0b09' : '#f6f1e6'
  const showOverlay = background.type !== 'color' || background.color !== 'auto'
  const mediaStyle = {
    filter: background.blur > 0 ? `blur(${background.blur}px)` : undefined,
    transform: background.blur > 0 ? 'scale(1.06)' : undefined,
  }

  const isDefaultVideo = media.src === DEFAULT_MOBILE_VIDEO || media.src === DEFAULT_DESKTOP_VIDEO
  const isVideo = background.type === 'video'
  const hasVideoSource = Boolean(media.src)

  const shouldShowFallback = isVideo && (videoFailed || !hasVideoSource)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isVideo || !hasVideoSource) return

    const tryPlay = () => {
      video.play().catch(() => setVideoFailed(true))
    }

    const onInteraction = () => {
      tryPlay()
      window.removeEventListener('touchstart', onInteraction)
      window.removeEventListener('click', onInteraction)
      window.removeEventListener('keydown', onInteraction)
    }

    video.addEventListener('loadeddata', () => {
      setVideoLoaded(true)
    })

    video.addEventListener('error', () => {
      setVideoFailed(true)
    })

    window.addEventListener('touchstart', onInteraction, { once: true })
    window.addEventListener('click', onInteraction, { once: true })
    window.addEventListener('keydown', onInteraction, { once: true })

    return () => {
      window.removeEventListener('touchstart', onInteraction)
      window.removeEventListener('click', onInteraction)
      window.removeEventListener('keydown', onInteraction)
    }
  }, [isVideo, hasVideoSource])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {(shouldShowFallback || (!videoLoaded && isVideo && hasVideoSource)) && fallback.src && (
        <img
          src={fallback.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          style={mediaStyle}
          decoding="async"
          fetchPriority="high"
        />
      )}

      {isVideo && hasVideoSource && (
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

      {!isVideo && background.type === 'image' && hasVideoSource && (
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