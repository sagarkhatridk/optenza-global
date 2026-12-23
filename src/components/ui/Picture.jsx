// Responsive image from the manifest that scripts/images.mjs writes (src/assets/images/manifest.json).
// Each entry: { width, height, alt?, sources: { avif: [{ w, file }], webp: [...] } }. Files live in public/images/.
// `priority` marks the one LCP image per page (eager + high fetch priority); everything else lazy-loads.
// `small` (optional): a differently cropped image for screens below 768 px (art direction), so phones don't download
// the parts of a tall photo that the mobile layout crops away.
const base = import.meta.env.BASE_URL

const srcset = (list) => list.map((s) => `${base}images/${s.file} ${s.w}w`).join(', ')

const SMALL = '(max-width: 767px)'

export default function Picture({ image, small, alt, sizes = '100vw', smallSizes = sizes, priority = false, className = '', imgClassName = '' }) {
  if (!image) return null
  const webp = image.sources.webp
  const fallback = webp[Math.min(1, webp.length - 1)]
  return (
    <picture className={className}>
      {small ? <source media={SMALL} type="image/avif" srcSet={srcset(small.sources.avif)} sizes={smallSizes} /> : null}
      {small ? <source media={SMALL} type="image/webp" srcSet={srcset(small.sources.webp)} sizes={smallSizes} /> : null}
      <source type="image/avif" srcSet={srcset(image.sources.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(webp)} sizes={sizes} />
      <img
        src={`${base}images/${fallback.file}`}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt ?? ''}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={imgClassName}
      />
    </picture>
  )
}
