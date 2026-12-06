import { useEffect, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { useStore } from '../store'
import { Modal } from './Modal'

export function MessageForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addMessage } = useStore()
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (open) setSent(false)
  }, [open])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = text.trim()
    if (value.length < 2) return
    addMessage(name, value)
    setName('')
    setText('')
    setSent(true)
  }

  return (
    <Modal open={open} onClose={onClose} title="leave a message" subtitle="a small note, kept gently.">
      {sent ? (
        <div className="py-4 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lilac/50 text-ink">
            <Check className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <p className="mt-4 font-serif text-[26px] font-medium text-ink">your message is here.</p>
          <p className="mt-2 text-[15px] text-muted">thank you for leaving a trace.</p>
          <button type="button" onClick={onClose} className="btn-primary mt-6 w-full sm:w-auto">
            close
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label htmlFor="message-name" className="label">
              your name (optional)
            </label>
            <input
              id="message-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={60}
              placeholder="a stranger, a friend"
              className="field"
            />
          </div>

          <div>
            <label htmlFor="message-text" className="label">
              your message
            </label>
            <textarea
              id="message-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={4}
              maxLength={600}
              placeholder="say hello…"
              className="field resize-none"
            />
            <div className="mt-1 flex justify-end text-[12px] text-muted">{text.length}/600</div>
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted">be kind, always.</p>
            <button
              type="submit"
              disabled={text.trim().length < 2}
              className="btn-primary w-full sm:w-auto"
            >
              send message
            </button>
          </div>
        </form>
      )}
    </Modal>
  )
}
