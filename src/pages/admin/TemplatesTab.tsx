import { useState } from 'react'
import { Trash2, Palette, Eye, Copy, Check } from 'lucide-react'
import { useStore } from '../../store'
import { managedUrl, useMediaUrl } from '../../lib/useMediaUrl'
import { putMedia } from '../../lib/idb'
import { optimizeImageBlob } from '../../lib/media'
import { uid } from '../../lib/utils'
import { AdminCard, Field, EmptyState, UploadButton, StatTile } from './fields'

interface Template {
  id: string
  name: string
  thumbnailUrl: string
  mediaUrl: string
  mediaType: 'image' | 'video'
  createdAt: string
}

const TEMPLATE_STORAGE_KEY = 'rogor.templates.v1'

function loadTemplates(): Template[] {
  try {
    const raw = localStorage.getItem(TEMPLATE_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function TemplatesTab() {
  const { updateBackground } = useStore()
  const [templates, setTemplates] = useState<Template[]>(() => loadTemplates())
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')

  const addTemplate = async (file: File) => {
    if (file.type.startsWith('video/') && file.size > 40 * 1024 * 1024) {
      setError('Keep template videos under 40 MB so they load quickly on mobile.')
      return
    }
    if (!name.trim()) {
      setError('Please enter a template name.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const isVideo = file.type.startsWith('video/')
      let blob: Blob = file
      if (!isVideo) blob = await optimizeImageBlob(file, 2000, 0.84)
      const id = uid()
      await putMedia(id, blob)
      const mediaUrl = managedUrl(id)

      const newTemplate: Template = {
        id,
        name: name.trim(),
        thumbnailUrl: isVideo ? '' : mediaUrl,
        mediaUrl,
        mediaType: isVideo ? 'video' : 'image',
        createdAt: new Date().toISOString(),
      }
      setTemplates((prev) => [...prev, newTemplate])
      setName('')
    } catch {
      setError('that file could not be saved. try a smaller one.')
    } finally {
      setBusy(false)
    }
  }

  const deleteTemplate = (id: string) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id))
  }

  const startEdit = (template: Template) => {
    setEditingId(template.id)
    setEditName(template.name)
  }

  const saveEdit = (id: string) => {
    if (!editName.trim()) return
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, name: editName.trim() } : t))
    )
    setEditingId(null)
    setEditName('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditName('')
  }

  const applyTemplate = (template: Template) => {
    if (template.mediaType === 'video') {
      updateBackground({
        type: 'video',
        mediaUrl: template.mediaUrl,
        fallbackUrl: template.thumbnailUrl || '',
      })
    } else {
      updateBackground({
        type: 'image',
        mediaUrl: template.mediaUrl,
        fallbackUrl: template.mediaUrl,
      })
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2">
        <StatTile label="templates" value={templates.length} icon={Palette} />
        <StatTile label="images" value={templates.filter(t => t.mediaType === 'image').length} icon={Eye} />
        <StatTile label="videos" value={templates.filter(t => t.mediaType === 'video').length} icon={Eye} />
      </div>

      <AdminCard
        icon={Palette}
        kicker="composer"
        title="add a template"
        description="give it a name and upload an image or video to create a reusable profile design."
      >
        <div className="rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] p-3.5">
          <Field label="template name" hint="required — shown in the gallery.">
            <input
              className="field"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={50}
              placeholder="minimal dark, soft pastel, etc."
            />
          </Field>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <UploadButton
              accept="image/*,video/*"
              label={busy ? 'adding…' : 'upload template'}
              busy={busy}
              onFile={addTemplate}
            />
            {error && <span className="text-[11px] text-[var(--studio-danger)]">{error}</span>}
          </div>
        </div>
      </AdminCard>

      <AdminCard
        icon={Palette}
        kicker="gallery"
        title="your templates"
        description="click apply to use a template on your profile. edit or delete anytime."
        action={
          <span className="rounded-full border border-[var(--studio-line)] bg-[var(--studio-panel)] px-3 py-1.5 text-[11px] text-[var(--studio-muted)]">
            {templates.length} template{templates.length !== 1 ? 's' : ''}
          </span>
        }
      >
        {templates.length === 0 ? (
          <EmptyState icon={Palette} title="the template gallery is empty" hint="Upload your first template above — a photo or short video that defines a profile look." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {templates.map((template) => {
              const media = useMediaUrl(template.thumbnailUrl || template.mediaUrl)
              return (
                <div
                  key={template.id}
                  className="group relative rounded-[14px] border border-[var(--studio-line)] bg-[var(--studio-panel)] overflow-hidden transition hover:border-[var(--studio-line-strong)]"
                >
                  <div className="aspect-square relative overflow-hidden">
                    {template.mediaType === 'video' && (
                      <video
                        src={media.src}
                        className="absolute inset-0 h-full w-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    )}
                    {template.mediaType === 'image' && media.src && (
                      <img
                        src={media.src}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    {!media.src && (
                      <div className="flex h-full w-full items-center justify-center bg-[var(--studio-bg)]">
                        <Palette className="h-8 w-8 text-[var(--studio-muted)]" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      {editingId === template.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && saveEdit(template.id)}
                            onBlur={cancelEdit}
                            autoFocus
                            className="flex-1 field text-[13px]"
                            placeholder="template name"
                          />
                          <button
                            type="button"
                            onClick={() => saveEdit(template.id)}
                            className="grid h-8 w-8 place-items-center rounded-full bg-[var(--studio-accent)] text-[var(--studio-accent-ink)] transition hover:scale-105"
                            aria-label="Save"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="grid h-8 w-8 place-items-center rounded-full bg-[var(--studio-panel)] text-[var(--studio-muted)] transition hover:text-[var(--studio-ink)]"
                            aria-label="Cancel"
                          >
                            <Copy className="h-4 w-4 rotate-180" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <p className="truncate text-[13px] font-medium text-white">{template.name}</p>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => applyTemplate(template)}
                              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 active:scale-95"
                              aria-label="Apply template"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => startEdit(template)}
                              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 active:scale-95"
                              aria-label="Rename"
                            >
                              <Copy className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteTemplate(template.id)}
                              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-[var(--studio-danger)]/20 hover:text-[var(--studio-danger)] active:scale-95"
                              aria-label="Delete template"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </AdminCard>
    </div>
  )
}