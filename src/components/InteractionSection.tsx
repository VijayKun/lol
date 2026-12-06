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

  return (
    <section aria-label="Interactions" className="mt-12 sm:mt-16">
      <SectionLabel>little things</SectionLabel>

      <div className="mt-4">
        {options.map((option, index) => (
          <button
            key={option.key}
            type="button"
            onClick={() => setPanel(option.key)}
            className="group flex w-full items-center gap-4 border-b border-line py-5 text-left first:border-t sm:py-6"
          >
            <span className="w-6 shrink-0 font-serif text-[13px] tabular-nums text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-serif text-[23px] leading-tight text-ink transition duration-300 group-hover:italic sm:text-[26px]">
                {option.title}
              </span>
              <span className="mt-1 block text-[12px] text-muted">{option.description}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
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
