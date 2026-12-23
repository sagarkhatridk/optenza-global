// Validates catalogue data and prints every displayed value with its source page (npm run check:data).
// Fails (exit 1) when a rule in WEBSITE-BLUEPRINT §9 is broken.
import { catalogues, catalogueStats } from '../src/data/catalogues/index.js'
import { applicationById } from '../src/data/applications.js'
import { certificationById } from '../src/data/certifications.js'

const SHAPES = ['tuck-box', 'long-box', 'lidded-box', 'tray', 'tray-plus', 'clamshell', 'wedge', 'sheets', 'roll']
const errors = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)

for (const c of catalogues) {
  const ids = new Set()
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
