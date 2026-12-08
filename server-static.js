import http from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'
import { neon } from '@neondatabase/serverless'

const PORT = Number(process.env.PORT ?? 10000)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'dist')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
}

const ALLOWED_ORIGINS = [
  'https://rogor.fun',
  'https://rogor-fun.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
]

const sql = neon(process.env.DATABASE_URL)

async function initDatabase() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS confessions (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), text TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())`
    await sql`CREATE TABLE IF NOT EXISTS stories (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), title TEXT NOT NULL, media_url TEXT NOT NULL, thumbnail_url TEXT, media_type TEXT NOT NULL, media_key TEXT, created_at TIMESTAMPTZ DEFAULT NOW())`
    await sql`CREATE TABLE IF NOT EXISTS visitors (id UUID PRIMARY KEY DEFAULT gen_random_uuid(), visitor_id TEXT UNIQUE NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW())`
    await sql`CREATE TABLE IF NOT EXISTS visitor_count (id INT PRIMARY KEY DEFAULT 1, count INT NOT NULL DEFAULT 0, visitors TEXT[] DEFAULT '{}')`
    await sql`INSERT INTO visitor_count (id, count, visitors) VALUES (1, 0, '{}') ON CONFLICT (id) DO NOTHING`
    console.log('Database initialized')
  } catch (e) {
    console.error('DB init error:', e)
  }
}

async function getConfessions() {
  return sql`SELECT * FROM confessions ORDER BY created_at DESC`
}

async function addConfession(text) {
  const rows = await sql`INSERT INTO confessions (text) VALUES (${text}) RETURNING *`
  return rows
}

async function deleteConfession(id) {
  await sql`DELETE FROM confessions WHERE id = ${id}`
  return sql`SELECT * FROM confessions ORDER BY created_at DESC`
}

async function getStories() {
  return sql`SELECT * FROM stories ORDER BY created_at DESC`
}

async function createStory(story) {
  const rows = await sql`INSERT INTO stories (title, media_url, thumbnail_url, media_type, media_key) VALUES (${story.title}, ${story.mediaUrl}, ${story.thumbnailUrl}, ${story.mediaType}, ${story.mediaKey}) RETURNING *`
  return rows
}

async function reorderStory(id, direction) {
  const stories = await sql`SELECT * FROM stories ORDER BY created_at ASC`
  const index = stories.findIndex(s => s.id === id)
  const target = index + direction
  if (index === -1 || target < 0 || target >= stories.length) return stories
  const [a, b] = [stories[index], stories[target]]
  await sql`UPDATE stories SET created_at = ${b.created_at} WHERE id = ${a.id}`
  await sql`UPDATE stories SET created_at = ${a.created_at} WHERE id = ${b.id}`
  return sql`SELECT * FROM stories ORDER BY created_at DESC`
}

async function deleteStory(id) {
  await sql`DELETE FROM stories WHERE id = ${id}`
  return sql`SELECT * FROM stories ORDER BY created_at DESC`
}

async function getVisitors() {
  const rows = await sql`SELECT count FROM visitor_count WHERE id = 1`
  return rows[0]?.count ?? 0
}

async function registerVisit(visitorId) {
  const result = await sql`INSERT INTO visitors (visitor_id) VALUES (${visitorId}) ON CONFLICT (visitor_id) DO NOTHING RETURNING visitor_id`
  if (result.length > 0) {
    await sql`UPDATE visitor_count SET count = count + 1, visitors = array_append(visitors, ${visitorId}) WHERE id = 1`
  }
  const rows = await sql`SELECT count FROM visitor_count WHERE id = 1`
  return rows[0]?.count ?? 0
}

function corsHeaders(origin) {
  const allowed = !origin || ALLOWED_ORIGINS.includes(origin)
  return {
    'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-token, x-file-name',
    'Access-Control-Allow-Credentials': 'true',
  }
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', chunk => { body += chunk })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch {
        resolve({})
      }
    })
    req.on('error', reject)
  })
}

function getAdminToken(req) {
  return req.headers['x-admin-token'] ?? ''
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin ?? ''
  const cors = corsHeaders(origin)

  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors)
    res.end()
    return
  }

  Object.entries(cors).forEach(([k, v]) => res.setHeader(k, v))

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
  const pathname = url.pathname

  if (pathname.startsWith('/api/')) {
    let body = {}
    if (req.method === 'POST' || req.method === 'PATCH') {
      const ct = req.headers['content-type'] ?? ''
      if (ct.includes('application/json')) {
        body = await parseBody(req)
      }
    }

    if (pathname === '/api/visitors' && req.method === 'GET') {
      const count = await getVisitors()
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ count }))
      return
    }

    if (pathname === '/api/visitors' && req.method === 'POST') {
      const visitorId = body.visitorId ?? crypto.randomUUID()
      const count = await registerVisit(visitorId)
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ count }))
      return
    }

    if (pathname === '/api/confessions' && req.method === 'GET') {
      const confessions = await getConfessions()
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ items: confessions }))
      return
    }

    if (pathname === '/api/confessions' && req.method === 'POST') {
      const text = body.text?.trim()
      if (!text || text.length < 2) {
        res.writeHead(400, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'Text too short' }))
        return
      }
      const confessions = await addConfession(text)
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ items: confessions }))
      return
    }

    if (pathname.startsWith('/api/confessions/')) {
      const id = pathname.split('/')[3]
      if (req.method === 'DELETE') {
        const adminToken = getAdminToken(req)
        if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
          res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
          res.end(JSON.stringify({ error: 'Unauthorized' }))
          return
        }
        const confessions = await deleteConfession(id)
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ items: confessions }))
        return
      }
    }

    if (pathname === '/api/stories' && req.method === 'GET') {
      const stories = await getStories()
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ items: stories }))
      return
    }

    if (pathname === '/api/stories' && req.method === 'POST') {
      const adminToken = getAdminToken(req)
      if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'Unauthorized' }))
        return
      }
      const story = {
        title: body.title ?? 'untitled',
        mediaUrl: body.mediaUrl ?? '',
        thumbnailUrl: body.thumbnailUrl ?? '',
        mediaType: body.mediaType ?? 'image',
        mediaKey: body.mediaKey ?? '',
      }
      const stories = await createStory(story)
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ items: stories }))
      return
    }

    if (pathname.startsWith('/api/stories/') && !pathname.startsWith('/api/stories/upload')) {
      const id = pathname.split('/')[3]
      if (req.method === 'PATCH') {
        const adminToken = getAdminToken(req)
        if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
          res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
          res.end(JSON.stringify({ error: 'Unauthorized' }))
          return
        }
        const direction = body.direction === -1 ? -1 : 1
        const stories = await reorderStory(id, direction)
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ items: stories }))
        return
      }
      if (req.method === 'DELETE') {
        const adminToken = getAdminToken(req)
        if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
          res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
          res.end(JSON.stringify({ error: 'Unauthorized' }))
          return
        }
        const stories = await deleteStory(id)
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ items: stories }))
        return
      }
    }

    if (pathname === '/api/stories/upload' && req.method === 'POST') {
      const adminToken = getAdminToken(req)
      if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'Unauthorized' }))
        return
      }
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ url: body.mediaUrl, key: body.mediaKey }))
      return
    }

    res.writeHead(404, { 'Content-Type': 'application/json', ...cors })
    res.end(JSON.stringify({ error: 'Not found' }))
    return
  }

  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain', ...cors })
    res.end('ok')
    return
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...cors })
    res.end()
    return
  }

  async function resolveFile(urlPath) {
    const decoded = decodeURIComponent(urlPath)
    const candidate = path.resolve(ROOT, `.${decoded}`)
    if (candidate !== ROOT && !candidate.startsWith(`${ROOT}${path.sep}`)) return null
    try {
      const info = await stat(candidate)
      if (info.isFile()) return candidate
      if (info.isDirectory()) {
        const index = path.join(candidate, 'index.html')
        if ((await stat(index)).isFile()) return index
      }
    } catch {
      void 0
    }
    return null
  }

  const file = (await resolveFile(pathname)) ?? path.join(ROOT, 'index.html')

  try {
    const info = await stat(file)
    const type = TYPES[path.extname(file)] ?? 'application/octet-stream'
    const cache = file.startsWith(`${ROOT}${path.sep}assets${path.sep}`)
      ? 'public, max-age=31536000, immutable'
      : 'no-cache, must-revalidate'
    const range = req.headers.range

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range)
      if (match) {
        const start = match[1] ? Number(match[1]) : 0
        const end = match[2] ? Number(match[2]) : info.size - 1
        if (start <= end && start < info.size) {
          res.writeHead(206, {
            'Content-Type': type,
            'Content-Length': end - start + 1,
            'Content-Range': `bytes ${start}-${end}/${info.size}`,
            'Accept-Ranges': 'bytes',
            'Cache-Control': cache,
            ...cors,
          })
          if (req.method === 'HEAD') { res.end(); return }
          createReadStream(file, { start, end }).pipe(res)
          return
        }
      }
    }

    res.writeHead(200, {
      'Content-Type': type,
      'Content-Length': info.size,
      'Accept-Ranges': 'bytes',
      'Cache-Control': cache,
      ...cors,
    })
    if (req.method === 'HEAD') { res.end(); return }
    createReadStream(file).pipe(res)
  } catch {
    if (!pathname.includes('.') || pathname === '/') {
      const fallback = path.join(ROOT, 'index.html')
      try {
        const info = await stat(fallback)
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': info.size,
          'Cache-Control': 'no-cache, must-revalidate',
          ...cors,
        })
        if (req.method === 'HEAD') { res.end(); return }
        createReadStream(fallback).pipe(res)
        return
      } catch { void 0 }
    }
    res.writeHead(404, { 'Content-Type': 'text/plain', ...cors })
    res.end('Not found')
  }
})

initDatabase().then(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`server listening on ${PORT}`)
  })
})