import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { defaultData } from './defaults'
import type {
  BackgroundSettings,
  Confession,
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

const STORAGE_KEY = 'rogor.data.v1'

function mergeData(raw: unknown): SiteData {
  if (!raw || typeof raw !== 'object') return defaultData
  const value = raw as Partial<SiteData>
  return {
    profile: { ...defaultData.profile, ...(value.profile ?? {}) },
    background: { ...defaultData.background, ...(value.background ?? {}) },
    track: { ...defaultData.track, ...(value.track ?? {}) },
    socials: Array.isArray(value.socials) ? value.socials : defaultData.socials,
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
    return raw ? mergeData(JSON.parse(raw)) : defaultData
  } catch {
    return defaultData
  }
}

export type NewStory = Omit<Story, 'id' | 'createdAt'> & {
  id?: string
  createdAt?: string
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
  updateSocial: (id: string, patch: Partial<SocialLink>) => void
  removeSocial: (id: string) => void
  moveSocial: (id: string, direction: -1 | 1) => void
  addStory: (story: NewStory) => void
  updateStory: (id: string, patch: Partial<Story>) => void
  removeStory: (id: string) => void
  moveStory: (id: string, direction: -1 | 1) => void
  addConfession: (text: string, category: string) => void
  removeConfession: (id: string) => void
  addMessage: (name: string, text: string) => void
  removeMessage: (id: string) => void
  resetAll: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(loadData)
  const [storageWarning, setStorageWarning] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      setStorageWarning(null)
    } catch {
      setStorageWarning(
        'Browser storage is full. Large uploads may not be saved — paste a URL instead, or connect Supabase in Phase 3.',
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

  const addStory = (story: NewStory) => {
    const entry: Story = {
      id: story.id ?? uid(),
      title: story.title,
      thumbnailUrl: story.thumbnailUrl,
      mediaUrl: story.mediaUrl,
      mediaType: story.mediaType,
      createdAt: story.createdAt ?? new Date().toISOString(),
    }
    setData((current) => ({ ...current, stories: [entry, ...current.stories] }))
  }

  const updateStory = (id: string, patch: Partial<Story>) =>
    setData((current) => ({
      ...current,
      stories: current.stories.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))

  const removeStory = (id: string) =>
    setData((current) => ({ ...current, stories: current.stories.filter((item) => item.id !== id) }))

  const moveStory = (id: string, direction: -1 | 1) =>
    setData((current) => {
      const index = current.stories.findIndex((item) => item.id === id)
      if (index < 0) return current
      return { ...current, stories: moveItem(current.stories, index, direction) }
    })

  const addConfession = (text: string, category: string) => {
    const entry: Confession = {
      id: uid(),
      text: text.trim(),
      category,
      createdAt: new Date().toISOString(),
    }
    setData((current) => ({ ...current, confessions: [entry, ...current.confessions] }))
  }

  const removeConfession = (id: string) =>
    setData((current) => ({
      ...current,
      confessions: current.confessions.filter((item) => item.id !== id),
    }))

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
    updateSocial,
    removeSocial,
    moveSocial,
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
