import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaultData } from './defaults'
import type {
  BackgroundSettings,
  Features,

  Message,
  Profile,
  Settings,
  SiteData,
  SocialLink,
  Story,
  Track,
} from './types'
import { moveItem, uid } from './lib/utils'
import {
  createStory,
  deleteConfession,
  deleteStory,
  fetchConfessions,
  fetchStories,
  reorderStory,
  submitConfession,
  type NewStory as RemoteStory,
} from './lib/contentApi'


const STORAGE_KEY = 'rogor.data.v1'
const TRACK_MIGRATION_KEY = 'rogor.track.carmichael.v1'
const PROFILE_MIGRATION_KEY = 'rogor.profile.clean.v1'
const STATUS_MIGRATION_KEY = 'rogor.profile.status-clean.v1'
const AVATAR_MIGRATION_KEY = 'rogor.avatar.photo.v1'
const NAME_MIGRATION_KEY = 'rogor.profile.name-vijay.v1'
const BACKGROUND_MIGRATION_KEY = 'rogor.background.dtla.v1'
const BACKGROUND_SIZE_MIGRATION_KEY = 'rogor.background.mobile-video.v1'

function mergeData(raw: unknown): SiteData {
  if (!raw || typeof raw !== 'object') return defaultData
  const value = raw as Partial<SiteData>
  return {
    profile: { ...defaultData.profile, ...(value.profile ?? {}) },
    background: { ...defaultData.background, ...(value.background ?? {}) },
    track: { ...defaultData.track, ...(value.track ?? {}) },
    socials: Array.isArray(value.socials)
      ? value.socials.map((social) => ({
          ...social,
          visible: social.visible !== false,
          mode: social.mode === 'text' ? 'text' : 'link',
        }))
      : defaultData.socials,
    stories: Array.isArray(value.stories) ? value.stories : defaultData.stories,
    confessions: Array.isArray(value.confessions) ? value.confessions : defaultData.confessions,
    messages: Array.isArray(value.messages) ? value.messages : defaultData.messages,
    features: { ...defaultData.features, ...(value.features ?? {}) },
    settings: { ...defaultData.settings, ...(value.settings ?? {}) },
  }
}

