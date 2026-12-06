import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

export function AmbientAudio() {
  const { data } = useStore()
  const audio = useMediaUrl(data.track.audioUrl)
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || !audio.src) return

    element.volume = 0.7

    const tryPlayUnmuted = () => {
      element.muted = false
      element.play().catch(() => undefined)
    }

    const onInteraction = () => {
      tryPlayUnmuted()
      setPlaying(true)
      document.removeEventListener('touchstart', onInteraction, true)
      document.removeEventListener('click', onInteraction, true)
      document.removeEventListener('keydown', onInteraction, true)
    }

    document.addEventListener('touchstart', onInteraction, true)
    document.addEventListener('click', onInteraction, true)
    document.addEventListener('keydown', onInteraction, true)

    const isDesktop = window.matchMedia('(pointer: fine)').matches
    if (isDesktop && window.innerWidth >= 640) {
      tryPlayUnmuted()
      setPlaying(true)
    }

    return () => {
      element.pause()
      document.removeEventListener('touchstart', onInteraction, true)
      document.removeEventListener('click', onInteraction, true)
      document.removeEventListener('keydown', onInteraction, true)
    }
  }, [audio.src])

  const toggle = () => {
    const element = ref.current
    if (!element) return

    if (playing) {
      element.pause()
      setPlaying(false)
      return
    }

    element.muted = false
    setPlaying(true)
    element.play().catch(() => undefined)
  }

  if (!data.features.music || !audio.src) return null

  return (
    <>
      <audio
        ref={ref}
        src={audio.src}
        loop
        muted={false}
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="hidden"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={playing ? 'Pause music' : 'Play music'}
        className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:text-ink active:scale-95 sm:h-10 sm:w-10"
      >
        {playing ? (
          <VolumeX className="h-5 w-5" strokeWidth={1.6} />
        ) : (
          <Volume2 className="h-5 w-5" strokeWidth={1.6} />
        )}
      </button>
    </>
  )
}