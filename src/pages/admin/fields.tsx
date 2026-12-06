import { useRef, type ReactNode } from 'react'
import { Upload } from 'lucide-react'

export function AdminCard({
  title,
  description,
  action,
  children,
}: {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="studio-card rounded-[16px] sm:rounded-[24px] p-4 sm:p-5">
      <div className="flex flex-col gap-2.5 sm:gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h2 className="studio-display text-[24px] sm:text-[30px] leading-[0.95] text-[var(--studio-ink)]">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 max-w-[48ch] text-[12px] sm:text-[13px] text-[var(--studio-muted)]">
              {description}
            </p>
          )}
        </div>
        {action}
      </div>
      <div className="mt-3.5 sm:mt-4 space-y-4">{children}</div>
    </section>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <span className="label">{label}</span>
      {children}
      {hint && <p className="mt-1.5 text-[12px] text-[var(--studio-muted)]">{hint}</p>}
    </div>
  )
}

export function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string
  description?: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-[18px] border border-[var(--studio-line)] bg-[var(--studio-panel)] px-4 py-3 text-left transition hover:border-[var(--studio-line-strong)] min-h-[44px]"
    >
      <span>
        <span className="block text-[14px] text-[var(--studio-ink)] sm:text-[15px]">{label}</span>
        {description && (
          <span className="mt-1 block text-[12px] leading-snug text-[var(--studio-muted)]">{description}</span>
        )}
      </span>
      <span
        className={[
          'relative h-6 w-11 shrink-0 rounded-full transition',
          checked ? 'bg-[var(--studio-accent)]' : 'bg-[var(--studio-line-strong)]',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all',
            checked ? 'left-[22px]' : 'left-0.5',
          ].join(' ')}
        />
      </span>
    </button>
  )
}

export function UploadButton({
  accept,
  label,
  busy,
  onFile,
}: {
  accept: string
  label: string
  busy?: boolean
  onFile: (file: File) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) onFile(file)
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="btn-ghost disabled:opacity-50 min-h-[44px] px-3 text-[13px] sm:text-[14px]"
      >
        <Upload className="h-4 w-4" />
        {busy ? 'uploading…' : label}
      </button>
    </>
  )
}
