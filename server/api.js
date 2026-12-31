// HTTP layer, used by the Vite dev server, `vite preview` and server/index.js.
//   GET  /api/data?rev=N          -> { rev } when nothing changed, otherwise { rev, data }
//   POST /api/run { action, args } -> { rev, data, result }
//   GET  /api/map | /api/live?id= | /api/fences | /api/track?id=&from=&to= | /api/route?p=lat,lng;lat,lng
//        /api/days?ids=a,b&from= | /api/activity   (live.js)
import { gzipSync } from 'node:zlib'
import { actions } from './actions.js'
import { openDb, UserError } from './db.js'
import { createLive, snapToRoads } from './live.js'

const MAX_BODY = 1024 * 1024

async function readJson(req) {
  // Browsers cannot send this content type cross-site without permission, so other websites cannot write here.
  if (!req.headers['content-type']?.startsWith('application/json')) throw new UserError('درخواست نامعتبر است')
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw new UserError('درخواست خیلی بزرگ است')
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new UserError('درخواست نامعتبر است')
  }
}

export function createApi(file) {
  const db = openDb(file)
  const live = createLive(db.read)
  const reads = {
    '/api/map': () => live.map(),
    '/api/live': (q) => live.positions(q.get('id')),
    '/api/fences': () => live.fences(),
    '/api/track': (q) => live.track(q.get('id'), Number(q.get('from')), Number(q.get('to'))),
    '/api/days': (q) => live.days(q.get('ids'), Number(q.get('from'))),
    '/api/activity': () => live.activity(),
    '/api/route': (q) => snapToRoads(q.get('p')),
  }

  return async function api(req, res, next) {
    const url = new URL(req.url, 'http://localhost')
    if (!url.pathname.startsWith('/api/')) return next()
    const send = (status, body) => {
      const text = JSON.stringify(body)
      const zip = text.length > 2000 && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...(zip && { 'content-encoding': 'gzip' }) })
      res.end(zip ? gzipSync(text, { level: 4 }) : text)
    }
    try {
      if (req.method === 'GET' && url.pathname === '/api/data') {
        const { rev, ...data } = db.read()
        return send(200, String(rev) === url.searchParams.get('rev') ? { rev } : { rev, data })
      }
      if (req.method === 'GET' && Object.hasOwn(reads, url.pathname)) return send(200, await reads[url.pathname](url.searchParams))
      if (req.method === 'POST' && url.pathname === '/api/run') {
        const { action, args } = await readJson(req)
        let result
        if (action === 'reset') db.reset()
        else {
          if (!Object.hasOwn(actions, action)) throw new UserError(`عملیات ناشناخته: ${action}`)
          result = db.transact((draft) => actions[action](draft, args ?? {}))
        }
        const { rev, ...data } = db.read()
        return send(200, { rev, data, result })
      }
      send(404, { error: 'پیدا نشد' })
    } catch (error) {
      if (error instanceof UserError) return send(400, { error: error.message })
      console.error('[api]', error)
      send(500, { error: 'خطای سرور داده. data/db.json را بررسی کنید.' })
    }
  }
}
