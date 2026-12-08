import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  variant?: 'default' | 'dark'
}

export function Modal({ open, onClose, title, subtitle, children, variant = 'default' }: ModalProps) {
  const dark = variant === 'dark'
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className={dark ? 'absolute inset-0 animate-fade-in bg-black/70 backdrop-blur-sm' : 'absolute inset-0 animate-fade-in bg-ink/40 backdrop-blur-md'}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={
          dark
            ? 'relative z-10 flex max-h-[92svh] w-full max-w-[480px] animate-rise flex-col overflow-hidden rounded-t-[24px] border border-[#262626] bg-[#111111] text-white outline-none shadow-2xl sm:rounded-[20px]'
            : 'glass-strong relative z-10 flex max-h-[92svh] w-full max-w-[480px] animate-rise flex-col overflow-hidden rounded-t-[28px] outline-none sm:rounded-[24px]'
        }
      >
        <div className={dark ? 'flex items-start justify-between gap-4 border-b border-[#262626] px-6 pb-5 pt-6 sm:px-7' : 'flex items-start justify-between gap-4 border-b border-line px-6 pb-5 pt-6 sm:px-7'}>
          <div>
            <h2 className={dark ? 'text-[24px] font-semibold leading-tight text-white sm:text-[28px]' : 'font-serif text-[32px] font-medium leading-none text-ink'}>{title}</h2>
            {subtitle && <p className={dark ? 'mt-2 text-[13px] text-[#8f8f8f]' : 'mt-2.5 text-[15px] text-muted'}>{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={dark ? 'grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#8f8f8f] transition hover:bg-[#1c1c1c] hover:text-white active:scale-95' : 'grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted transition hover:bg-bg hover:text-ink active:scale-95'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-6 py-6 pb-[calc(1.5rem_+_env(safe-area-inset-bottom))] sm:px-7 sm:pb-6">
          {children}
        </div>
      </div>
    </div>
  )
}
