// Generates the 1200×630 share images (Open Graph) into public/og/, one per page, from page data and the
// optimised photos in public/images/. Run `npm run og` after changing titles, catalogues or photos, then build.
// Renders with the installed Chrome (or Edge) through playwright-core; no browser download needed.
// The logo comes from public/brand (npm run logo). Photos are Zerocircle's (see CREDITS.md), so each image with a photo carries "Photo: Zerocircle".
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import { allPages } from '../src/data/pages.js'
import { site } from '../src/data/site.js'
import { getCatalogue, getCategory } from '../src/data/catalogues/index.js'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'public/og')
fs.mkdirSync(out, { recursive: true })

export const ogSlug = (p) => (p === '/' ? 'home' : p.slice(1).replace(/\//g, '-'))

const photo = (name) => {
  const dir = path.join(root, 'public/images')
  const file = fs.readdirSync(dir).filter((f) => f.startsWith(name + '-') && /^\d+$/.test(f.slice(name.length + 1, -5)) && f.endsWith('.webp'))
    .sort((a, b) => parseInt(a.slice(name.length + 1)) - parseInt(b.slice(name.length + 1)))
    .find((f) => parseInt(f.slice(name.length + 1)) >= 800)
  return file ? pathToFileURL(path.join(dir, file)).href : null
}

const STATIC = {
  '/': { eyebrow: site.partnerStatement, heading: site.promise, image: 'zc-cover' },
  '/catalogues': { eyebrow: 'Catalogues', heading: 'Materials and packaging made by nature', image: 'zc-cover' },
  '/sustainability': { eyebrow: 'Sustainability', heading: 'Seaweed coating and PFAS-free packaging', image: 'zc-seaweed-polymer' },
  '/applications': { eyebrow: 'Applications', heading: 'Packaging by application', image: 'zc-box-stack' },
  '/certifications': { eyebrow: 'Certifications', heading: 'What each certification covers', image: 'zc-coating-brush' },
  '/about': { eyebrow: 'About', heading: 'An export house rooted in India', image: 'zc-polymer-pour' },
  '/contact': { eyebrow: 'Enquire', heading: 'Tell us what you pack', image: 'zc-cover' },
  '/privacy': { eyebrow: 'Privacy', heading: 'How this website handles your information', image: null },
}

function spec(p) {
  if (p.kind === 'catalogue') {
    const c = getCatalogue(p.catalogueId)
    return { eyebrow: `Catalogue ${c.number} · ${c.partner.name}`, heading: c.title, image: c.images.cover, accent: c.accent.deep }
  }
  if (p.kind === 'category') {
    const c = getCatalogue(p.catalogueId)
    const cat = getCategory(p.catalogueId, p.categoryId)
    return { eyebrow: `Catalogue ${c.number} · ${c.partner.name}`, heading: cat.name, image: `cat-${cat.id}`, accent: c.accent.deep }
  }
  return STATIC[p.path]
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const font = (f) => pathToFileURL(path.join(root, 'public/fonts', f)).href

function html({ eyebrow, heading, image, accent = '#8a5d0c' }) {
  const src = image ? photo(image) : null
  if (image && !src) throw new Error(`no optimised photo for ${image}; run npm run images`)
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>
@font-face { font-family: Newsreader; src: url('${font('newsreader-latin-wght-normal.woff2')}'); font-weight: 200 800; }
@font-face { font-family: Hanken; src: url('${font('hanken-grotesk-latin-wght-normal.woff2')}'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #f4f0e6; color: #0b2545; font-family: Hanken; display: flex; overflow: hidden; }
.text { flex: 1; padding: 64px 56px 56px 72px; display: flex; flex-direction: column; }
.logo { height: 56px; width: auto; align-self: flex-start; }
.mid { margin-top: auto; margin-bottom: auto; }
.eyebrow { font-size: 17px; letter-spacing: .16em; text-transform: uppercase; color: ${accent}; font-weight: 500; }
h1 { font-family: Newsreader; font-weight: 400; font-size: ${heading.length > 34 ? 62 : 74}px; line-height: 1.04; letter-spacing: -.01em; margin-top: 22px; }
.foot { font-size: 15px; letter-spacing: .14em; text-transform: uppercase; color: #4b5566; border-top: 1px solid rgb(18 26 31 / .16); padding-top: 20px; }
.photo { width: ${src ? 470 : 0}px; position: relative; }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.photo span { position: absolute; right: 14px; bottom: 12px; font-size: 13px; color: #fff; background: rgb(28 33 31 / .55); padding: 3px 8px; border-radius: 4px; }
.band { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: #0b2545; }
</style></head><body>
<div class="text">
  <img class="logo" src="${pathToFileURL(path.join(root, 'public/brand/logo.png')).href}" alt="">
  <div class="mid"><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(heading)}</h1></div>
  <div class="foot">${esc(site.name)}${eyebrow === site.partnerStatement ? '' : ' · ' + esc(site.partnerStatement)}</div>
</div>
${src ? `<div class="photo"><img src="${src}" alt=""><span>Photo: Zerocircle</span></div>` : ''}
<div class="band"></div>
</body></html>`
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch({ channel: 'msedge' }))
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const tmp = path.join(os.tmpdir(), 'optenza-og.html')
const keep = new Set()
for (const p of allPages.filter((p) => p.path !== '*')) {
  const s = spec(p)
  if (!s) throw new Error(`no share-image spec for ${p.path}`)
  fs.writeFileSync(tmp, html(s))
  await page.goto(pathToFileURL(tmp).href)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle')
  const name = `${ogSlug(p.path)}.jpg`
  await page.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 82 })
  keep.add(name)
  console.log(`og/${name}`)
}
for (const f of fs.readdirSync(out)) if (!keep.has(f)) fs.rmSync(path.join(out, f))
await browser.close()
fs.rmSync(tmp, { force: true })
