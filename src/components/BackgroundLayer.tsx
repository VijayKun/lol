import { useEffect, useRef, useState } from 'react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

export function BackgroundLayer() {
  const { data } = useStore()
  const background = data.background
  const media = useMediaUrl(background.mediaUrl)
  const fallback = useMediaUrl(background.fallbackUrl)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)

  useEffect(() => {
    setVideoFailed(false)
  }, [background.mediaUrl])

  useEffect(() => {
    if (background.type !== 'video') return
    const video = videoRef.current
    if (!video) return
    video.play().catch(() => undefined)
  }, [background.type, media.src])

  useEffect(() => {
    if (background.type !== 'video') return
    const retry = () => {
      const video = videoRef.current
      if (video && video.paused) video.play().catch(() => undefined)
    }
    window.addEventListener('pointerdown', retry, { once: true })
    window.addEventListener('touchstart', retry, { once: true })
    window.addEventListener('keydown', retry, { once: true })
    return () => {
      window.removeEventListener('pointerdown', retry)
      window.removeEventListener('touchstart', retry)
      window.removeEventListener('keydown', retry)
    }
  }, [background.type, media.src])

  const baseColor = background.color === 'auto' ? 'var(--c-bg)' : background.color
  const tint = background.overlayTint === 'dark' ? '#0b0b09' : '#f6f1e6'
  const showOverlay = background.type !== 'color' || background.color !== 'auto'
  const mediaStyle = {
    filter: background.blur > 0 ? `blur(${background.blur}px)` : undefined,
    transform: background.blur > 0 ? 'scale(1.06)' : undefined,
  }

  const showVideo = background.type === 'video' && Boolean(media.src) && !videoFailed
  const showImage = background.type === 'image' && Boolean(media.src)
  const showFallback = background.type === 'video' && Boolean(fallback.src)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {showFallback && (
        <img
          src={fallback.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          decoding="async"
        />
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

      {showVideo && (
        <video
          key={media.src}
          ref={videoRef}
          src={media.src}
          poster={fallback.src || undefined}
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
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
