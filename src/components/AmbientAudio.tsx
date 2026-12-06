import { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

export function AmbientAudio() {
  const { data } = useStore()
  const audio = useMediaUrl(data.track.audioUrl)
  const ref = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || !audio.src) return
    const media = element

    media.volume = 0.7
    let disposed = false
    const events = ['pointerdown', 'touchstart', 'keydown'] as const

    const removeGestureListeners = () =>
      events.forEach((event) => document.removeEventListener(event, onGesture, true))

    function start() {
      if (disposed) return
      media
        .play()
        .then(() => removeGestureListeners())
        .catch(() => undefined)
    }

    function onGesture() {
      start()
    }

    events.forEach((event) => document.addEventListener(event, onGesture, true))
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (!coarsePointer && window.innerWidth >= 640) start()

    return () => {
      disposed = true
      removeGestureListeners()
      media.pause()
    }
  }, [audio.src])

  const toggle = () => {
    const element = ref.current
    if (!element) return

    if (muted || !playing) {
      element.muted = false
      setMuted(false)
      void element.play().catch(() => undefined)
      return
    }

    element.muted = true
    setMuted(true)
  }

  if (!data.features.music || !audio.src) return null

  const silent = muted || !playing

  return (
    <>
      <audio
        ref={ref}
        src={audio.src}
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="hidden"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={silent ? 'Play music' : 'Mute music'}
        title={silent ? 'Play music' : 'Mute music'}
        className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:text-ink active:scale-95 sm:h-10 sm:w-10"
      >
        {silent ? (
          <VolumeX className="h-5 w-5" strokeWidth={1.6} />
        ) : (
          <Volume2 className="h-5 w-5" strokeWidth={1.6} />
        )}
      </button>
    </>
  )
}
