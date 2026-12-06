import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Loader2, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'
import { formatTime } from '../lib/utils'

const FALLBACK_ARTWORK = '/sample/album.svg'

export function MusicPlayer() {
  const { data } = useStore()
  const track = data.track
  const audio = useMediaUrl(track.audioUrl)
  const artwork = useMediaUrl(track.artworkUrl)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    setTime(0)
    setDuration(0)
    setPlaying(false)
    setError(false)
  }, [audio.src])

  useEffect(() => {
    const element = audioRef.current
    if (!element) return
    element.volume = volume
    element.muted = muted
  }, [volume, muted, audio.src])

  const toggle = async () => {
    const element = audioRef.current
    if (!element || !audio.src) return
    if (element.paused) {
      try {
        setError(false)
        await element.play()
      } catch {
        setError(true)
      }
    } else {
      element.pause()
    }
  }

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const element = audioRef.current
    if (!element) return
    const value = Number(event.target.value)
    element.currentTime = value
    setTime(value)
  }

  const changeVolume = (event: ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(event.target.value))
  }

  if (!track.audioUrl) {
    return (
      <section aria-label="Music" className="rounded-[22px] border border-line bg-surface/70 p-4 shadow-soft sm:p-5">
        <div className="flex items-center gap-4">
          <img
            src={artwork.src || FALLBACK_ARTWORK}
            alt=""
            className="h-[68px] w-[68px] shrink-0 rounded-[16px] object-cover opacity-90 sm:h-[76px] sm:w-[76px]"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted">music</p>
            <p className="font-serif text-[24px] font-medium leading-tight text-ink">nothing yet</p>
            <p className="truncate text-[14px] text-muted">a song will live here soon.</p>
          </div>
          <Music2 className="h-6 w-6 shrink-0 text-muted" strokeWidth={1.5} />
        </div>
      </section>
    )
  }

  const progress = duration > 0 ? (time / duration) * 100 : 0
  const volumePercent = muted ? 0 : volume * 100

  return (
    <section
      aria-label="Music player"
      className="rounded-[22px] border border-line bg-surface/75 p-4 shadow-soft backdrop-blur-sm sm:p-5"
    >
      <audio
        ref={audioRef}
        src={audio.src || undefined}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onEnded={() => {
          setPlaying(false)
          setTime(0)
        }}
        onError={() => {
          setError(true)
          setPlaying(false)
        }}
      />

      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <img
            src={artwork.src || FALLBACK_ARTWORK}
            alt=""
            className="h-[72px] w-[72px] rounded-[16px] object-cover shadow-sm sm:h-[80px] sm:w-[80px]"
          />
          {playing && (
            <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-bg shadow-sm">
              <span className="flex items-end gap-[2px]">
                <span className="h-2 w-[2px] animate-pulse rounded-full bg-blush" />
                <span className="h-1 w-[2px] animate-pulse rounded-full bg-lilac" />
                <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-mist" />
              </span>
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {playing ? 'now playing' : 'press play'}
          </p>
          <p className="line-clamp-2 font-serif text-[24px] font-medium leading-tight text-ink sm:text-[26px]">
            {track.title || 'Untitled'}
          </p>
          <p className="truncate text-[14px] text-muted">{track.artist || 'Unknown artist'}</p>
        </div>

        <button
          type="button"
          onClick={toggle}
          disabled={audio.loading || !audio.src}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent text-accent-ink shadow-soft transition hover:scale-[1.04] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {audio.loading ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : playing ? (
            <Pause className="h-6 w-6" fill="currentColor" />
          ) : (
            <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
          )}
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="w-9 text-right text-[12px] tabular-nums text-muted">{formatTime(time)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(time, duration || 0)}
          onChange={seek}
          aria-label="Song progress"
          className="music-range flex-1"
          style={{
            background: `linear-gradient(to right, var(--c-ink) ${progress}%, var(--c-line) ${progress}%)`,
          }}
        />
        <span className="w-9 text-[12px] tabular-nums text-muted">{formatTime(duration)}</span>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="grid h-10 w-10 place-items-center text-muted transition hover:text-ink"
          >
            {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={changeVolume}
            aria-label="Volume"
            className="music-range w-20"
            style={{
              background: `linear-gradient(to right, var(--c-ink) ${volumePercent}%, var(--c-line) ${volumePercent}%)`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="grid h-11 w-11 place-items-center text-muted transition hover:text-ink sm:hidden"
        >
          {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-[13px] text-muted">
          This track couldn't be played. Try again, or replace it in the admin dashboard.
        </p>
      )}
    </section>
  )
}
