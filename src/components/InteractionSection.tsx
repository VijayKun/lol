import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useStore } from '../store'
import { SectionLabel } from './SectionLabel'
import { ConfessionForm } from './ConfessionForm'
import { MessageForm } from './MessageForm'
import { Elsewhere } from './Elsewhere'
import { Modal } from './Modal'

type Panel = 'confession' | 'message' | 'elsewhere' | null
type OptionKey = Exclude<Panel, null>

interface Option {
  key: OptionKey
  title: string
  description: string
}

export function InteractionSection() {
  const { data } = useStore()
  const [panel, setPanel] = useState<Panel>(null)

  const options: Option[] = []
  if (data.features.confessions) {
    options.push({ key: 'confession', title: 'confess something', description: 'an anonymous note, if you would like.' })
  }
  if (data.features.messages) {
    options.push({ key: 'message', title: 'leave a message', description: 'say hello, leave a small trace.' })
  }
  if (data.features.elsewhere && data.socials.length > 0) {
    options.push({ key: 'elsewhere', title: 'find me elsewhere', description: 'the other places i exist.' })
  }

  if (options.length === 0) return null

  const close = () => setPanel(null)
  const glows = ['bg-blush/20', 'bg-lilac/20', 'bg-mist/20']

  return (
    <section aria-label="Interactions" className="mt-14 sm:mt-16">
      <SectionLabel>little things</SectionLabel>

      <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
        {options.map((option, index) => (
          <button
            key={option.key}
            type="button"
            onClick={() => setPanel(option.key)}
            className="group relative w-full overflow-hidden rounded-[24px] border border-line bg-surface/55 p-5 text-left transition duration-300 hover:border-line-strong hover:bg-surface active:scale-[0.995] sm:p-6"
          >
            <span
              aria-hidden="true"
              className={[
                'pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl transition duration-500 group-hover:scale-125',
                glows[index % glows.length],
              ].join(' ')}
            />

            <span className="relative flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-line bg-bg/70 font-serif text-[16px] tabular-nums text-muted sm:h-12 sm:w-12 sm:text-[17px]">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-serif text-[26px] font-medium leading-[1.05] tracking-[-0.02em] text-ink sm:text-[30px]">
                  {option.title}
                </span>
                <span className="mt-2 block text-[15px] leading-relaxed text-muted">
                  {option.description}
                </span>
              </span>

              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-muted transition duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <ConfessionForm open={panel === 'confession'} onClose={close} />
      <MessageForm open={panel === 'message'} onClose={close} />
      <Modal
        open={panel === 'elsewhere'}
        onClose={close}
        title="find me elsewhere"
        subtitle="the other places i exist."
      >
        <Elsewhere />
      </Modal>
    </section>
  )
}
