import { useState } from 'react'
import { BookOpen, MessageCircle, Trash2 } from 'lucide-react'
import { useStore } from '../../store'
import { formatRelative } from '../../lib/utils'
import { AdminCard } from './fields'
import { StoriesTab } from './StoriesTab'

type View = 'notes' | 'stories'

export function InboxTab() {
  const { data, removeConfession, removeMessage } = useStore()
  const [view, setView] = useState<View>('notes')

  return (
    <div className="space-y-5">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setView('notes')}
          data-active={view === 'notes'}
          className="studio-tab flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-[12px]"
        >
          <MessageCircle className="h-4 w-4" />
          notes
        </button>
        <button
          type="button"
          onClick={() => setView('stories')}
          data-active={view === 'stories'}
          className="studio-tab flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-[12px]"
        >
          <BookOpen className="h-4 w-4" />
          stories
        </button>
      </div>

      {view === 'stories' ? (
        <StoriesTab />
      ) : (
        <>
          <AdminCard title="confessions" description={`${data.confessions.length} anonymous notes, kept here.`}>
            {data.confessions.length === 0 && (
              <p className="py-3 text-center text-[12.5px] text-muted">nothing yet. the quiet will fill in.</p>
            )}
            {data.confessions.map((confession) => (
              <article key={confession.id} className="rounded-[14px] border border-line bg-bg p-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full bg-blush/35 px-2 py-0.5 text-[9.5px] uppercase tracking-[0.16em] text-ink">
                    {confession.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10.5px] text-muted">{formatRelative(confession.createdAt)}</span>
                    <button
                      type="button"
                      onClick={() => void removeConfession(confession.id)}
                      aria-label="Delete confession"
                      className="grid h-6 w-6 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ink/90">{confession.text}</p>
              </article>
            ))}
          </AdminCard>

          <AdminCard title="messages" description={`${data.messages.length} small hellos from visitors.`}>
            {data.messages.length === 0 && (
              <p className="py-3 text-center text-[12.5px] text-muted">no messages yet.</p>
            )}
            {data.messages.map((message) => (
              <article key={message.id} className="rounded-[14px] border border-line bg-bg p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[12px] text-ink">
                    {message.name || 'someone'}{' '}
                    <span className="text-muted">· {formatRelative(message.createdAt)}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => removeMessage(message.id)}
                    aria-label="Delete message"
                    className="grid h-6 w-6 place-items-center rounded-full text-muted transition hover:bg-surface hover:text-ink"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-ink/90">{message.text}</p>
              </article>
            ))}
          </AdminCard>
        </>
      )}
    </div>
  )
}
