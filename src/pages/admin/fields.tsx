import { useRef, type ReactNode } from 'react'
import { Upload, type LucideIcon } from 'lucide-react'
import { cn } from '../../lib/utils'

export function AdminCard({
  title,
  description,
  action,
  children,
  icon: Icon,
  kicker,
  tone = 'default',
  className,
}: {
  title: string
  description?: string
  action?: ReactNode
  children: ReactNode
  icon?: LucideIcon
  kicker?: string
  tone?: 'default' | 'danger'
  className?: string
}) {
  return (
    <section
      className={cn(
        'studio-card rounded-[18px] p-4 sm:rounded-[26px] sm:p-6',
        tone === 'danger' && 'border-[var(--studio-danger)]',
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex min-w-0 items-start gap-3">
          {Icon && (
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] text-[var(--studio-accent)]">
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </span>
          )}
          <div className="min-w-0">
            {kicker && (
              <p className="text-[9px] uppercase tracking-[0.2em] text-[var(--studio-muted)]">{kicker}</p>
            )}
            <h2 className="studio-display text-[22px] leading-[0.95] text-[var(--studio-ink)] sm:text-[28px]">
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 max-w-[52ch] text-[12px] text-[var(--studio-muted)] sm:text-[13px]">
                {description}
              </p>
            )}
          </div>
        </div>
        {action && <div className="flex shrink-0 flex-wrap gap-2">{action}</div>}
      </div>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  )
}

export function StatTile({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string | number
  icon?: LucideIcon
}) {
  return (
    <div className="min-w-0 rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.16em] text-[var(--studio-muted)]">
        {Icon && <Icon className="h-3 w-3" strokeWidth={1.8} />}
        <span className="truncate">{label}</span>
      </div>
      <p className="studio-display mt-1 truncate text-[22px] leading-none text-[var(--studio-ink)]">
        {value}
      </p>
    </div>
  )
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: { value: T; label: string; icon?: LucideIcon }[]
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] p-1">
      {options.map((option) => {
        const Icon = option.icon
        const active = value === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={cn(
              'studio-tab flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border-transparent bg-transparent px-3 text-[11px] uppercase tracking-[0.1em]',
              active
                ? 'bg-[var(--studio-panel-strong)] text-[var(--studio-ink)] shadow-sm'
                : 'text-[var(--studio-muted)] hover:text-[var(--studio-ink)]',
            )}
          >
            {Icon && <Icon className="h-3.5 w-3.5" strokeWidth={1.8} />}
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  hint,
}: {
  icon: LucideIcon
  title: string
  hint?: string
}) {
  return (
    <div className="flex flex-col items-center rounded-[16px] border border-dashed border-[var(--studio-line)] bg-[var(--studio-panel)] px-4 py-8 text-center">
      <span className="grid h-11 w-11 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] text-[var(--studio-muted)]">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </span>
      <p className="mt-3 text-[13px] text-[var(--studio-ink)]">{title}</p>
      {hint && <p className="mt-1 max-w-[36ch] text-[11px] text-[var(--studio-muted)]">{hint}</p>}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.12em] text-[var(--studio-muted)]">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-[11px] text-[var(--studio-muted)]">{hint}</p>}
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
    <div className="flex items-center justify-between gap-4 py-1">
      <div className="min-w-0">
        <div className="text-[13px] text-[var(--studio-ink)]">{label}</div>
        {description && <div className="mt-0.5 text-[11px] text-[var(--studio-muted)]">{description}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-accent)]"
        style={{
          position: 'relative',
          display: 'block',
          width: 48,
          height: 28,
          padding: 0,
          border: 0,
          borderRadius: 999,
          background: checked ? 'var(--studio-switch)' : 'var(--studio-line-strong)',
          transition: 'background-color 0.22s ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: 2,
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#ffffff',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.25)',
            transform: `translateX(${checked ? 20 : 0}px)`,
            transition: 'transform 0.22s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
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
        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[12px] text-[var(--studio-ink)] transition hover:border-[var(--studio-line-strong)] disabled:opacity-50"
      >
        <Upload className="h-3.5 w-3.5" />
        {busy ? 'uploading…' : label}
      </button>
    </>
  )
}
