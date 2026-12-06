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
    <section className="studio-card rounded-[16px] sm:rounded-[24px] p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h2 className="studio-display text-[22px] sm:text-[28px] leading-[0.95] text-[var(--studio-ink)]">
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
      <div className="mt-4 sm:mt-5 space-y-4">{children}</div>
    </section>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-[12px] uppercase tracking-[0.1em] text-[var(--studio-muted)]">
        {label}
      </label>
      {children}
      {hint && (
        <p className="mt-1 text-[11px] text-[var(--studio-muted)]">
          {hint}
        </p>
      )}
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
    <div className="flex items-center justify-between rounded-[16px] border border-[var(--studio-line)] bg-[var(--studio-panel)] px-4 py-3 transition hover:border-[var(--studio-line-strong)]">
      <div>
        <div className="text-[14px] text-[var(--studio-ink)]">{label}</div>
        {description && (
          <div className="text-[12px] text-[var(--studio-muted)]">{description}</div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative h-6 w-11 rounded-full transition"
        style={{
          backgroundColor: checked ? 'var(--studio-accent)' : 'var(--studio-line)',
        }}
      >
        <span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform"
          style={{ transform: checked ? 'translateX(14px)' : 'translateX(1px)' }}
        />
      </button>
    </div>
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
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[13px] text-[var(--studio-ink)] transition hover:border-[var(--studio-line-strong)] disabled:opacity-50"
      >
        <Upload className="h-4 w-4" />
        {busy ? 'uploading…' : label}
      </button>
    </>
  )
}