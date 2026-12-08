import { useEffect, useState, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { useStore } from '../store'
import { Modal } from './Modal'

export function ConfessionForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { addConfession } = useStore()
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setSent(false)
      setError('')
    }
  }, [open])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = text.trim()
    if (value.length < 2 || cooldown || sending) return
    setSending(true)
    setError('')
    try {
      await addConfession(value)
      setText('')
      setSent(true)
      setCooldown(true)
      window.setTimeout(() => setCooldown(false), 15000)
    } catch (err) {
      console.error('Confession submit failed:', err)
      setError(`that note did not arrive. ${err instanceof Error ? err.message : 'try again.'}`)
    } finally {
      setSending(false)
    }
  }


  return (
    <Modal open={open} onClose={onClose} title="confess something" subtitle="no name, no login, no trace.">
      {sent ? (
        <div className="py-4 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage/50 text-ink">
            <Check className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <p className="mt-4 font-serif text-[26px] font-medium text-ink">it's safe with me.</p>
          <p className="mt-2 text-[15px] text-muted">thank you for trusting the quiet.</p>
          <button type="button" onClick={onClose} className="btn-primary mt-6 w-full sm:w-auto">
            close
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label htmlFor="confession-text" className="label">
              your confession
            </label>
            <textarea
              id="confession-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={6}
              maxLength={1000}
              placeholder="say it here — no name attached."
              className="field resize-none"
            />
            <div className="mt-1 flex items-center justify-between text-[12px] text-muted">
              <span>anonymous</span>
              <span>{text.length}/1000</span>
            </div>
            {error && <p className="mt-2 text-[12px] text-[#b4574a]">{error}</p>}
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted">no login. no trace.</p>
            <button
              type="submit"
              disabled={text.trim().length < 2 || cooldown || sending}
              className="btn-primary w-full sm:w-auto"
            >
              {sending ? 'sending…' : cooldown ? 'sent' : 'send quietly'}
            </button>

          </div>
        </form>
      )}
    </Modal>
  )
}
