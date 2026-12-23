// Validates catalogue data and prints every displayed value with its source page (npm run check:data).
// Fails (exit 1) when a rule in WEBSITE-BLUEPRINT §9 is broken.
import { catalogues, catalogueStats } from '../src/data/catalogues/index.js'
import { applicationById } from '../src/data/applications.js'
import { certificationById } from '../src/data/certifications.js'

const SHAPES = ['tuck-box', 'long-box', 'lidded-box', 'tray', 'tray-plus', 'clamshell', 'wedge', 'sheets', 'roll']
const errors = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)

// WCAG contrast, for the per-catalogue accent (house colours: see src/styles/index.css).
const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0)
const contrast = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05) }
const HOUSE = { ivory: '#f4f0e6', paper: '#fbf9f4', band: '#0b2545' }

for (const c of catalogues) {
  const ids = new Set()
  const hex = /^#[0-9a-f]{6}$/i
  if (!hex.test(c.accent?.color ?? '') || !hex.test(c.accent?.deep ?? '')) err(c.id, 'accent needs color and deep as #rrggbb')
  else {
    for (const bg of ['ivory', 'paper']) if (contrast(c.accent.deep, HOUSE[bg]) < 4.5) err(c.id, `accent.deep is ${contrast(c.accent.deep, HOUSE[bg]).toFixed(2)}:1 on ${bg} (needs 4.5)`)
    if (contrast(c.accent.color, HOUSE.band) < 4.5) err(c.id, `accent.color is ${contrast(c.accent.color, HOUSE.band).toFixed(2)}:1 on the navy band (needs 4.5)`)
    console.log(`Accent ${c.accent.color} / ${c.accent.deep}: deep on ivory ${contrast(c.accent.deep, HOUSE.ivory).toFixed(2)}:1, color on navy ${contrast(c.accent.color, HOUSE.band).toFixed(2)}:1`)
  }
  if (!c.id || !/^[a-z0-9-]+$/.test(c.id)) err(c.id, 'catalogue id must be a lowercase slug')
  for (const id of c.certifications) if (!certificationById[id]) err(c.id, `unknown certification ${id}`)
  const catIds = new Set()
  console.log(`\nCatalogue ${c.number} · ${c.title} (${c.id})`)
  for (const cat of c.categories) {
    if (catIds.has(cat.id)) err(cat.id, 'duplicate category id')
    catIds.add(cat.id)
    if (!SHAPES.includes(cat.shape)) err(cat.id, `unknown shape ${cat.shape}`)
    for (const a of cat.madeFor) if (!applicationById[a]) err(cat.id, `unknown application ${a}`)
    if (!cat.seo?.title || !cat.seo?.description) err(cat.id, 'missing seo title/description')
    if (!cat.products.length) err(cat.id, 'category has no products')
    console.log(`\n  ${cat.name}`)
    console.log('  | id | product | size (cm) | units/carton | finishes | codes | page | flags |')
    console.log('  |---|---|---|---|---|---|---|---|')
    for (const p of cat.products) {
      const where = `${cat.id}/${p.id}`
      if (ids.has(p.id)) err(where, 'duplicate product id')
      ids.add(p.id)
      if (!Number.isInteger(p.source) || p.source < 1 || p.source > 12) err(where, 'missing catalogue page (source)')
      if (!SHAPES.includes(p.shape)) err(where, `unknown shape ${p.shape}`)
      if (p.dimensions != null && (p.dimensions.length !== 3 || p.dimensions.some((v) => typeof v !== 'number' || v <= 0)))
        err(where, 'dimensions must be null or three positive numbers')
      if (p.unitsPerCarton != null && !Number.isInteger(p.unitsPerCarton)) err(where, 'unitsPerCarton must be an integer or null')
      if (!p.finishes?.length || p.finishes.some((f) => !['white', 'kraft'].includes(f))) err(where, 'finishes must be white/kraft')
      if (p.skus) {
        if (p.finishes.includes('white') && !/-W(\d|-|$)|W\d/.test(p.skus.white ?? '')) err(where, 'white SKU missing or not a W code')
        if (p.finishes.includes('kraft') && !/-K(\d|-|$)|K\d/.test(p.skus.kraft ?? '')) err(where, 'kraft SKU missing or not a K code')
      }
      // Flag rules
      const flags = p.dataFlags ?? []
      if (flags.includes('C1') && p.dimensions) err(where, 'C1 flagged: dimensions must stay hidden')
      if (flags.includes('C4') && p.dimensions) err(where, 'C4 flagged: dimensions must stay hidden')
      if (flags.includes('C5') && (p.dimensions || p.unitsPerCarton != null)) err(where, 'C5 flagged: no size or carton data in source')
      if (flags.includes('C7') && p.skus) err(where, 'C7 flagged: board codes must not be shown')
      if (p.id === 'mealpack-db' && p.dimensions) err(where, 'C2: ZC-DB size duplicates the WrapPack and must stay hidden')
      const size = p.format ?? (p.dimensions ? p.dimensions.join(' × ') : 'On request')
      const codes = p.skus ? [p.skus.white, p.skus.kraft].filter(Boolean).join(', ') : '(hidden)'
      console.log(`  | ${p.id} | ${p.name}${p.option ? ' · ' + p.option : ''} | ${size} | ${p.unitsPerCarton ?? 'On request'} | ${p.finishes.join('/')} | ${codes} | p.${p.source} | ${flags.join(' ') || '–'} |`)
    }
  }
  const s = catalogueStats(c)
  console.log(`\n  Computed: ${s.categories} categories, ${s.products} products, finishes ${s.finishes.join(' & ')}`)
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.join('\n'))
  process.exit(1)
}
console.log('\nCatalogue data OK.')
