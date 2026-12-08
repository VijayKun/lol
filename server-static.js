import http from 'node:http'
import { createReadStream, createWriteStream, mkdirSync, existsSync } from 'node:fs'
import { stat, readFile, writeFile, unlink, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'

const PORT = Number(process.env.PORT ?? 10000)
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const DATA_DIR = process.env.DATA_DIR ?? path.resolve(process.cwd(), 'data')

// Ensure data directory exists
mkdirSync(DATA_DIR, { recursive: true })

const CONFESSIONS_FILE = path.join(DATA_DIR, 'confessions.json')
const STORIES_FILE = path.join(DATA_DIR, 'stories.json')
const VISITORS_FILE = path.join(DATA_DIR, 'visitors.json')
const MEDIA_DIR = path.join(DATA_DIR, 'media')

mkdirSync(MEDIA_DIR, { recursive: true })

// Initialize data files if missing
async function initDataFiles() {
  if (!existsSync(CONFESSIONS_FILE)) await writeFile(CONFESSIONS_FILE, '[]')
  if (!existsSync(STORIES_FILE)) await writeFile(STORIES_FILE, '[]')
  if (!existsSync(VISITORS_FILE)) await writeFile(VISITORS_FILE, '{"count":0,"visitors":[]}')
}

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

function corsHeaders(origin) {
  const allowed = !origin || ALLOWED_ORIGINS.includes(origin)
  return {
    'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-token, x-file-name',
    'Access-Control-Allow-Credentials': 'true',
  }
}

async function readJson(file) {
  try {
    const content = await readFile(file, 'utf-8')
    return JSON.parse(content)
  } catch {
    return []
  }
}

async function writeJson(file, data) {
  await writeFile(file, JSON.stringify(data, null, 2))
}

async function getConfessions() {
  return readJson(CONFESSIONS_FILE)
}

async function addConfession(text) {
  const confessions = await getConfessions()
  const newConfession = {
    id: crypto.randomUUID(),
    text,
    createdAt: new Date().toISOString(),
  }
  confessions.unshift(newConfession)
  await writeJson(CONFESSIONS_FILE, confessions)
  return confessions
}

async function deleteConfession(id) {
  const confessions = await getConfessions()
  const filtered = confessions.filter(c => c.id !== id)
  await writeJson(CONFESSIONS_FILE, filtered)
  return filtered
}

async function getStories() {
  return readJson(STORIES_FILE)
}

async function createStory(story) {
  const stories = await getStories()
  const newStory = {
    id: crypto.randomUUID(),
    ...story,
    createdAt: new Date().toISOString(),
  }
  stories.unshift(newStory)
  await writeJson(STORIES_FILE, stories)
  return stories
}

async function reorderStory(id, direction) {
  const stories = await getStories()
  const index = stories.findIndex(s => s.id === id)
  if (index === -1) return stories
  const target = index + direction
  if (target < 0 || target >= stories.length) return stories
  ;[stories[index], stories[target]] = [stories[target], stories[index]]
  await writeJson(STORIES_FILE, stories)
  return stories
}

async function deleteStory(id) {
  const stories = await getStories()
  const filtered = stories.filter(s => s.id !== id)
  await writeJson(STORIES_FILE, filtered)
  return filtered
}

async function getVisitors() {
  const data = await readJson(VISITORS_FILE)
  return data.count ?? 0
}

async function registerVisit(visitorId) {
  const data = await readJson(VISITORS_FILE)
  const visitors = data.visitors ?? []
  if (!visitors.includes(visitorId)) {
    visitors.push(visitorId)
    data.count = visitors.length
    data.visitors = visitors
    await writeJson(VISITORS_FILE, data)
  }
  return data.count ?? visitors.length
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

function parseMultipart(req) {
  return new Promise((resolve, reject) => {
    const contentType = req.headers['content-type'] ?? ''
    const match = contentType.match(/boundary=(.+)$/)
    if (!match) return reject(new Error('No boundary'))
    const boundary = `--${match[1]}`
    let buffer = Buffer.alloc(0)
    req.on('data', chunk => { buffer = Buffer.concat([buffer, chunk]) })
    req.on('end', () => {
      const parts = buffer.toString('binary').split(boundary)
      const result = { fields: {}, file: null }
      for (const part of parts) {
        if (!part.includes('\r\n\r\n')) continue
        const [headerBlock, ...contentParts] = part.split('\r\n\r\n')
        const content = contentParts.join('\r\n\r\n').replace(/\r\n$/, '')
        const headers = headerBlock.split('\r\n').reduce((acc, line) => {
          const [k, v] = line.split(': ')
          if (k) acc[k.toLowerCase()] = v
          return acc
        }, {})
        const disp = headers['content-disposition'] ?? ''
        const nameMatch = disp.match(/name="([^"]+)"/)
        const fileNameMatch = disp.match(/filename="([^"]+)"/)
        if (fileNameMatch) {
          const fileBuffer = Buffer.from(content, 'binary')
          result.file = { buffer: fileBuffer, name: fileNameMatch[1], type: headers['content-type'] }
        } else if (nameMatch) {
          result.fields[nameMatch[1]] = content.replace(/\r\n$/, '')
        }
      }
      resolve(result)
    })
    req.on('error', reject)
  })
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin ?? ''
  const cors = corsHeaders(origin)

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors)
    res.end()
    return
  }

  // Set CORS headers for all responses
  Object.entries(cors).forEach(([k, v]) => res.setHeader(k, v))

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
  const pathname = url.pathname

  // API routes
  if (pathname.startsWith('/api/')) {
    // Parse body for POST/PATCH
    let body = {}
    if (req.method === 'POST' || req.method === 'PATCH') {
      const ct = req.headers['content-type'] ?? ''
      if (ct.includes('application/json')) {
        body = await parseBody(req)
      } else if (ct.includes('multipart/form-data')) {
        const multipart = await parseMultipart(req)
        body = multipart.fields
        req.file = multipart.file
      }
    }

    // Visitors
    if (pathname === '/api/visitors') {
      if (req.method === 'GET') {
        const count = await getVisitors()
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ count }))
        return
      }
      if (req.method === 'POST') {
        const visitorId = body.visitorId ?? crypto.randomUUID()
        const count = await registerVisit(visitorId)
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ count }))
        return
      }
    }

    // Confessions
    if (pathname === '/api/confessions') {
      if (req.method === 'GET') {
        const confessions = await getConfessions()
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ items: confessions }))
        return
      }
      if (req.method === 'POST') {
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
    }

    // Confession by ID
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

    // Stories
    if (pathname === '/api/stories') {
      if (req.method === 'GET') {
        const stories = await getStories()
        res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ items: stories }))
        return
      }
      if (req.method === 'POST') {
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
    }

    // Story by ID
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

    // Story media upload
    if (pathname === '/api/stories/upload' && req.method === 'POST') {
      const adminToken = getAdminToken(req)
      if (!adminToken || adminToken !== process.env.ADMIN_TOKEN) {
        res.writeHead(401, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'Unauthorized' }))
        return
      }
      if (!req.file) {
        res.writeHead(400, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'No file uploaded' }))
        return
      }
      const ext = path.extname(req.file.name) || '.bin'
      const key = `${crypto.randomUUID()}${ext}`
      const filePath = path.join(MEDIA_DIR, key)
      await writeFile(filePath, req.file.buffer)
      const url = `/media/${key}`
      res.writeHead(200, { 'Content-Type': 'application/json', ...cors })
      res.end(JSON.stringify({ url, key }))
      return
    }

    // Media files
    if (pathname.startsWith('/media/')) {
      const key = pathname.slice(7)
      const filePath = path.join(MEDIA_DIR, key)
      try {
        const info = await stat(filePath)
        const type = TYPES[path.extname(filePath)] ?? 'application/octet-stream'
        res.writeHead(200, {
          'Content-Type': type,
          'Content-Length': info.size,
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'public, max-age=31536000, immutable',
          ...cors,
        })
        createReadStream(filePath).pipe(res)
        return
      } catch {
        res.writeHead(404, { 'Content-Type': 'application/json', ...cors })
        res.end(JSON.stringify({ error: 'Not found' }))
        return
      }
    }

    // 404 for unknown API
    res.writeHead(404, { 'Content-Type': 'application/json', ...cors })
    res.end(JSON.stringify({ error: 'Not found' }))
    return
  }

  // Health check
  if (pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain', ...cors })
    res.end('ok')
    return
  }

  // Static files (GET/HEAD only)
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...cors })
    res.end()
    return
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
    // SPA fallback
    if (!file.includes('.') && file.endsWith('index.html')) {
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

await initDataFiles()

server.listen(PORT, '0.0.0.0', () => {
  console.log(`server listening on ${PORT}`)
})