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
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches,
  )

  const baseColor = background.color === 'auto' ? 'var(--c-bg)' : background.color
  const tint = background.overlayTint === 'dark' ? '#0b0b09' : '#f6f1e6'
  const showOverlay = background.type !== 'color' || background.color !== 'auto'
  const mediaStyle = {
    filter: background.blur > 0 ? `blur(${background.blur}px)` : undefined,
    transform: background.blur > 0 ? 'scale(1.06)' : undefined,
  }

  const isDefaultVideo = media.src === DEFAULT_MOBILE_VIDEO || media.src === DEFAULT_DESKTOP_VIDEO
  const isVideo = background.type === 'video'
  const videoSrc = isDefaultVideo
    ? desktop
      ? DEFAULT_DESKTOP_VIDEO
      : DEFAULT_MOBILE_VIDEO
    : media.src
  const hasVideoSource = Boolean(videoSrc)

  const shouldShowFallback = isVideo && videoFailed

  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px)')
    const update = () => setDesktop(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !isVideo || !hasVideoSource) return
    setVideoFailed(false)

    const play = () => {
      video.muted = true
      video.playsInline = true
      const result = video.play()
      if (result) result.catch(() => undefined)
    }

    const fail = () => setVideoFailed(true)
    video.addEventListener('loadeddata', play)
    video.addEventListener('canplay', play)
    video.addEventListener('error', fail)
    play()

    return () => {
      video.removeEventListener('loadeddata', play)
      video.removeEventListener('canplay', play)
      video.removeEventListener('error', fail)
    }
  }, [isVideo, hasVideoSource, videoSrc])

  useEffect(() => {
    if (!isVideo) return
    const resume = () => {
      const video = videoRef.current
      if (video && video.paused) {
        video.muted = true
        const result = video.play()
        if (result) result.catch(() => undefined)
      }
    }
    document.addEventListener('pointerdown', resume)
    return () => document.removeEventListener('pointerdown', resume)
  }, [isVideo, videoSrc])

  const retryPlay = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.playsInline = true
    const result = video.play()
    if (result) result.catch(() => undefined)
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: baseColor }}
    >
      {(shouldShowFallback || videoFailed) && fallback.src && (
        <img
          src={fallback.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          style={mediaStyle}
          decoding="async"
          fetchPriority="high"
        />
      )}

      {isVideo && hasVideoSource && !videoFailed && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          poster={fallback.src || undefined}
          className="absolute inset-0 h-full w-full object-cover"
          style={mediaStyle}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onLoadedData={retryPlay}
          onCanPlay={retryPlay}
          onError={() => setVideoFailed(true)}
        />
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