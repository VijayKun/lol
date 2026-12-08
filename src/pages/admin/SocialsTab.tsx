import { useState, type DragEvent } from 'react'
import { ChevronDown, ChevronUp, Eye, EyeOff, Globe, GripVertical, Pencil, Trash2 } from 'lucide-react'
import { Modal } from '../../components/Modal'
import { BrandIcon } from '../../components/BrandIcon'
import { useStore } from '../../store'
import type { SocialIcon, SocialLink } from '../../types'

type Platform = {
  icon: SocialIcon
  name: string
  color: string
  placeholder: string
}

type ModalState = {
  platform: Platform
  link?: SocialLink
  custom?: boolean
}

const PLATFORMS: Platform[] = [
  { icon: 'instagram', name: 'Instagram', color: '#e1306c', placeholder: 'instagram.com/yourname' },
  { icon: 'youtube', name: 'YouTube', color: '#ff0033', placeholder: 'youtube.com/@yourname' },
  { icon: 'discord', name: 'Discord', color: '#5865f2', placeholder: 'discord.gg/yourserver' },
  { icon: 'spotify', name: 'Spotify', color: '#1db954', placeholder: 'open.spotify.com/user/yourname' },
  { icon: 'x', name: 'X', color: '#e7e9ea', placeholder: 'x.com/yourname' },
  { icon: 'tiktok', name: 'TikTok', color: '#fe2c55', placeholder: 'tiktok.com/@yourname' },
  { icon: 'telegram', name: 'Telegram', color: '#2aabee', placeholder: 't.me/yourname' },
  { icon: 'soundcloud', name: 'SoundCloud', color: '#ff5500', placeholder: 'soundcloud.com/yourname' },
  { icon: 'paypal', name: 'PayPal', color: '#009cde', placeholder: 'paypal.me/yourname' },
  { icon: 'github', name: 'GitHub', color: '#e6edf3', placeholder: 'github.com/yourname' },
  { icon: 'roblox', name: 'Roblox', color: '#f5f5f5', placeholder: 'roblox.com/users/123/profile' },
  { icon: 'twitch', name: 'Twitch', color: '#9146ff', placeholder: 'twitch.tv/yourname' },
  { icon: 'reddit', name: 'Reddit', color: '#ff4500', placeholder: 'reddit.com/user/yourname' },
  { icon: 'linkedin', name: 'LinkedIn', color: '#0a66c2', placeholder: 'linkedin.com/in/yourname' },
  { icon: 'steam', name: 'Steam', color: '#66c0f4', placeholder: 'steamcommunity.com/id/yourname' },
  { icon: 'pinterest', name: 'Pinterest', color: '#e60023', placeholder: 'pinterest.com/yourname' },
  { icon: 'facebook', name: 'Facebook', color: '#1877f2', placeholder: 'facebook.com/yourname' },
  { icon: 'threads', name: 'Threads', color: '#e7e9ea', placeholder: 'threads.net/@yourname' },
  { icon: 'snapchat', name: 'Snapchat', color: '#fffc00', placeholder: 'snapchat.com/add/yourname' },
  { icon: 'patreon', name: 'Patreon', color: '#ff424d', placeholder: 'patreon.com/yourname' },
  { icon: 'email', name: 'Email', color: '#a1a1aa', placeholder: 'you@example.com' },
  { icon: 'figma', name: 'Figma', color: '#a259ff', placeholder: 'figma.com/@yourname' },
  { icon: 'behance', name: 'Behance', color: '#1769ff', placeholder: 'behance.net/yourname' },
  { icon: 'dribbble', name: 'Dribbble', color: '#ea4c89', placeholder: 'dribbble.com/yourname' },
  { icon: 'whatsapp', name: 'WhatsApp', color: '#25d366', placeholder: 'wa.me/yournumber' },
  { icon: 'messenger', name: 'Messenger', color: '#0084ff', placeholder: 'm.me/yourname' },
  { icon: 'line', name: 'LINE', color: '#06c755', placeholder: 'line.me/ti/p/yourid' },
  { icon: 'wechat', name: 'WeChat', color: '#09bb07', placeholder: 'wechat.com/yourname' },
  { icon: 'skype', name: 'Skype', color: '#00aff0', placeholder: 'skype.com/yourname' },
  { icon: 'vimeo', name: 'Vimeo', color: '#00adef', placeholder: 'vimeo.com/yourname' },
  { icon: 'tumblr', name: 'Tumblr', color: '#35475c', placeholder: 'tumblr.com/yourname' },
]

