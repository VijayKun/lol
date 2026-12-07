import { uid } from './utils'

const VISITOR_ID_KEY = 'rogor.visitor.id'
export const API_URL = String(import.meta.env.VITE_VISITOR_API_URL ?? '').replace(/\/$/, '')

let cachedId: string | null = null

export function getVisitorId(): string {
  if (cachedId) return cachedId
  try {
    const stored = localStorage.getItem(VISITOR_ID_KEY)
    if (stored) {
      cachedId = stored
      return stored
    }
    const id = uid()
    localStorage.setItem(VISITOR_ID_KEY, id)
    cachedId = id
    return id
  } catch {
    cachedId = uid()
    return cachedId
  }
}

async function readCount(response: Response): Promise<number> {
  if (!response.ok) throw new Error('Visitor request failed')
  const payload = (await response.json()) as { count?: unknown }
  if (typeof payload.count !== 'number' || !Number.isFinite(payload.count)) {
    throw new Error('Invalid visitor count')
  }
  return payload.count
}

export async function fetchVisitorCount(): Promise<number> {
  const response = await fetch(`${API_URL}/api/visitors`, {
    headers: { Accept: 'application/json' },
  })
  return readCount(response)
}

export async function registerVisit(): Promise<number> {
  const response = await fetch(`${API_URL}/api/visitors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ visitorId: getVisitorId() }),
  })
  return readCount(response)
}
