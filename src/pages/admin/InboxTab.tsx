import { useState } from 'react'
import { BookOpen, Mail, MessageCircle, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import { formatRelative } from '../../lib/utils'
import { AdminCard, EmptyState, Segmented, StatTile } from './fields'
import { StoriesTab } from './StoriesTab'

type View = 'notes' | 'stories'
type CategoryFilter = 'all' | 'thought' | 'secret' | 'compliment' | 'question' | 'other'

const CATEGORIES: CategoryFilter[] = ['all', 'thought', 'secret', 'compliment', 'question', 'other']

export function InboxTab() {
  const { data, removeConfession, removeMessage } = useStore()
  const [view, setView] = useState<View>('notes')
  const [filter, setFilter] = useState<CategoryFilter>('all')

  const notes = filter === 'all'
    ? data.confessions
    : data.confessions.filter((confession) => confession.category === filter)

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        <StatTile label="notes" value={data.confessions.length} icon={MessageCircle} />
        <StatTile label="messages" value={data.messages.length} icon={Mail} />
        <StatTile label="stories" value={data.stories.length} icon={BookOpen} />
      </div>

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
        <>
          <AdminCard
            icon={MessageCircle}
            kicker="anonymous"
            title="confessions"
            description="little things people trusted you with."
            action={
              <span className="rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[11px] text-[var(--studio-muted)]">
                {data.confessions.length} total
              </span>
            }
          >
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={filter === category}
                  className={
                    filter === category
                      ? 'rounded-full bg-[var(--studio-accent)] px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-[var(--studio-accent-ink)]'
                      : 'rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]'
                  }
                >
                  {category}
                </button>
              ))}
            </div>

            {notes.length === 0 ? (
              <EmptyState
                icon={MessageCircle}
                title="no notes here yet"
                hint="When someone sends a confession, it will land quietly in this space."
              />
            ) : (
              <div className="studio-inset">
                {notes.map((confession) => (
                  <article
                    key={confession.id}
                    className="studio-row group transition hover:bg-[var(--studio-panel-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] px-2 py-0.5 text-[9.5px] uppercase tracking-[0.14em] text-[var(--studio-accent)]">
                        {confession.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <time className="text-[10px] text-[var(--studio-muted)]">
                          {formatRelative(confession.createdAt)}
                        </time>
                        <button
                          type="button"
                          onClick={() => void removeConfession(confession.id)}
                          aria-label="Delete confession"
                          className="grid h-6 w-6 place-items-center rounded-full text-[var(--studio-muted)] transition hover:bg-[var(--studio-panel-strong)] hover:text-[var(--studio-danger)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--studio-ink)]">
                      {confession.text}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </AdminCard>

          <AdminCard
            icon={Mail}
            kicker="visitors"
            title="messages"
            description="small hellos, left without a name."
          >
            {data.messages.length === 0 ? (
              <EmptyState icon={Mail} title="nothing in the mailbox" hint="Visitor messages will appear here." />
            ) : (
              <div className="studio-inset">
                {data.messages.map((message) => (
                  <article
                    key={message.id}
                    className="studio-row group flex items-start gap-3 transition hover:bg-[var(--studio-panel-strong)]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel-strong)] text-[11px] uppercase text-[var(--studio-accent)]">
                      {(message.name || '?').charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-[12px] text-[var(--studio-ink)]">
                          {message.name || 'someone'}
                        </p>
                        <time className="shrink-0 text-[10px] text-[var(--studio-muted)]">
                          {formatRelative(message.createdAt)}
                        </time>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--studio-ink)]">
                        {message.text}
                      </p>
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
                ))}
              </div>
            )}
          </AdminCard>
        </>
      )}
    </div>
  )
}
