// Serves the built app and the API: `npm run build && npm start`.
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createApi } from './api.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = path.join(root, 'dist')
const api = createApi(process.env.DB_FILE ?? path.join(root, 'data/db.json'))
const port = Number(process.env.PORT ?? 3000)
const host = process.env.HOST ?? '127.0.0.1'

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff' }

function serveStatic(req, res) {
  let name
  try {
    name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch {
    return res.writeHead(400).end()
  }
  let file = path.join(dist, name)
  const inside = file.startsWith(dist + path.sep)
  if (!inside || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    if (path.extname(name)) return res.writeHead(404).end()
    file = path.join(dist, 'index.html') // page addresses are handled in the browser
  }
  const hashed = name.startsWith('/assets/')
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'cache-control': hashed ? 'max-age=31536000, immutable' : 'no-cache' })
  fs.createReadStream(file).pipe(res)
}

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/ is missing. Run `npm run build` first.')
  process.exit(1)
}
http.createServer((req, res) => api(req, res, () => serveStatic(req, res)))
  .listen(port, host, () => console.log(`GPS-CORE: http://${host}:${port}`))
