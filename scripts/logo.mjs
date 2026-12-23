// Generates the website's logo files from the master artwork supplied by Optenza Global (brand/optenza-logo.png,
// navy + gold on transparent). Run `npm run logo` after replacing the master, then build.
//   public/brand/logo.webp, logo.png        full logo for light backgrounds (header, share images, JSON-LD)
//   public/brand/logo-light.webp            navy parts turned ivory, for dark backgrounds (footer, mobile menu)
//   public/favicon-32.png, favicon-192.png  the G-and-ring emblem, transparent
//   public/apple-touch-icon.png             emblem on ivory, 180×180
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const master = path.join(root, 'brand/optenza-logo.png')
const out = path.join(root, 'public/brand')
fs.mkdirSync(out, { recursive: true })

const HEIGHT = 144 // 3× the largest display height (48 px)
const IVORY = [0xf4, 0xf0, 0xe6]

const logo = await sharp(master).trim().png().toBuffer()
const sized = await sharp(logo).resize({ height: HEIGHT }).png().toBuffer()
await sharp(sized).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, 'logo.webp'))
await sharp(sized).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo.png'))

// Light version: every blue-dominant (navy) pixel becomes ivory, keeping its alpha; gold (red-dominant) stays.
const { data, info } = await sharp(sized).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
for (let i = 0; i < data.length; i += 4) {
  if (data[i + 2] >= data[i]) [data[i], data[i + 1], data[i + 2]] = IVORY
}
await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, 'logo-light.webp'))

// Emblem: the mark left of the divider bar (the first 800 px of the 2172 px master), trimmed and squared.
const meta = await sharp(master).metadata()
const left = await sharp(master).extract({ left: 0, top: 0, width: Math.round(meta.width * 0.368), height: meta.height }).png().toBuffer()
const emblem = await sharp(left).trim().png().toBuffer()
const square = (size, background) =>
  sharp(emblem)
    .resize({ width: Math.round(size * 0.92), height: Math.round(size * 0.92), fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: Math.round(size * 0.04), bottom: Math.round(size * 0.04), left: Math.round(size * 0.04), right: Math.round(size * 0.04), background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .resize(size, size)
    .flatten(background ? { background } : false)
    .png({ compressionLevel: 9 })
const pub = path.join(root, 'public')
await square(32).toFile(path.join(pub, 'favicon-32.png'))
await square(192).toFile(path.join(pub, 'favicon-192.png'))
await square(180, '#f4f0e6').toFile(path.join(pub, 'apple-touch-icon.png'))

const { width, height } = await sharp(sized).metadata()
console.log(`logo ${width}×${height} (aspect ${(width / height).toFixed(3)}), emblem icons 32/180/192`)