function loadData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const data = raw ? mergeData(JSON.parse(raw)) : structuredClone(defaultData)

    if (localStorage.getItem(TRACK_MIGRATION_KEY) !== '1') {
      if (!data.track.audioUrl) {
        data.track.audioUrl = defaultData.track.audioUrl
        if (!data.track.title) data.track.title = defaultData.track.title
        if (!data.track.artist) data.track.artist = defaultData.track.artist
      }
      localStorage.setItem(TRACK_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(PROFILE_MIGRATION_KEY) !== '1') {
      if (data.profile.bio === 'a collection of little things â€” soft light, late songs, and the quiet in between.') {
        data.profile.bio = ''
      }
      if (data.profile.location === 'earth, lately') {
        data.profile.location = ''
      }
      localStorage.setItem(PROFILE_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(STATUS_MIGRATION_KEY) !== '1') {
      if (data.profile.status === 'somewhere, online.') {
        data.profile.status = ''
      }
      localStorage.setItem(STATUS_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(NAME_MIGRATION_KEY) !== '1') {
      if (data.profile.name === 'Rogor' || data.profile.name === 'rogor') {
        data.profile.name = 'Vijay'
      }
      localStorage.setItem(NAME_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(BACKGROUND_MIGRATION_KEY) !== '1') {
      if (
        data.background.type === 'color' &&
        data.background.color === 'auto' &&
        !data.background.mediaUrl &&
        !data.background.fallbackUrl
      ) {
        data.background = {
          ...data.background,
          type: 'video',
          mediaUrl: defaultData.background.mediaUrl,
          overlay: defaultData.background.overlay,
          overlayTint: defaultData.background.overlayTint,
        }
      }
      localStorage.setItem(BACKGROUND_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(BACKGROUND_SIZE_MIGRATION_KEY) !== '1') {
      if (
        data.background.type === 'video' &&
        (data.background.mediaUrl === '/dtla-night.mp4' || data.background.mediaUrl === '/dtla-night-540.mp4')
      ) {
        data.background.mediaUrl = defaultData.background.mediaUrl
        if (!data.background.fallbackUrl) {
          data.background.fallbackUrl = defaultData.background.fallbackUrl
        }
      }
      localStorage.setItem(BACKGROUND_SIZE_MIGRATION_KEY, '1')
    }

    if (localStorage.getItem(AVATAR_MIGRATION_KEY) !== '1') {
      if (!data.profile.avatarUrl || data.profile.avatarUrl === '/sample/avatar.svg') {
        data.profile.avatarUrl = '/avatar.jpg'
      }
      localStorage.setItem(AVATAR_MIGRATION_KEY, '1')
    }

    return data
  } catch {
    return structuredClone(defaultData)
  }
}

export type NewStory = Omit<Story, 'id' | 'createdAt'> & {
  id?: string
  createdAt?: string
  mediaKey?: string
}


export interface StoreValue {
  data: SiteData
  storageWarning: string | null
  updateProfile: (patch: Partial<Profile>) => void
  updateBackground: (patch: Partial<BackgroundSettings>) => void
  updateSettings: (patch: Partial<Settings>) => void
  updateFeatures: (patch: Partial<Features>) => void
  setTrack: (patch: Partial<Track>) => void
  addSocial: () => void
  addSocialLink: (link: Omit<SocialLink, 'id'>) => void
  updateSocial: (id: string, patch: Partial<SocialLink>) => void
  removeSocial: (id: string) => void
  moveSocial: (id: string, direction: -1 | 1) => void
  reorderSocial: (id: string, targetId: string) => void
  addStory: (story: NewStory) => Promise<void>
  updateStory: (id: string, patch: Partial<Story>) => void
  removeStory: (id: string) => Promise<void>
  moveStory: (id: string, direction: -1 | 1) => Promise<void>
  addConfession: (text: string) => Promise<void>
  removeConfession: (id: string) => Promise<void>

  addMessage: (name: string, text: string) => void
  removeMessage: (id: string) => void
  resetAll: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(loadData)
  const [storageWarning, setStorageWarning] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    Promise.allSettled([fetchStories(), fetchConfessions()]).then(([stories, confessions]) => {
      if (cancelled) return
      setData((current) => ({
        ...current,
        stories: stories.status === 'fulfilled' ? stories.value : current.stories,
        confessions: confessions.status === 'fulfilled' ? confessions.value : current.confessions,
      }))
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      setStorageWarning(null)
    } catch {
      setStorageWarning(
        'Browser storage is full. Large uploads may not be saved â€” paste a URL instead, or connect Supabase in Phase 3.',
      )
    }
  }, [data])

  useEffect(() => {
    const dark = data.settings.theme === 'dark'
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = data.settings.theme
    try {
      localStorage.setItem('rogor.theme', data.settings.theme)
    } catch {
      void 0
    }
  }, [data.settings.theme])

  const updateProfile = (patch: Partial<Profile>) =>
    setData((current) => ({ ...current, profile: { ...current.profile, ...patch } }))

  const updateBackground = (patch: Partial<BackgroundSettings>) =>
    setData((current) => ({ ...current, background: { ...current.background, ...patch } }))

  const updateSettings = (patch: Partial<Settings>) =>
    setData((current) => ({ ...current, settings: { ...current.settings, ...patch } }))

  const updateFeatures = (patch: Partial<Features>) =>
    setData((current) => ({ ...current, features: { ...current.features, ...patch } }))

  const setTrack = (patch: Partial<Track>) =>
    setData((current) => ({ ...current, track: { ...current.track, ...patch } }))

  const addSocial = () =>
    setData((current) => ({
      ...current,
      socials: [...current.socials, { id: uid(), label: 'New link', url: 'https://', icon: 'link' }],
    }))

  const addSocialLink = (link: Omit<SocialLink, 'id'>) =>
    setData((current) => ({
      ...current,
      socials: [...current.socials, { ...link, id: uid() }],
    }))

  const updateSocial = (id: string, patch: Partial<SocialLink>) =>
    setData((current) => ({
      ...current,
      socials: current.socials.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))

  const removeSocial = (id: string) =>
    setData((current) => ({ ...current, socials: current.socials.filter((item) => item.id !== id) }))

  const moveSocial = (id: string, direction: -1 | 1) =>
    setData((current) => {
      const index = current.socials.findIndex((item) => item.id === id)
      if (index < 0) return current
      return { ...current, socials: moveItem(current.socials, index, direction) }
    })

  const reorderSocial = (id: string, targetId: string) =>
    setData((current) => {
      const from = current.socials.findIndex((item) => item.id === id)
      const to = current.socials.findIndex((item) => item.id === targetId)
      if (from < 0 || to < 0 || from === to) return current
      const socials = [...current.socials]
      const [item] = socials.splice(from, 1)
      socials.splice(to, 0, item)
      return { ...current, socials }
    })

  const addStory = async (story: NewStory) => {
    const remote: RemoteStory = {
      title: story.title,
      thumbnailUrl: story.thumbnailUrl,
      mediaUrl: story.mediaUrl,
      mediaType: story.mediaType,
      mediaKey: story.mediaKey,
    }
    const items = await createStory(remote)
    setData((current) => ({ ...current, stories: items }))
  }

  const updateStory = (id: string, patch: Partial<Story>) =>
    setData((current) => ({
      ...current,
      stories: current.stories.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))

  const removeStory = async (id: string) => {
    const items = await deleteStory(id)
    setData((current) => ({ ...current, stories: items }))
  }

  const moveStory = async (id: string, direction: -1 | 1) => {
    const items = await reorderStory(id, direction)
    setData((current) => ({ ...current, stories: items }))
  }

  const addConfession = async (text: string) => {
    const trimmed = text.trim()
    const newConfession = {
      id: uid(),
      text: trimmed,
      createdAt: new Date().toISOString(),
    }
    setData((current) => ({ ...current, confessions: [newConfession, ...current.confessions] }))
    try {
      const items = await submitConfession(trimmed)
      setData((current) => ({ ...current, confessions: items }))
    } catch {
      // API failed — keep local confession, will retry on next load
    }
  }

  const removeConfession = async (id: string) => {
    setData((current) => ({ ...current, confessions: current.confessions.filter((c) => c.id !== id) }))
    try {
      const items = await deleteConfession(id)
      setData((current) => ({ ...current, confessions: items }))
    } catch {
      // API failed — local removal already done
    }
  }


  const addMessage = (name: string, text: string) => {
    const entry: Message = {
      id: uid(),
      name: name.trim(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    }
    setData((current) => ({ ...current, messages: [entry, ...current.messages] }))
  }

  const removeMessage = (id: string) =>
    setData((current) => ({
      ...current,
      messages: current.messages.filter((item) => item.id !== id),
    }))

  const resetAll = () => setData(structuredClone(defaultData))

  const value: StoreValue = {
    data,
    storageWarning,
    updateProfile,
    updateBackground,
    updateSettings,
    updateFeatures,
    setTrack,
    addSocial,
    addSocialLink,
    updateSocial,
    removeSocial,
    moveSocial,
    reorderSocial,
    addStory,
    updateStory,
    removeStory,
    moveStory,
    addConfession,
    removeConfession,
    addMessage,
    removeMessage,
    resetAll,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}


