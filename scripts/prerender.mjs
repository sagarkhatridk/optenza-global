// Pre-renders every route to static HTML after `vite build` and `vite build --ssr` (see package.json "build").
// - dist/<route>/index.html for each path in src/data/pages.js, including the generated catalogue routes
// - dist/404.html for unknown URLs (GitHub Pages serves it with a 404 status)
// - dist/robots.txt and dist/sitemap.xml (robots.txt names the sitemap only once site.indexable is true)
// Each page gets its own <title>, description, canonical, Open Graph tags and, while the site is a
// preview, a noindex robots tag. The client hydrates this HTML (src/main.jsx).
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)
const { render, prerenderPaths, pageForPath, redirects, pageSource, structuredData, jsonLd, BASE, site } = ssr

// Vite's client manifest maps each source module to its built chunk. Each page's chunk (and the shared chunks
// it imports) gets a modulepreload link, so the browser fetches it alongside the main script.
const manifestFile = path.join(dist, '.vite/manifest.json')
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
function preloads(component) {
  const files = new Set()
  const walk = (key) => {
    const entry = manifest[key]
    if (!entry || entry.isEntry) return // the entry script is already in the template
    if (files.has(entry.file)) return
    files.add(entry.file)
    for (const k of entry.imports ?? []) walk(k)
  }
  const key = pageSource(component)
  if (!manifest[key]) throw new Error(`no chunk for ${key} in the Vite manifest`)
  walk(key)
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="${BASE}${f}" />`)
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--app-->', '<!--head-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html has no ${marker} marker`)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Share image per page, made by `npm run og` (public/og/<slug>.jpg). The 404 page uses the home image.
const ogSlug = (p) => (p === '/' ? 'home' : p.slice(1).replace(/\//g, '-'))
function ogImage(page) {
  const name = `og/${ogSlug(page.path === '*' ? '/' : page.path)}.jpg`
  if (!fs.existsSync(path.join(dist, name))) throw new Error(`${page.path}: no share image ${name}; run npm run og`)
  return site.url + '/' + name
}

function head(page, urlPath) {
  // Trailing slash: GitHub Pages serves /about/ and 301-redirects /about; a canonical must not point at a redirect.
  const url = site.url + (urlPath === '/' ? '/' : urlPath + '/')
  const img = ogImage(page)
  const ld = structuredData(page)
  return [
    ...preloads(page.component),
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    site.indexable ? null : '<meta name="robots" content="noindex, nofollow" />',
    site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}" />` : null,
    page.path === '*' ? null : `<link rel="canonical" href="${esc(url)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    '<meta property="og:locale" content="en_GB" />',
    `<meta property="og:image" content="${esc(img)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(page.title)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(img)}" />`,
    ld ? `<script type="application/ld+json">${jsonLd(ld)}</script>` : null,
  ]
    .filter(Boolean)
    .join('\n    ')
}

async function write(file, urlPath, page) {
  const app = await render(urlPath)
  // Guard: a page that suspended while rendering comes out as a placeholder plus a hidden segment moved in by
  // script, which leaves the page empty without JavaScript. Fail the build rather than ship that.
  if (/<!--\$\?-->|<template id="B:|hidden id="S:/.test(app)) {
    throw new Error(`${urlPath}: page content was not rendered inline (a lazy component suspended on the server)`)
  }
  const main = app.slice(app.indexOf('<main'), app.indexOf('</main>'))
  if (!/<h1[\s>]/.test(main)) throw new Error(`${urlPath}: no <h1> inside <main> in the pre-rendered HTML`)
  // The page's priority image (fetchPriority="high", the LCP candidate) is preloaded first in <head>, ahead of the
  // font preloads and module preloads, so it doesn't queue behind them on a slow connection.
  // With art direction (a `media` source for small screens), each AVIF source gets its own preload with that media.
  const pictures = app.match(/<picture[^>]*>(?:(?!<\/picture>)[\s\S])*?<\/picture>/g) ?? []
  const priority = pictures.find((p) => p.includes('fetchPriority="high"'))
  const avif = priority ? [...priority.matchAll(/<source (?:media="([^"]+)" )?type="image\/avif" srcSet="([^"]+)" sizes="([^"]+)"\/>/g)] : []
  const imagePreload = avif
    .map(([, media], i, all) => {
      const [, , srcset, sizes] = all[i]
      // The un-mediated source applies to every screen not matched by an earlier media source.
      const m = media ?? (all.length > 1 ? '(min-width: 768px)' : null)
      return `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset}" imagesizes="${sizes}"${m ? ` media="${m}"` : ''} fetchpriority="high" />\n    `
    })
    .join('')
  // A hero film's poster frame is the LCP element on the home page: preload it at high priority too.
  const poster = app.match(/<video[^>]*\sposter="([^"]+)"/)?.[1]
  const posterPreload = poster ? `<link rel="preload" as="image" href="${poster}" fetchpriority="high" />\n    ` : ''
  const html = template
    .replace('<link rel="preload"', posterPreload + imagePreload + '<link rel="preload"')
    .replace('<!--head-->', head(page, urlPath))
    .replace('<!--app-->', app)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  return app.length
}

const written = []
for (const p of prerenderPaths) {
  const file = p === '/' ? path.join(dist, 'index.html') : path.join(dist, p.slice(1), 'index.html')
  const size = await write(file, p, pageForPath(p))
  written.push([p, size])
}
await write(path.join(dist, '404.html'), '/404', pageForPath('/404'))
written.push(['404.html', 0])

// Redirect pages for old or bare addresses (GitHub Pages has no server redirects): an instant meta refresh plus
// script, noindex, and a canonical to the target so search engines consolidate on the new URL.
for (const [from, to] of Object.entries(redirects)) {
  if (prerenderPaths.includes(from)) throw new Error(`redirect ${from} would overwrite a real page`)
  const target = `${BASE}${to.slice(1)}/`
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8" />
<title>Redirecting · ${esc(site.name)}</title>
<meta name="robots" content="noindex" />
<link rel="canonical" href="${esc(site.url + to + '/')}" />
<meta http-equiv="refresh" content="0; url=${esc(target)}" />
<script>location.replace(${JSON.stringify(target)} + location.hash)</script>
</head>
<body><p>This page has moved to <a href="${esc(target)}">${esc(site.url + to + '/')}</a>.</p></body>
</html>
`
  const file = path.join(dist, from.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  written.push([`${from} → ${to}`, 0])
}

// robots.txt: crawlable either way, so crawlers can read the noindex tag on preview builds.
// sitemap.xml is always built (canonical URLs, trailing slash); robots.txt points to it only once the site is
// indexable, so search engines aren't handed a list of noindex pages.
const robots = ['User-agent: *', 'Allow: /']
const urls = prerenderPaths.map((p) => `  <url><loc>${esc(site.url + (p === '/' ? '/' : p + '/'))}</loc></url>`).join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
if (site.indexable) robots.push(`Sitemap: ${site.url}/sitemap.xml`)
fs.writeFileSync(path.join(dist, 'robots.txt'), robots.join('\n') + '\n')

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
console.log(`pre-rendered ${written.length} pages (${site.indexable ? 'indexable' : 'noindex preview'}):`)
for (const [p, size] of written) console.log(`  ${p}${size ? `  ${(size / 1024).toFixed(1)} KB` : ''}`)
