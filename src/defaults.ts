import type { SiteData } from './types'

export const STORY_FALLBACKS = [
  '/sample/story-1.svg',
  '/sample/story-2.svg',
  '/sample/story-3.svg',
]

export const defaultData: SiteData = {
  profile: {
    name: 'Rogor',
    bio: 'a collection of little things — soft light, late songs, and the quiet in between.',
    avatarUrl: '/sample/avatar.svg',
    location: 'earth, lately',
    status: 'somewhere, online.',
  },
  background: {
    type: 'color',
    color: 'auto',
    mediaUrl: '',
    fallbackUrl: '',
    blur: 0,
    overlay: 0.4,
    overlayTint: 'dark',
    grain: true,
  },
  track: {
    id: 'track-slot',
    title: '',
    artist: '',
    artworkUrl: '/sample/album.svg',
    audioUrl: '',
  },
  socials: [
    { id: 'social-instagram', label: 'Instagram', url: 'https://instagram.com/rogor', icon: 'instagram' },
    { id: 'social-x', label: 'X', url: 'https://x.com/rogor', icon: 'x' },
    { id: 'social-telegram', label: 'Telegram', url: 'https://t.me/rogor', icon: 'telegram' },
    { id: 'social-email', label: 'Email', url: 'mailto:hello@rogor.fun', icon: 'mail' },
  ],
  stories: [
    {
      id: 'story-morning',
      title: 'morning light',
      thumbnailUrl: '/sample/story-1.svg',
      mediaUrl: '/sample/story-1.svg',
      mediaType: 'image',
      createdAt: '2026-12-04T08:12:00.000Z',
    },
    {
      id: 'story-street',
      title: 'quiet street',
      thumbnailUrl: '/sample/story-2.svg',
      mediaUrl: '/sample/story-2.svg',
      mediaType: 'image',
      createdAt: '2026-12-03T19:40:00.000Z',
    },
    {
      id: 'story-sunday',
      title: 'slow sunday',
      thumbnailUrl: '/sample/story-3.svg',
      mediaUrl: '/sample/story-3.svg',
      mediaType: 'image',
      createdAt: '2026-12-01T11:05:00.000Z',
    },
    {
      id: 'story-blue',
      title: 'blue hour',
      thumbnailUrl: '/sample/story-4.svg',
      mediaUrl: '/sample/story-4.svg',
      mediaType: 'image',
      createdAt: '2026-11-29T18:22:00.000Z',
    },
  ],
  confessions: [
    {
      id: 'confession-1',
      text: "i still replay that one conversation. you probably don't even remember it.",
      category: 'secret',
      createdAt: '2026-12-05T22:10:00.000Z',
    },
    {
      id: 'confession-2',
      text: 'this site feels like a deep breath. thank you for making it.',
      category: 'compliment',
      createdAt: '2026-12-02T09:31:00.000Z',
    },
  ],
  messages: [
    {
      id: 'message-1',
      name: 'ana',
      text: 'found this from your instagram. staying a while.',
      createdAt: '2026-12-05T20:02:00.000Z',
    },
    {
      id: 'message-2',
      name: '',
      text: 'the song on here is perfect.',
      createdAt: '2026-12-03T23:47:00.000Z',
    },
  ],
  features: {
    music: true,
    stories: true,
    confessions: true,
    messages: true,
    elsewhere: true,
  },
  settings: {
    theme: 'light',
  },
}