const CUSTOM_PLATFORM: Platform = {
  icon: 'link',
  name: 'Custom URL',
  color: '#a1a1aa',
  placeholder: 'https://example.com/yourname',
}

function platformFor(icon: SocialIcon): Platform {
  return PLATFORMS.find((platform) => platform.icon === icon) ?? CUSTOM_PLATFORM
}

function colorFor(icon: SocialIcon): string {
  return platformFor(icon).color
}

function normalizeUrl(raw: string, icon: SocialIcon): string {
  const value = raw.trim()
  if (!value) return ''
  if (icon === 'email' && value.includes('@') && !value.includes('://')) return `mailto:${value}`
  try {
    const parsed = new URL(value.includes('://') ? value : `https://${value}`)
    if (!parsed.hostname.includes('.')) return ''
    return parsed.toString().replace(/\/$/, '')
  } catch {
    return ''
  }
}

function displayValue(link: SocialLink): string {
  if (link.mode === 'text') return link.url
  try {
    const parsed = new URL(link.url)
    const host = parsed.hostname.replace(/^www\./, '')
    const path = parsed.pathname === '/' ? '' : parsed.pathname
    return `${host}${path}`
  } catch {
    return link.url
  }
}

function BrandTile({
  icon,
  color,
  className = 'h-5 w-5',
}: {
  icon: SocialIcon
  color: string
  className?: string
}) {
  return (
    <span style={{ color }} className="inline-flex shrink-0 items-center justify-center">
      <BrandIcon icon={icon} className={className} />
    </span>
  )
}

