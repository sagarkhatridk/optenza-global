// Serves dist/ the way GitHub Pages does, for local QA of the pre-rendered build (npm run preview):
//   /about        → dist/about/index.html
//   /about/       → dist/about/index.html
//   unknown paths → dist/404.html with status 404
// (`vite preview` instead answers every unknown path with the home page, which breaks hydration checks.)
// Text files are gzipped when the browser accepts it, as GitHub Pages does, so Lighthouse sees realistic sizes.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'

const dist = path.resolve(import.meta.dirname, '../dist')
const port = Number(process.env.PORT || 4318)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.pdf': 'application/pdf',
}

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const file = path.join(dist, clean)
  if (!file.startsWith(dist)) return null
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return file
  const index = path.join(file, 'index.html')
  if (fs.existsSync(index)) return index
  return null
}

http
  .createServer((req, res) => {
    const file = resolve(req.url)
    const status = file ? 200 : 404
    const body = fs.readFileSync(file ?? path.join(dist, '404.html'))
    const type = file ? (types[path.extname(file)] ?? 'application/octet-stream') : types['.html']
    const gzip = /^(text\/|application\/(json|xml)|image\/svg)/.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')
    res.writeHead(status, { 'Content-Type': type, ...(gzip ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}) })
    res.end(gzip ? zlib.gzipSync(body) : body)
  })
  .listen(port, () => console.log(`Serving dist/ like GitHub Pages at http://localhost:${port}/`))
