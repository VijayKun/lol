import { useEffect, useRef, useState } from 'react'
import { Check, X, MapPin } from 'lucide-react'
import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

function processBio(bio: string): string {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  let processed = bio.replace(urlRegex, (url) => {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer noreferrer nofollow noopener noreferrer" className="bio-link">${url}</a>`
  })
  return processed
}

export function ProfileSection() {
  const { data } = useStore()
  const avatar = useMediaUrl(data.profile.avatarUrl)
  const [photoOpen, setPhotoOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const closePhoto = () => {
    setPhotoOpen(false)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!photoOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPhotoOpen(false)
        triggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [photoOpen])

  const bioLines = data.profile.bio ? data.profile.bio.split('\n') : []

  return (
    <>
      <section className="flex flex-col items-center pt-7 text-center sm:pt-11">
        <div className="relative">
          {avatar.src ? (
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setPhotoOpen(true)}
              aria-label="View profile photo"
              className="group block cursor-zoom-in rounded-full border border-line bg-surface/60 p-2 shadow-soft backdrop-blur-2xl transition hover:border-line-strong active:scale-[0.99]"
            >
              <span className="block h-28 w-28 overflow-hidden rounded-full bg-surface ring-2 ring-line sm:h-32 sm:w-32">
                <img
                  src={avatar.src}
                  alt={data.profile.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                  loading="eager"
                  decoding="async"
                />
              </span>
            </button>
          ) : (
            <div className="rounded-full border border-line bg-surface/60 p-2 shadow-soft backdrop-blur-2xl ring-2 ring-line sm:ring-4">
              <div className="h-28 w-28 animate-pulse rounded-full bg-surface-2 sm:h-32 sm:w-32" />
            </div>
          )}
            <span className="absolute -bottom-0.5 -right-0.5 grid h-7 w-7 animate-bounce delay-300 place-items-center rounded-full border-2 border-bg bg-[#2870DF] text-white shadow-sm">
            <Check className="h-3.5 w-3.5 stroke-[3] animate-pulse" />
          </span>
        </div>

        <h1 className="mt-6 font-serif text-[56px] font-semibold leading-[0.94] tracking-[-0.035em] text-ink sm:text-[72px]">
          {data.profile.name}
        </h1>

        {bioLines.length > 0 && (
          <div className="mt-4 max-w-[34ch] text-center">
            {bioLines.map((line, index) => {
              const processed = processBio(line.trim())
              const isLink = processed.includes('<a href=')
              return (
                <p 
                  key={index}
                  className="mb-2 text-[17px] leading-relaxed text-muted sm:text-[18px]"
                  dangerouslySetInnerHTML={{ __html: isLink ? processed : line }}
                />
              )
            })}
          </div>
        )}

        {data.profile.location && (
          <p className="mt-5 flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-muted/90">
            <MapPin className="h-3.5 w-3.5" />
            {data.profile.location}
          </p>
        )}
      </section>

      {photoOpen && avatar.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${data.profile.name} profile photo`}
          onClick={closePhoto}
          className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
<button
              type="button"
              onClick={closePhoto}
              aria-label="Close profile photo"
              autoFocus
              className="absolute right-[calc(0.75rem_+_env(safe-area-inset-right))] top-[calc(0.75rem_+_env(safe-area-inset-top))] z-20 grid h-11 w-11 place-items-center rounded-full bg-ink/10 text-ink/80 backdrop-blur transition hover:bg-ink/20 hover:text-ink active:scale-95"
            >
              <X className="h-6 w-6" />
            </button>
          <img
            src={avatar.src}
            alt={`${data.profile.name} profile photo`}
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 max-h-[calc(100svh-6rem)] max-w-full animate-rise rounded-[20px] object-contain shadow-soft sm:max-h-[86svh] sm:max-w-[86vw]"
          />
        </div>
      )}
    </>
  )
}