export function SocialsTab() {
  const { data, addSocialLink, updateSocial, removeSocial, moveSocial, reorderSocial } = useStore()
  const [modal, setModal] = useState<ModalState | null>(null)
  const [mode, setMode] = useState<'link' | 'text'>('link')
  const [value, setValue] = useState('')
  const [title, setTitle] = useState('')
  const [icon, setIcon] = useState<SocialIcon>('link')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState<string | null>(null)

  const openModal = (state: ModalState) => {
    setModal(state)
    setMode(state.link?.mode === 'text' ? 'text' : 'link')
    setValue(state.link?.url ?? '')
    setTitle(state.link?.label ?? (state.custom ? '' : state.platform.name))
    setIcon(state.link?.icon ?? state.platform.icon)
    setError('')
  }

  const closeModal = () => {
    setModal(null)
    setError('')
  }

  const save = () => {
    if (!modal) return
    const finalValue = mode === 'link' ? normalizeUrl(value, icon) : value.trim()
    if (!finalValue) {
      setError(mode === 'link' ? 'Enter a valid URL.' : 'Add some text first.')
      return
    }
    const label = title.trim() || modal.platform.name
    const payload = {
      label,
      url: finalValue,
      icon,
      visible: modal.link?.visible !== false,
      mode,
    }
    if (modal.link) updateSocial(modal.link.id, payload)
    else addSocialLink(payload)
    closeModal()
  }

  const onDragStart = (event: DragEvent<HTMLDivElement>, id: string) => {
    setDragging(id)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', id)
  }

  const onDrop = (event: DragEvent<HTMLDivElement>, id: string) => {
    event.preventDefault()
    if (dragging && dragging !== id) reorderSocial(dragging, id)
    setDragging(null)
    setDragOver(null)
  }

  return (
    <div className="space-y-4">
      <section className="rounded-[20px] border border-[#1f1f1f] bg-[#0b0b0b] p-4 text-white sm:p-6">
        <h2 className="text-[22px] font-semibold tracking-tight sm:text-[26px]">
          Link your social media profiles.
        </h2>
        <p className="mt-1.5 text-[13px] text-[#8f8f8f]">Pick a social media to add to your profile.</p>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
          {PLATFORMS.map((platform) => (
            <button
              key={platform.icon}
              type="button"
              onClick={() => openModal({ platform })}
              title={platform.name}
              aria-label={`Add ${platform.name}`}
              className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 rounded-[14px] border border-[#222222] bg-[#111111] transition duration-200 hover:border-[#333333] hover:bg-[#1b1b1b] active:scale-95"
            >
              <BrandTile icon={platform.icon} color={platform.color} className="h-6 w-6 sm:h-7 sm:w-7" />
              <span className="w-full truncate px-1 text-center text-[9px] text-[#8f8f8f]">
                {platform.name}
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => openModal({ platform: CUSTOM_PLATFORM, custom: true })}
            aria-label="Add Custom URL"
            className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 rounded-[14px] border border-dashed border-[#333333] bg-[#111111] transition duration-200 hover:border-[#555555] hover:bg-[#1b1b1b] active:scale-95"
          >
            <Globe className="h-6 w-6 text-[#a1a1aa] sm:h-7 sm:w-7" strokeWidth={1.6} />
            <span className="w-full truncate px-1 text-center text-[9px] text-[#8f8f8f]">Custom URL</span>
          </button>
        </div>
      </section>

      <section className="rounded-[20px] border border-[#1f1f1f] bg-[#0b0b0b] p-4 text-white sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-semibold tracking-tight sm:text-[20px]">Your links</h2>
            <p className="mt-1 text-[12px] text-[#8f8f8f]">
              Drag to reorder · hide anything you don't want shown.
            </p>
          </div>
          <span className="rounded-full border border-[#262626] bg-[#111111] px-3 py-1 text-[11px] text-[#8f8f8f]">
            {data.socials.length}
          </span>
        </div>

        {data.socials.length === 0 ? (
          <p className="mt-5 rounded-[14px] border border-dashed border-[#262626] bg-[#111111] px-4 py-10 text-center text-[13px] text-[#8f8f8f]">
            No links yet. Pick a platform above to add your first one.
          </p>
        ) : (
          <div className="mt-5 space-y-2">
            {data.socials.map((social, index) => {
              const platform = platformFor(social.icon)
              const visible = social.visible !== false
              return (
                <div
                  key={social.id}
                  draggable
                  onDragStart={(event) => onDragStart(event, social.id)}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setDragOver(social.id)
                  }}
                  onDragLeave={() => setDragOver((current) => (current === social.id ? null : current))}
                  onDrop={(event) => onDrop(event, social.id)}
                  onDragEnd={() => {
                    setDragging(null)
                    setDragOver(null)
                  }}
                  className={`flex items-center gap-3 rounded-[16px] border bg-[#111111] px-3 py-3 transition sm:px-4 ${
                    dragOver === social.id ? 'border-[#4b5563]' : 'border-[#262626]'
                  } ${dragging === social.id ? 'opacity-60' : ''}`}
                >
                  <button
                    type="button"
                    aria-label={`Drag to reorder ${social.label || platform.name}`}
                    className="grid h-9 w-6 shrink-0 place-items-center cursor-grab text-[#5f5f66] transition hover:text-[#a1a1aa] active:cursor-grabbing"
                  >
                    <GripVertical className="h-4 w-4" />
                  </button>

                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-[#262626] bg-[#161616]"
                    title={platform.name}
                  >
                    <BrandTile icon={social.icon} color={platform.color} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium text-white">
                      {social.label || platform.name}
                    </p>
                    <p className="truncate text-[11px] text-[#8f8f8f]">{displayValue(social)}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => moveSocial(social.id, -1)}
                      disabled={index === 0}
                      aria-label="Move up"
                      className="hidden h-8 w-8 place-items-center rounded-full text-[#8f8f8f] transition hover:bg-[#1b1b1b] hover:text-white disabled:opacity-30 sm:grid"
                    >
                      <ChevronUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSocial(social.id, 1)}
                      disabled={index === data.socials.length - 1}
                      aria-label="Move down"
                      className="hidden h-8 w-8 place-items-center rounded-full text-[#8f8f8f] transition hover:bg-[#1b1b1b] hover:text-white disabled:opacity-30 sm:grid"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal({ platform, link: social, custom: social.icon === 'link' })}
                      aria-label="Edit link"
                      className="grid h-8 w-8 place-items-center rounded-full text-[#8f8f8f] transition hover:bg-[#1b1b1b] hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSocial(social.id, { visible: !visible })}
                      aria-label={visible ? 'Hide link' : 'Show link'}
                      className={`grid h-8 w-8 place-items-center rounded-full transition hover:bg-[#1b1b1b] ${visible ? 'text-[#8f8f8f] hover:text-white' : 'text-[#52525b]'}`}
                    >
                      {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSocial(social.id)}
                      aria-label="Delete link"
                      className="grid h-8 w-8 place-items-center rounded-full text-[#8f8f8f] transition hover:bg-[#1b1b1b] hover:text-[#ff6b6b]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <Modal
        open={!!modal}
        onClose={closeModal}
        variant="dark"
        title={modal?.custom ? 'Add Custom URL' : modal ? `Add ${modal.platform.name} Social` : ''}
        subtitle={modal?.custom ? 'Choose an icon and give your link a name.' : 'Link a profile or add a short note.'}
      >
        {modal && (
          <div className="space-y-4">
            {!modal.custom && (
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#8f8f8f]">Social Mode</p>
                <div className="flex gap-1 rounded-full border border-[#262626] bg-[#0b0b0b] p-1">
                  {(['link', 'text'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setMode(option)
                        setError('')
                      }}
                      className={`flex-1 rounded-full py-2 text-[12px] capitalize transition ${
                        mode === option ? 'bg-white text-black' : 'text-[#8f8f8f] hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {modal.custom && (
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-[#8f8f8f]">Choose an icon</p>
                <div className="grid grid-cols-8 gap-1.5 rounded-[14px] border border-[#262626] bg-[#0b0b0b] p-2">
                  {PLATFORMS.map((platform) => (
                    <button
                      key={platform.icon}
                      type="button"
                      onClick={() => setIcon(platform.icon)}
                      title={platform.name}
                      aria-label={`Use ${platform.name} icon`}
                      className={`grid h-9 w-9 place-items-center rounded-[10px] border bg-[#111111] transition hover:bg-[#1b1b1b] ${
                        icon === platform.icon ? 'border-white' : 'border-[#262626]'
                      }`}
                    >
                      <BrandTile icon={platform.icon} color={platform.color} className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {modal.custom && (
              <div>
                <label className="mb-1.5 block text-[11px] text-[#8f8f8f]">Display title</label>
                <input
                  className="w-full rounded-[12px] border border-[#2a2a2a] bg-[#0b0b0b] px-3 py-3 text-[14px] text-white outline-none placeholder:text-[#5f5f66] focus:border-[#4b5563]"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="My website"
                  maxLength={40}
                />
              </div>
            )}

            {mode === 'link' ? (
              <div>
                <label className="mb-1.5 block text-[11px] text-[#8f8f8f]">URL</label>
                <div className="flex items-center gap-2 rounded-[12px] border border-[#2a2a2a] bg-[#0b0b0b] px-3 focus-within:border-[#4b5563]">
                  <BrandTile icon={icon} color={colorFor(icon)} />
                  <input
                    className="min-w-0 flex-1 bg-transparent py-3 text-[14px] text-white outline-none placeholder:text-[#5f5f66]"
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value)
                      setError('')
                    }}
                    placeholder={modal.custom ? CUSTOM_PLATFORM.placeholder : modal.platform.placeholder}
                    autoFocus
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="mb-1.5 block text-[11px] text-[#8f8f8f]">Your text</label>
                <textarea
                  rows={3}
                  className="w-full resize-none rounded-[12px] border border-[#2a2a2a] bg-[#0b0b0b] px-3 py-3 text-[14px] text-white outline-none placeholder:text-[#5f5f66] focus:border-[#4b5563]"
                  value={value}
                  onChange={(event) => {
                    setValue(event.target.value)
                    setError('')
                  }}
                  placeholder="A short note about you"
                  autoFocus
                />
              </div>
            )}

            {error && <p className="text-[12px] text-[#ff6b6b]">{error}</p>}

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={save}
                className="flex-1 rounded-full bg-white px-4 py-3 text-[13px] font-semibold text-black transition hover:bg-[#e5e5e5] active:scale-[0.99]"
              >
                {modal.link ? 'Save changes' : 'Add'}
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-[#2a2a2a] px-5 py-3 text-[13px] text-[#a1a1aa] transition hover:bg-[#1b1b1b] hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
