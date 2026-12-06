import { useStore } from '../store'
import { useMediaUrl } from '../lib/useMediaUrl'

export function ProfileSection() {
  const { data } = useStore()
  const avatar = useMediaUrl(data.profile.avatarUrl)

  return (
    <section className="flex flex-col items-center pt-7 text-center sm:pt-11">
      <div className="relative">
        <div className="rounded-full border border-line bg-surface/70 p-2 shadow-soft">
          <div className="h-28 w-28 overflow-hidden rounded-full bg-surface sm:h-32 sm:w-32">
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
        <span className="absolute -bottom-0.5 -right-0.5 grid h-7 w-7 place-items-center rounded-full border-2 border-bg bg-sage shadow-sm">
          <span className="h-2 w-2 rounded-full bg-ink/40" />
        </span>
      </div>

      <h1 className="mt-6 font-serif text-[56px] font-semibold leading-[0.94] tracking-[-0.035em] text-ink sm:text-[72px]">
        {data.profile.name}
      </h1>

      {data.profile.bio && (
        <p className="mt-4 max-w-[34ch] text-[17px] leading-relaxed text-muted sm:text-[18px]">
          {data.profile.bio}
        </p>
      )}

      {data.profile.location && (
        <p className="mt-5 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-muted/90">
          <span className="h-1.5 w-1.5 rounded-full bg-blush" />
          {data.profile.location}
        </p>
      )}
    </section>
  )
}
