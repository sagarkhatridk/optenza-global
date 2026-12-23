// Measures WCAG 2.x contrast ratios for the palette pairs the site uses (npm run contrast).
// Source of truth for the colours is src/styles/index.css; keep the table below in sync with it.
const colours = {
  ivory: '#F4F0E6',
  paper: '#FBF9F4',
  graphite: '#121A26',
  forest: '#0B2545', // logo navy (token name kept from the first palette)
  muted: '#4B5566',
  seaglass: '#D9A43A', // logo gold
  'seaglass-deep': '#8A5D0C', // deep gold
  kraft: '#BF9A68',
  'kraft-deep': '#7A5A2E',
}

// [foreground, background, use, minimum ratio]
const pairs = [
  ['graphite', 'ivory', 'body text', 4.5],
  ['graphite', 'paper', 'body text on cards', 4.5],
  ['muted', 'ivory', 'secondary text', 4.5],
  ['muted', 'paper', 'secondary text on cards', 4.5],
  ['forest', 'ivory', 'headings, buttons', 4.5],
  ['seaglass-deep', 'ivory', 'links, small accent text', 4.5],
  ['seaglass-deep', 'paper', 'links on cards', 4.5],
  ['kraft-deep', 'ivory', 'kraft label text', 4.5],
  ['ivory', 'forest', 'text on dark bands', 4.5],
  ['ivory', 'graphite', 'text on graphite', 4.5],
  ['seaglass', 'forest', 'accent text on dark (large only)', 3],
  ['seaglass', 'graphite', 'focus ring on dark (non-text)', 3],
  ['forest', 'paper', 'focus ring on light (non-text)', 3],
  ['seaglass', 'ivory', 'decoration only, never text', 0],
  ['kraft', 'ivory', 'decoration only, never text', 0],
]

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

let failed = 0
console.log('| Foreground | Background | Use | Ratio | Needed | Result |\n|---|---|---|---|---|---|')
for (const [fg, bg, use, min] of pairs) {
  const r = ratio(colours[fg], colours[bg])
  const ok = r >= min
  if (!ok) failed++
  console.log(`| ${fg} | ${bg} | ${use} | ${r.toFixed(2)}:1 | ${min ? min + ':1' : 'n/a'} | ${min ? (ok ? 'pass' : 'FAIL') : 'not for text'} |`)
}
if (failed) {
  console.error(`\n${failed} pair(s) below their minimum`)
  process.exit(1)
}
