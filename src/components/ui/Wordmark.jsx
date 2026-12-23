// Optenza Global's logo (supplied artwork: brand/optenza-logo.png; files made by `npm run logo`).
// tone="dark" is the original navy and gold, for light backgrounds. tone="light" turns the navy parts ivory, for the
// dark footer and menu. The image's alt text is the company name, so a link around it is named "Optenza Global".
const base = import.meta.env.BASE_URL
const ASPECT = 616 / 144 // trimmed logo, see scripts/logo.mjs

export default function Wordmark({ tone = 'dark', className = 'h-9 md:h-11' }) {
  const file = tone === 'dark' ? 'logo.webp' : 'logo-light.webp'
  return (
    <img
      src={`${base}brand/${file}`}
      alt="Optenza Global"
      width={Math.round(44 * ASPECT)}
      height={44}
      decoding="async"
      className={`block w-auto ${className}`}
    />
  )
}
