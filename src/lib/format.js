// Formatting shared by catalogue components. Locale fixed to en-GB so the pre-rendered HTML and the
// hydrated page always produce identical strings.
const num = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 })

export const ON_REQUEST = 'On request'

/** [L, W, H] in cm → "9 × 12.3 × 9.85 cm"; null → "On request". */
export function formatDimensions(d) {
  return d ? `${d.map((v) => num.format(v)).join(' × ')} cm` : ON_REQUEST
}

export function formatUnits(u) {
  return u == null ? ON_REQUEST : num.format(u)
}

export function productLabel(p) {
  return p.option ? `${p.name} · ${p.option}` : p.name
}

/** Link to the enquiry page with the interest pre-selected (read by the enquiry form in Phase 6). */
export function enquiryHref(...parts) {
  return `/contact?interest=${encodeURIComponent(parts.filter(Boolean).join('/'))}`
}
