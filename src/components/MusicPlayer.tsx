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
      <section aria-label="Music" className="rounded-[20px] border border-line bg-surface/70 p-3.5 shadow-soft sm:p-4">
        <div className="flex items-center gap-3.5">
          <img
            src={artwork.src || FALLBACK_ARTWORK}
            alt=""
            className="h-14 w-14 shrink-0 rounded-[12px] object-cover opacity-90"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] uppercase tracking-[0.22em] text-muted">now playing</p>
            <p className="font-serif text-[19px] leading-tight text-ink">nothing yet</p>
            <p className="truncate text-[12px] text-muted">a song will live here soon.</p>
          </div>
          <Music2 className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
        </div>
      </section>
    )
  }

  const progress = duration > 0 ? (time / duration) * 100 : 0
  const volumePercent = muted ? 0 : volume * 100

  return (
    <section
      aria-label="Music player"
      className="rounded-[20px] border border-line bg-surface/75 p-3.5 shadow-soft backdrop-blur-sm sm:p-4"
    >
      <audio
        ref={audioRef}
        src={audio.src || undefined}
        preload="metadata"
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

      <div className="flex items-center gap-3.5">
        <div className="relative shrink-0">
          <img
            src={artwork.src || FALLBACK_ARTWORK}
            alt=""
            className="h-14 w-14 rounded-[12px] object-cover shadow-sm"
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
          <p className="text-[9.5px] uppercase tracking-[0.22em] text-muted">now playing</p>
          <p className="truncate font-serif text-[19px] leading-tight text-ink">{track.title || 'Untitled'}</p>
          <p className="truncate text-[12px] text-muted">{track.artist || 'Unknown artist'}</p>
        </div>

        <button
          type="button"
          onClick={toggle}
          disabled={audio.loading || !audio.src}
          aria-label={playing ? 'Pause music' : 'Play music'}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink shadow-soft transition hover:scale-[1.04] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {audio.loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : playing ? (
            <Pause className="h-4 w-4" fill="currentColor" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
          )}
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2.5">
        <span className="w-8 text-right text-[10px] tabular-nums text-muted">{formatTime(time)}</span>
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
        <span className="w-8 text-[10px] tabular-nums text-muted">{formatTime(duration)}</span>

        <div className="hidden items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="grid h-7 w-7 place-items-center text-muted transition hover:text-ink"
          >
            {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={muted ? 0 : volume}
            onChange={changeVolume}
            aria-label="Volume"
            className="music-range w-14"
            style={{
              background: `linear-gradient(to right, var(--c-ink) ${volumePercent}%, var(--c-line) ${volumePercent}%)`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="grid h-8 w-8 place-items-center text-muted transition hover:text-ink sm:hidden"
        >
          {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-[11px] text-muted">
          This track couldn't be played. Try again, or replace it in the admin dashboard.
        </p>
      )}
    </section>
  )
}
