import { useState } from 'react'
import { BookOpen, MessageCircle, Search, Trash2, X } from 'lucide-react'
import { useStore } from '../../store'
import { formatRelative } from '../../lib/utils'
import { Segmented } from './fields'
import { StoriesTab } from './StoriesTab'

type View = 'notes' | 'stories'

export function InboxTab() {
  const { data, removeConfession, removeMessage } = useStore()
  const [view, setView] = useState<View>('notes')
  const [query, setQuery] = useState('')

  const allMessages = [
    ...data.confessions.map((c) => ({
      id: c.id,
      name: 'anonymous',
      text: c.text,
      createdAt: c.createdAt,
      type: 'confession' as const,
    })),
    ...data.messages.map((m) => ({
      id: m.id,
      name: m.name || 'someone',
      text: m.text,
      createdAt: m.createdAt,
      type: 'message' as const,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const filteredMessages = allMessages.filter(
    (msg) =>
      msg.text.toLowerCase().includes(query.trim().toLowerCase()) ||
      msg.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  const handleDelete = (msg: (typeof allMessages)[0]) => {
    if (msg.type === 'confession') {
      void removeConfession(msg.id)
    } else {
      removeMessage(msg.id)
    }
  }

  return (
    <div className="space-y-4">
      <Segmented
        value={view}
        onChange={setView}
        options={[
          { value: 'notes', label: 'messages', icon: MessageCircle },
          { value: 'stories', label: 'stories', icon: BookOpen },
        ]}
      />

      {view === 'stories' ? (
        <StoriesTab />
      ) : (
        <section className="studio-card rounded-[20px] p-4 sm:p-5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--studio-muted)]"
              strokeWidth={1.8}
            />
            <input
              className="field pl-9 pr-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="search messages..."
              aria-label="Search inbox"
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

          <div className="mt-5 space-y-3">
            <div className="mb-2 flex items-center justify-between px-1">
              <h2 className="text-[11px] uppercase tracking-[0.16em] text-[var(--studio-muted)]">
                all messages
              </h2>
              <span className="text-[10px] text-[var(--studio-muted)]">
                {filteredMessages.length}
              </span>
            </div>

            <div className="studio-inset">
              {filteredMessages.length === 0 ? (
                <p className="studio-row py-7 text-center text-[12px] text-[var(--studio-muted)]">
                  no messages here yet.
                </p>
              ) : (
                filteredMessages.map((msg) => (
                  <article key={msg.id} className="studio-row flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[12px] font-medium text-[var(--studio-ink)]">
                          {msg.name}
                        </p>
                        <time className="shrink-0 text-[10px] text-[var(--studio-muted)]">
                          {formatRelative(msg.createdAt)}
                        </time>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--studio-ink)]">
                        {msg.text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(msg)}
                      aria-label="Delete message"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
