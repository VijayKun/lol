import type { Confession, Story } from '../types'
import { API_URL } from './visitor'

const TOKEN_KEY = 'rogor.admin.token'
const STORY_BUCKET = 'story-media'

interface ListResponse<T> {
  items: T[]
}

export type NewStory = Omit<Story, 'id' | 'createdAt'> & {
  mediaKey?: string
}

export function getAdminToken(): string {
  try {
    return localStorage.getItem(TOKEN_KEY) ?? ''
  } catch {
    return ''
  }
}

export function setAdminToken(token: string): void {
  try {
    localStorage.setItem(TOKEN_KEY, token.trim())
  } catch {
    void 0
  }
}

async function parse<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return (await response.json()) as T
}

async function adminHeaders(): Promise<Record<string, string>> {
  const token = getAdminToken()
  if (!token) throw new Error('Set the admin token in settings first')
  return { 'Content-Type': 'application/json', 'x-admin-token': token }
}

export async function fetchConfessions(): Promise<Confession[]> {
  const response = await fetch(`${API_URL}/api/confessions`)
  return (await parse<ListResponse<Confession>>(response)).items
}

export async function fetchStories(): Promise<Story[]> {
  const response = await fetch(`${API_URL}/api/stories`)
  return (await parse<ListResponse<Story>>(response)).items
}

export async function submitConfession(text: string): Promise<Confession[]> {
  if (!API_URL) {
    throw new Error('VITE_VISITOR_API_URL is not configured')
  }
  const response = await fetch(`${API_URL}/api/confessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`API ${response.status}: ${errorText}`)
  }
  return (await parse<ListResponse<Confession>>(response)).items
}

export async function deleteConfession(id: string): Promise<Confession[]> {
  const response = await fetch(`${API_URL}/api/confessions/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: await adminHeaders(),
  })
  return (await parse<ListResponse<Confession>>(response)).items
}

export async function createStory(story: NewStory): Promise<Story[]> {
  const marker = `/${STORY_BUCKET}/`
  const index = story.mediaUrl.indexOf(marker)
  const mediaKey = story.mediaKey ?? (index >= 0 ? story.mediaUrl.slice(index + marker.length) : '')
  const response = await fetch(`${API_URL}/api/stories`, {
    method: 'POST',
    headers: await adminHeaders(),
    body: JSON.stringify({
      title: story.title,
      thumbnailUrl: story.thumbnailUrl,
      mediaUrl: story.mediaUrl,
      mediaType: story.mediaType,
      mediaKey,
    }),
  })
  return (await parse<ListResponse<Story>>(response)).items
}

export async function reorderStory(id: string, direction: -1 | 1): Promise<Story[]> {
  const response = await fetch(`${API_URL}/api/stories/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: await adminHeaders(),
    body: JSON.stringify({ direction }),
  })
  return (await parse<ListResponse<Story>>(response)).items
}

export async function deleteStory(id: string): Promise<Story[]> {
  const response = await fetch(`${API_URL}/api/stories/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: await adminHeaders(),
  })
  return (await parse<ListResponse<Story>>(response)).items
}

export async function uploadStoryMedia(file: Blob & { name?: string }): Promise<{ url: string; key: string }> {
  const token = getAdminToken()
  if (!token) throw new Error('Set the admin token in settings first')
  const response = await fetch(`${API_URL}/api/stories/upload`, {
    method: 'POST',
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
      'x-admin-token': token,
      'x-file-name': file.name ?? 'story',
    },
    body: file,
  })
  return parse<{ url: string; key: string }>(response)
}
