import { BackgroundLayer } from '../components/BackgroundLayer'
import { FloatingSocials } from '../components/FloatingSocials'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { InteractionSection } from '../components/InteractionSection'
import { MusicPlayer } from '../components/MusicPlayer'
import { ProfileSection } from '../components/ProfileSection'
import { SectionLabel } from '../components/SectionLabel'
import { Stories } from '../components/Stories'
import { useStore } from '../store'

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

export function Home() {
  const { data } = useStore()
  const framed = data.background.type !== 'color' || data.background.color !== 'auto'

  return (
    <div className="relative min-h-svh">
      <BackgroundLayer />

      <div className="relative px-0 pb-[calc(7.5rem_+_env(safe-area-inset-bottom))] pt-[calc(0.75rem_+_env(safe-area-inset-top))] sm:px-6 sm:pb-10 sm:pt-12">
        <article
          className={[
            'mx-auto min-h-svh w-full max-w-[680px] px-5 py-6 sm:min-h-0 sm:px-12 sm:py-14',
            framed
              ? 'bg-bg/90 backdrop-blur-[2px] sm:rounded-[14px] sm:border sm:border-line sm:bg-bg sm:shadow-soft sm:backdrop-blur-none'
              : 'bg-bg',
          ].join(' ')}
        >
          <Header />

          <div className="mt-8 sm:mt-11">
            <ProfileSection />
          </div>

          {data.features.stories && data.stories.length > 0 && (
            <div className="mt-9 sm:mt-12">
              <Stories />
            </div>
          )}

          {data.features.music && (
            <div className="mt-10 sm:mt-14">
              <SectionLabel>listen</SectionLabel>
              <div className="mt-4">
                <MusicPlayer />
              </div>
            </div>
          )}

          <InteractionSection />

          <Footer />
        </article>
      </div>

      <FloatingSocials />

      {data.background.grain && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 opacity-[0.05] mix-blend-soft-light"
          style={{ backgroundImage: GRAIN }}
        />
      )}
    </div>
  )
}
