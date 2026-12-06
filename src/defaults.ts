import type { SiteData } from './types'

export const STORY_FALLBACKS = [
  '/sample/story-1.svg',
  '/sample/story-2.svg',
  '/sample/story-3.svg',
]

export const defaultData: SiteData = {
  profile: {
    name: 'Vijay',
    bio: '',
    avatarUrl: '/avatar.jpg',
    location: '',
    status: '',
  },
  background: {
    type: 'video',
    color: 'auto',
    mediaUrl: '/dtla-night-540.mp4',
    fallbackUrl: '/dtla-night-poster.jpg',
    blur: 0,
    overlay: 0.35,
    overlayTint: 'dark',
    grain: true,
  },
  track: {
    id: 'track-slot',
    title: 'you know this place is never gonna change',
    artist: 'Carmichael',
    artworkUrl: '/sample/album.svg',
    audioUrl: '/audio/carmichael-gone.mp3',
  },
socials: [
    { id: 'social-instagram', label: 'Instagram', url: 'https://www.instagram.com/0ojon?knvt=MXcxdTZsazIyMDdqOQ==', icon: 'instagram' },
    { id: 'social-x', label: 'X', url: 'https://x.com/V1jayy', icon: 'x' },
    { id: 'social-threads', label: 'Threads', url: 'https://www.threads.com/@v1jayys', icon: 'threads' },
    { id: 'social-pinterest', label: 'Pinterest', url: 'https://pin.it/2D7lC6Kup', icon: 'pinterest' },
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
    elsewhere: true,
  },
settings: {
    theme: 'dark',
  },
}

