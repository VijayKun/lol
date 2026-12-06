import type { ReactNode } from 'react'

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-7 bg-line-strong" />
      <span className="text-[12px] uppercase tracking-[0.22em] text-muted">{children}</span>
    </div>
  )
}
