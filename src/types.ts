export type Theme = 'light' | 'dark'
export type BackgroundType = 'color' | 'image' | 'video'
export type MediaKind = 'image' | 'video'
export type SocialIcon =
  | 'instagram'
  | 'x'
  | 'threads'
  | 'pinterest'
  | 'github'
  | 'tiktok'
  | 'youtube'
  | 'facebook'
  | 'messenger'
  | 'whatsapp'
  | 'linkedin'
  | 'spotify'
  | 'vimeo'
  | 'snapchat'
  | 'tumblr'
  | 'line'
  | 'wechat'
  | 'twitch'
  | 'skype'
  | 'reddit'
  | 'dribbble'
  | 'telegram'
  | 'soundcloud'
  | 'behance'
  | 'discord'
  | 'paypal'
  | 'roblox'
  | 'steam'
  | 'patreon'
  | 'email'
  | 'figma'
  | 'link'

export interface Profile {
  name: string
  bio: string
  avatarUrl: string
  location: string
  status: string
}

export interface BackgroundSettings {
  type: BackgroundType
  color: string
  mediaUrl: string
  fallbackUrl: string
  blur: number
  overlay: number
  overlayTint: 'dark' | 'light'
  grain: boolean
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: SocialIcon
  visible?: boolean
  mode?: 'link' | 'text'
}

export interface Track {
  id: string
  title: string
  artist: string
  artworkUrl: string
  audioUrl: string
}

export interface Story {
  id: string
  title: string
  thumbnailUrl: string
  mediaUrl: string
  mediaType: MediaKind
  createdAt: string
}

export interface Confession {
  id: string
  text: string
  createdAt: string
}

export interface Message {
  id: string
  name: string
  text: string
  createdAt: string
}

export interface Features {
  music: boolean
  stories: boolean
  confessions: boolean
  elsewhere: boolean
}

export interface Settings {
  theme: Theme
}

export interface SiteData {
  profile: Profile
  background: BackgroundSettings
  track: Track
  socials: SocialLink[]
  stories: Story[]
  confessions: Confession[]
  messages: Message[]
  features: Features
  settings: Settings
}
