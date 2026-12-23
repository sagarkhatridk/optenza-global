// Exploded isometric view of the material: paper or paperboard with the seaweed-based coating lifted above it.
// Illustrative only: no thicknesses or weights are implied. The SVG is decorative; the numbered legend next to
// it carries the meaning in text. Motion (CSS, styles/index.css): the coating drops onto the board, then the guides
// and markers fade in, driven by the diagram's own scroll position; static where unsupported or under reduced motion.

const C = Math.cos(Math.PI / 6)
const iso = ([x, y, z]) => [(x - y) * C, (x + y) * 0.5 - z]
const d = (pts) => 'M' + pts.map((p) => iso(p).map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z'

const L = 30
const W = 22

function slab(z, h, col, className) {
  const top = [[0, 0, z + h], [L, 0, z + h], [L, W, z + h], [0, W, z + h]]
  const front = [[0, W, z], [L, W, z], [L, W, z + h], [0, W, z + h]]
  const right = [[L, 0, z], [L, W, z], [L, W, z + h], [L, 0, z + h]]
  return (
    <g className={className} style={{ stroke: 'var(--color-forest)' }} strokeWidth="1" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
      <path d={d(front)} fill={col.front} vectorEffect="non-scaling-stroke" />
      <path d={d(right)} fill={col.right} vectorEffect="non-scaling-stroke" />
      <path d={d(top)} fill={col.top} vectorEffect="non-scaling-stroke" />
    </g>
  )
}

const MARK_OFFSET = 7

// Numbered marker just right of a slab's right face, with a short leader line to it.
function Marker({ at, n }) {
  const [ax, ay] = iso(at)
  const x = iso([L, 0, 0])[0] + MARK_OFFSET
  const y = ay
  return (
    <g className="layer-mark">
      <line x1={ax} y1={ay} x2={x - 2.4} y2={y} style={{ stroke: 'var(--color-forest)' }} strokeWidth="0.35" />
      <circle cx={x} cy={y} r="2.4" style={{ fill: 'var(--color-forest)' }} />
      <text x={x} y={y + 1.05} textAnchor="middle" fontSize="3" fill="#f4f0e6" fontFamily="Hanken Grotesk, sans-serif" fontWeight="600">
        {n}
      </text>
    </g>
  )
}

export default function LayerDiagram({ className = '' }) {
  const board = { top: '#d6b78a', front: '#c4a072', right: '#b08c5c' }
  const coat = { top: '#a9c8bf', front: '#8db3a8', right: '#7aa498' }
  const lift = 9
  // Dashed guides from the board's top corners up to the lifted coating.
  const guides = [[0, W], [L, W], [L, 0]].map(([x, y]) => [iso([x, y, 3]), iso([x, y, 3 + lift])])
  const minX = iso([0, W, 0])[0]
  const minY = iso([0, 0, 3 + lift + 1])[1]
  const maxX = iso([L, 0, 0])[0] + MARK_OFFSET + 3
  const maxY = iso([L, W, 0])[1]
  const pad = 3
  return (
    <svg
      viewBox={`${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${(maxX - minX + 2 * pad).toFixed(1)} ${(maxY - minY + 2 * pad).toFixed(1)}`}
      className={`layer-diagram ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {slab(0, 3, board)}
      {guides.map(([a, b], i) => (
        <line key={i} className="layer-guide" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: 'var(--color-forest)' }} strokeOpacity="0.45" strokeDasharray="1.2 1.2" strokeWidth="0.35" />
      ))}
      {slab(3 + lift, 1, coat, 'layer-coat')}
      <Marker at={[L, W * 0.6, 3 + lift + 0.5]} n="1" />
      <Marker at={[L, W * 0.6, 1.5]} n="2" />
    </svg>
  )
}
