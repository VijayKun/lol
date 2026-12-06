import type { ReactNode } from 'react'

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-px w-5 bg-line-strong" />
      <span className="text-[10px] uppercase tracking-[0.24em] text-muted">{children}</span>
    </div>
  )
}
