import { useState } from 'react'
import { BookOpen, MessageCircle, Search, Trash2, X } from 'lucide-react'
import { useStore } from '../../store'
import { formatRelative } from '../../lib/utils'
import { AdminCard, Segmented } from './fields'
import { StoriesTab } from './StoriesTab'

type View = 'notes' | 'stories'
type CategoryFilter = 'all' | 'thought' | 'secret' | 'compliment' | 'question' | 'other'

const CATEGORIES: CategoryFilter[] = ['all', 'thought', 'secret', 'compliment', 'question', 'other']

export function InboxTab() {
  const { data, removeConfession, removeMessage } = useStore()
  const [view, setView] = useState<View>('notes')
  const [filter, setFilter] = useState<CategoryFilter>('all')
  const [query, setQuery] = useState('')

  const notes = data.confessions.filter(
    (confession) =>
      (filter === 'all' || confession.category === filter) &&
      confession.text.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const total = data.confessions.length + data.messages.length

  return (
    <div className="space-y-4">
      <Segmented
        value={view}
        onChange={setView}
        options={[
          { value: 'notes', label: 'notes', icon: MessageCircle },
          { value: 'stories', label: 'stories', icon: BookOpen },
        ]}
      />

      {view === 'stories' ? (
        <StoriesTab />
      ) : (
        <AdminCard
          icon={MessageCircle}
          kicker="inbox"
          title="everything left behind"
          description="confessions and messages, together in one quiet place."
          action={
            <span className="rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[11px] text-[var(--studio-muted)]">
              {total} total
            </span>
          }
        >
          <div className="flex gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--studio-muted)]" strokeWidth={1.8} />
              <input
                className="field pl-9 pr-9"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="search notes"
                aria-label="Search notes"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <select
              className="field w-auto min-w-[108px] py-2.5 text-[12px]"
              value={filter}
              onChange={(event) => setFilter(event.target.value as CategoryFilter)}
              aria-label="Filter by category"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="studio-inset">
            <div className="studio-row flex items-center justify-between bg-[var(--studio-panel-strong)]">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--studio-muted)]">
                confessions
              </span>
              <span className="text-[10px] text-[var(--studio-muted)]">{notes.length}</span>
            </div>

            {notes.length === 0 ? (
              <p className="studio-row py-6 text-center text-[12px] text-[var(--studio-muted)]">
                no notes match this view.
              </p>
            ) : (
              notes.map((confession) => (
                <article key={confession.id} className="studio-row group flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-[var(--studio-accent)]">
                    {confession.category}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] leading-relaxed text-[var(--studio-ink)]">{confession.text}</p>
                    <time className="mt-1 block text-[10px] text-[var(--studio-muted)]">
                      {formatRelative(confession.createdAt)}
                    </time>
                  </div>
                  <button
                    type="button"
                    onClick={() => void removeConfession(confession.id)}
                    aria-label="Delete confession"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))
            )}

            <div className="studio-row flex items-center justify-between bg-[var(--studio-panel-strong)]">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--studio-muted)]">
                messages
              </span>
              <span className="text-[10px] text-[var(--studio-muted)]">{data.messages.length}</span>
            </div>

            {data.messages.length === 0 ? (
              <p className="studio-row py-6 text-center text-[12px] text-[var(--studio-muted)]">
                no messages yet.
              </p>
            ) : (
              data.messages.map((message) => (
                <article key={message.id} className="studio-row flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] text-[11px] uppercase text-[var(--studio-accent)]">
                    {(message.name || '?').charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[12px] text-[var(--studio-ink)]">{message.name || 'someone'}</p>
                      <time className="shrink-0 text-[10px] text-[var(--studio-muted)]">
                        {formatRelative(message.createdAt)}
                      </time>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--studio-ink)]">{message.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeMessage(message.id)}
                    aria-label="Delete message"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))
            )}
          </div>
        </AdminCard>
      )}
    </div>
  )
}
