import http from 'node:http'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'

const { Pool, Client } = pg

const PORT = Number(process.env.PORT ?? 10000)
const SSL = { rejectUnauthorized: false }
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? '*')
  .split(',')
  .map((value) => value.trim())
  .filter(Boolean)
const BUCKET = 'story-media'
const ENDPOINT = String(process.env.AWS_ENDPOINT_URL_S3 ?? '').replace(/\/$/, '')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: SSL,
  max: 5,
})

const s3 = new S3Client({
  forcePathStyle: true,
  endpoint: ENDPOINT || undefined,
  region: process.env.AWS_REGION || undefined,
  credentials: {
    accessKeyId: String(process.env.AWS_ACCESS_KEY_ID ?? ''),
    secretAccessKey: String(process.env.AWS_SECRET_ACCESS_KEY ?? ''),
  },
})

async function initSchema() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL,
    ssl: SSL,
  })
  await client.connect()
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS visitors (
        visitor_id text PRIMARY KEY,
        first_seen_at timestamptz NOT NULL DEFAULT now()
      )
    `)
    await client.query(`
      CREATE TABLE IF NOT EXISTS confessions (
        id text PRIMARY KEY,
        text text NOT NULL,
        category text NOT NULL DEFAULT 'thought',
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `)
    await client.query(`
      CREATE TABLE IF NOT EXISTS stories (
        id text PRIMARY KEY,
        title text NOT NULL,
        thumbnail_url text NOT NULL DEFAULT '',
        media_url text NOT NULL DEFAULT '',
        media_type text NOT NULL DEFAULT 'image',
        media_key text NOT NULL DEFAULT '',
        position integer NOT NULL DEFAULT 0,
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `)
    await client.query(`
      INSERT INTO stories (id, title, thumbnail_url, media_url, media_type, position) VALUES
        ('story-morning', 'morning light', '/sample/story-1.svg', '/sample/story-1.svg', 'image', 0),
        ('story-street', 'quiet street', '/sample/story-2.svg', '/sample/story-2.svg', 'image', 1),
        ('story-sunday', 'slow sunday', '/sample/story-3.svg', '/sample/story-3.svg', 'image', 2),
        ('story-blue', 'blue hour', '/sample/story-4.svg', '/sample/story-4.svg', 'image', 3)
      ON CONFLICT (id) DO NOTHING
    `)
    await client.query(
      `
      INSERT INTO confessions (id, text, category) VALUES
        ($1, $2, 'secret'),
        ($3, $4, 'compliment')
      ON CONFLICT (id) DO NOTHING
    `,
      [
        'confession-1',
        "i still replay that one conversation. you probably don't even remember it.",
        'confession-2',
        'this site feels like a deep breath. thank you for making it.',
      ],
    )
  } finally {
    await client.end()
  }
}

function fail(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
  })
  res.end(payload)
}

function applyCors(req, res) {
  const origin = req.headers.origin
  if (!origin) return
  if (ALLOWED_ORIGINS.includes('*')) {
    res.setHeader('Access-Control-Allow-Origin', '*')
  } else if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-token')
}

function requireAdmin(req) {
  if (!process.env.ADMIN_TOKEN) throw fail(503, 'Admin writes are not configured')
  if (req.headers['x-admin-token'] !== process.env.ADMIN_TOKEN) throw fail(401, 'Unauthorized')
}

async function readBuffer(req, limit) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw fail(413, 'File too large')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

async function readJson(req, limit = 4096) {
  const buffer = await readBuffer(req, limit)
  if (!buffer.length) return {}
  try {
    return JSON.parse(buffer.toString('utf8'))
  } catch {
    throw fail(400, 'Invalid JSON')
  }
}

function mapStory(row) {
  return {
    id: row.id,
    title: row.title,
    thumbnailUrl: row.thumbnail_url,
    mediaUrl: row.media_url,
    mediaType: row.media_type,
    createdAt: new Date(row.created_at).toISOString(),
  }
}

function mapConfession(row) {
  return {
    id: row.id,
    text: row.text,
    category: row.category,
    createdAt: new Date(row.created_at).toISOString(),
  }
}

async function getStories() {
  const result = await pool.query('SELECT * FROM stories ORDER BY position ASC, created_at DESC')
  return result.rows.map(mapStory)
}

async function getConfessions() {
  const result = await pool.query('SELECT * FROM confessions ORDER BY created_at DESC LIMIT 500')
  return result.rows.map(mapConfession)
}

async function handleRequest(req, res) {
  applyCors(req, res)

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
  const path = url.pathname

  if (req.method === 'GET' && path === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' })
    res.end('ok')
    return
  }

  if (req.method === 'GET' && path === '/api/visitors') {
    const result = await pool.query('SELECT count(*)::int AS count FROM visitors')
    sendJson(res, 200, { count: result.rows[0].count })
    return
  }

  if (req.method === 'POST' && path === '/api/visitors') {
    const body = await readJson(req)
    const visitorId = body?.visitorId
    if (typeof visitorId !== 'string' || !/^[A-Za-z0-9_-]{8,128}$/.test(visitorId)) {
      throw fail(400, 'Invalid visitorId')
    }
    await pool.query(
      'INSERT INTO visitors (visitor_id) VALUES ($1) ON CONFLICT (visitor_id) DO NOTHING',
      [visitorId],
    )
    const result = await pool.query('SELECT count(*)::int AS count FROM visitors')
    sendJson(res, 200, { count: result.rows[0].count })
    return
  }

  if (req.method === 'GET' && path === '/api/confessions') {
    sendJson(res, 200, { items: await getConfessions() })
    return
  }

  if (req.method === 'POST' && path === '/api/confessions') {
    const body = await readJson(req)
    const text = typeof body?.text === 'string' ? body.text.trim() : ''
    const category = typeof body?.category === 'string' ? body.category : 'thought'
    if (text.length < 2 || text.length > 1000) throw fail(400, 'Invalid confession')
    if (!['thought', 'secret', 'compliment', 'question', 'other'].includes(category)) {
      throw fail(400, 'Invalid category')
    }
    await pool.query(
      'INSERT INTO confessions (id, text, category) VALUES ($1, $2, $3)',
      [randomUUID(), text, category],
    )
    sendJson(res, 201, { items: await getConfessions() })
    return
  }

  if (req.method === 'DELETE' && path.startsWith('/api/confessions/')) {
    requireAdmin(req)
    const id = decodeURIComponent(path.slice('/api/confessions/'.length))
    await pool.query('DELETE FROM confessions WHERE id = $1', [id])
    sendJson(res, 200, { items: await getConfessions() })
    return
  }

  if (req.method === 'GET' && path === '/api/stories') {
    sendJson(res, 200, { items: await getStories() })
    return
  }

  if (req.method === 'POST' && path === '/api/stories/upload') {
    requireAdmin(req)
    if (!ENDPOINT) throw fail(503, 'Object storage is not configured')
    const contentType = String(req.headers['content-type'] ?? 'application/octet-stream').split(';')[0]
    const filename = String(req.headers['x-file-name'] ?? '')
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/webm']
    if (!allowed.includes(contentType)) throw fail(400, 'Unsupported file type')
    const extension = contentType.split('/')[1].replace('jpeg', 'jpg')
    const key = `stories/${randomUUID()}.${extension}`
    const body = await readBuffer(req, 22 * 1024 * 1024)
    await s3.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: body,
        ContentType: contentType,
        CacheControl: 'public, max-age=31536000, immutable',
      }),
    )
    sendJson(res, 201, { url: `${ENDPOINT}/${BUCKET}/${key}`, key, filename })
    return
  }

  if (req.method === 'POST' && path === '/api/stories') {
    requireAdmin(req)
    const body = await readJson(req)
    const title = typeof body?.title === 'string' ? body.title.trim().slice(0, 60) : ''
    const mediaUrl = typeof body?.mediaUrl === 'string' ? body.mediaUrl : ''
    const thumbnailUrl = typeof body?.thumbnailUrl === 'string' ? body.thumbnailUrl : ''
    const mediaType = body?.mediaType === 'video' ? 'video' : 'image'
    const mediaKey = typeof body?.mediaKey === 'string' && body.mediaKey.startsWith('stories/') ? body.mediaKey : ''
    if (!title || !mediaUrl) throw fail(400, 'Invalid story')
    const next = await pool.query('SELECT COALESCE(MIN(position), 0) - 1 AS position FROM stories')
    await pool.query(
      'INSERT INTO stories (id, title, thumbnail_url, media_url, media_type, media_key, position) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [randomUUID(), title, thumbnailUrl, mediaUrl, mediaType, mediaKey, next.rows[0].position],
    )
    sendJson(res, 201, { items: await getStories() })
    return
  }

  const storyMatch = path.match(/^\/api\/stories\/([^/]+)$/)

  if (req.method === 'PATCH' && storyMatch) {
    requireAdmin(req)
    const id = decodeURIComponent(storyMatch[1])
    const body = await readJson(req)
    const direction = body?.direction === -1 ? -1 : body?.direction === 1 ? 1 : 0
    if (!direction) throw fail(400, 'Invalid direction')
    const rows = (await pool.query('SELECT id, position FROM stories ORDER BY position ASC, created_at DESC')).rows
    const index = rows.findIndex((row) => row.id === id)
    const target = index + direction
    if (index < 0 || target < 0 || target >= rows.length) throw fail(404, 'Story not found')
    await pool.query('UPDATE stories SET position = $1 WHERE id = $2', [rows[target].position, rows[index].id])
    await pool.query('UPDATE stories SET position = $1 WHERE id = $2', [rows[index].position, rows[target].id])
    sendJson(res, 200, { items: await getStories() })
    return
  }

  if (req.method === 'DELETE' && storyMatch) {
    requireAdmin(req)
    const id = decodeURIComponent(storyMatch[1])
    const found = await pool.query('SELECT media_key FROM stories WHERE id = $1', [id])
    if (found.rows[0]?.media_key && ENDPOINT) {
      await s3.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: found.rows[0].media_key }))
    }
    await pool.query('DELETE FROM stories WHERE id = $1', [id])
    sendJson(res, 200, { items: await getStories() })
    return
  }

  throw fail(404, 'Not found')
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    console.error(error)
    if (!res.headersSent) {
      sendJson(res, error.status ?? 500, { error: error.status ? error.message : 'Request failed' })
    } else {
      res.end()
    }
  })
})

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required')
  process.exit(1)
}

initSchema()
  .then(() => {
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`content-api listening on ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('Could not initialize database', error)
    process.exit(1)
  })
