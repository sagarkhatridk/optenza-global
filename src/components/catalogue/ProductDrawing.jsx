// Simple isometric line drawings of each product shape, generated from the product's own dimensions.
// Our own artwork, not the manufacturer's catalogue drawings (CATALOGUE-ANALYSIS §8). Proportions follow the
// printed L × W × H where known; flagged products (dimensions null) use a neutral default for their shape.
// Decorative: the product name and size are always given in text next to the drawing.

const C = Math.cos(Math.PI / 6)
const S = 0.5
const iso = ([x, y, z]) => [(x - y) * C, (x + y) * S - z]
const n = (v) => v.toFixed(2)

const palettes = {
  white: { top: '#ffffff', front: '#efebe2', right: '#e2ddd2', inside: '#d6d0c3' },
  kraft: { top: '#d6b78a', front: '#c4a072', right: '#b08c5c', inside: '#9a7a4f' },
}

export const defaultDims = {
  'tuck-box': [9, 12, 9],
  'long-box': [9, 26, 6.5],
  'lidded-box': [14, 18, 6.5],
  tray: [9, 13, 3.5],
  'tray-plus': [10, 18, 4.8],
  clamshell: [11, 11, 8],
  wedge: [11, 4.5, 12.5],
  sheets: [16, 22, 0.6],
  roll: [6, 26, 6],
}

// Faces of a closed box whose nearest bottom corner is (L, W, 0).
const box = (L, W, H) => ({
  right: [[L, 0, 0], [L, W, 0], [L, W, H], [L, 0, H]],
  front: [[0, W, 0], [L, W, 0], [L, W, H], [0, W, H]],
  top: [[0, 0, H], [L, 0, H], [L, W, H], [0, W, H]],
})

function build(shape, [L, W, H], pal) {
  const fills = [] // { d, fill, rule }
  const strokes = [] // d
  const pts = [] // projected points, for the viewBox

  const poly = (p3) => {
    const p2 = p3.map(iso)
    pts.push(...p2)
    return 'M' + p2.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z'
  }
  const seg = (a, b) => {
    const [p, q] = [iso(a), iso(b)]
    pts.push(p, q)
    return `M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`
  }
  const circle = ([cx, cy], r) => {
    pts.push([cx - r, cy - r], [cx + r, cy + r])
    return `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`
  }
  const fill = (d, colour, rule) => fills.push({ d, fill: colour, rule })

  if (shape === 'tray' || shape === 'tray-plus') {
    const t = Math.min(L, W) * 0.06 // wall thickness
    const f = H * 0.12 // floor height
    fill(poly([[t, t, f], [L - t, t, f], [L - t, W - t, f], [t, W - t, f]]), pal.inside)
    fill(poly([[t, t, H], [t, W - t, H], [t, W - t, f], [t, t, f]]), pal.right)
    fill(poly([[t, t, H], [L - t, t, H], [L - t, t, f], [t, t, f]]), pal.front)
    if (shape === 'tray-plus') {
      const d = W * 0.66 // divider for the dip compartment
      fill(poly([[t, d, H], [L - t, d, H], [L - t, d, f], [t, d, f]]), pal.front)
    }
    const b = box(L, W, H)
    fill(poly(b.right), pal.right)
    fill(poly(b.front), pal.front)
    fill(poly(b.top) + poly([[t, t, H], [L - t, t, H], [L - t, W - t, H], [t, W - t, H]]), pal.top, 'evenodd')
  } else if (shape === 'wedge') {
    fill(poly([[L, 0, 0], [L, W, 0], [0, W, H], [0, 0, H]]), pal.top)
    fill(poly([[0, W, 0], [L, W, 0], [0, W, H]]), pal.front)
  } else if (shape === 'sheets') {
    for (let i = 0; i < 3; i++) {
      const shift = (p3) => p3.map(([x, y, z]) => [x + i * 1.6, y - i * 1.6, z + i * 0.9])
      const b = box(L, W, H)
      fill(poly(shift(b.right)), pal.right)
      fill(poly(shift(b.front)), pal.front)
      fill(poly(shift(b.top)), pal.top)
    }
  } else if (shape === 'roll') {
    const r = L / 2
    const b = box(L, W, H)
    fill(poly(b.right), pal.right)
    fill(poly(b.top), pal.top)
    const end = iso([r, W, r])
    fill(circle(end, r * 0.95), pal.front)
    fill(circle(end, r * 0.28), pal.inside)
  } else {
    // Closed boxes: tuck-box, long-box, lidded-box, clamshell.
    const b = box(L, W, H)
    fill(poly(b.right), pal.right)
    fill(poly(b.front), pal.front)
    fill(poly(b.top), pal.top)
    if (shape === 'tuck-box' || shape === 'long-box') {
      const k = Math.min(L, W) * 0.22 // tuck-flap fold on the lid
      strokes.push(seg([0, W - k, H], [L, W - k, H]))
    }
    if (shape === 'lidded-box' || shape === 'clamshell') {
      const s = H * (shape === 'clamshell' ? 0.45 : 0.78) // seam between base and lid
      strokes.push(seg([0, W, s], [L, W, s]), seg([L, W, s], [L, 0, s]))
    }
  }
  return { fills, strokes, pts }
}

export default function ProductDrawing({ shape, dimensions, finish = 'white', className = '' }) {
  const dims = dimensions ?? defaultDims[shape] ?? defaultDims['tuck-box']
  const pal = palettes[finish] ?? palettes.white
  const { fills, strokes, pts } = build(shape, dims, pal)

  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  const pad = span * 0.06
  const vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + 2 * pad, Math.max(...ys) - Math.min(...ys) + 2 * pad]

  return (
    <svg viewBox={vb.map(n).join(' ')} className={`product-drawing ${className}`} aria-hidden="true" focusable="false">
      <g style={{ stroke: 'var(--color-forest)' }} strokeWidth="1.1" strokeLinejoin="round">
        {fills.map((f, i) => (
          <path key={i} d={f.d} fill={f.fill} fillRule={f.rule} vectorEffect="non-scaling-stroke" />
        ))}
        {strokes.map((d, i) => (
          <path key={`s${i}`} d={d} fill="none" vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </svg>
  )
}
