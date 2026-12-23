// Converts source photos into responsive AVIF + WebP files and a manifest for <Picture>.
//   npm run images
// Input:  assets-src/images/<name>.(jpg|jpeg|png|webp)   (git-ignored; record every source in CREDITS.md)
// Output: public/images/<name>-<width>.(avif|webp)        (widths 480/640/800/1200/1600, never upscaled)
//         src/assets/images/manifest.json                 ({ [name]: { width, height, sources } })
// Optional alt text: assets-src/images/alt.json  ({ "<name>": "Alt text" }).
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const srcDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, 'assets-src/images')
const outDir = path.join(root, 'public/images')
const manifestFile = path.join(root, 'src/assets/images/manifest.json')
const WIDTHS = [480, 640, 800, 1200, 1600]
const QUALITY = { avif: 52, webp: 72 }

if (!fs.existsSync(srcDir)) {
  console.log(`No source folder at ${srcDir}; nothing to do.`)
  process.exit(0)
}
fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(path.dirname(manifestFile), { recursive: true })

const altFile = path.join(srcDir, 'alt.json')
const alts = fs.existsSync(altFile) ? JSON.parse(fs.readFileSync(altFile, 'utf8')) : {}
const files = fs.readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
const manifest = {}
let total = 0

for (const f of files) {
  const name = path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const input = sharp(path.join(srcDir, f)).rotate() // respect EXIF orientation
  const { width, height } = await input.metadata()
  const widths = WIDTHS.filter((w) => w < width).concat(width <= 1600 ? [width] : [])
  const sources = { avif: [], webp: [] }
  for (const w of [...new Set(widths)]) {
    for (const fmt of ['avif', 'webp']) {
      const file = `${name}-${w}.${fmt}`
      const info = await input.clone().resize({ width: w }).toFormat(fmt, { quality: QUALITY[fmt] }).toFile(path.join(outDir, file))
      sources[fmt].push({ w, file })
      total += info.size
    }
  }
  const finalWidth = Math.min(width, 1600)
  manifest[name] = {
    width: finalWidth,
    height: Math.round((height * finalWidth) / width),
    ...(alts[name] ? { alt: alts[name] } : {}),
    sources,
  }
  console.log(`${f} → ${name} (${sources.webp.map((s) => s.w).join('/')})`)
}

fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n')
console.log(`${files.length} image(s), ${(total / 1024).toFixed(0)} KB written to public/images`)
