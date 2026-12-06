import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

export function ProfileSection() {
  const { data } = useStore()
  const avatar = useMediaUrl(data.profile.avatarUrl)

  return (
    <section className="flex flex-col items-center pt-7 text-center sm:pt-11">
      <div className="relative">
        <div className="rounded-full border border-line bg-surface/70 p-1.5 shadow-soft">
          <div className="h-24 w-24 overflow-hidden rounded-full bg-surface sm:h-28 sm:w-28">
            {avatar.src ? (
              <img
                src={avatar.src}
                alt={data.profile.name}
                className="h-full w-full object-cover"
                loading="eager"
                decoding="async"
              />
            ) : (
              <div className="h-full w-full animate-pulse bg-surface-2" />
            )}
          </div>
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-bg bg-sage shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-ink/40" />
        </span>
      </div>

      <h1 className="mt-6 font-serif text-[46px] leading-[0.96] tracking-[-0.01em] text-ink sm:text-[58px]">
        {data.profile.name}
      </h1>

      <p className="mt-4 max-w-[33ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
        {data.profile.bio}
      </p>

      {data.profile.location && (
        <p className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted/90">
          <span className="h-1 w-1 rounded-full bg-blush" />
          {data.profile.location}
        </p>
      )}
    </section>
  )
}
