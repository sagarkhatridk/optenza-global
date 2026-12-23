// PLACEHOLDER wordmark, typographic only, until Optenza's own logo is supplied (decision D3).
// Not a final logo: replace this component's contents when the real artwork arrives.
export default function Wordmark({ tone = 'dark', className = '' }) {
  const main = tone === 'dark' ? 'text-forest' : 'text-ivory'
  const sub = tone === 'dark' ? 'text-muted' : 'text-ivory/80'
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      {/* Real words with a space, capitalised by CSS, so the accessible name reads "Optenza Global". */}
      <span className={`font-display text-[1.45rem] uppercase tracking-[0.14em] ${main}`}>Optenza</span>{' '}
      <span className={`mt-1 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.62em] ${sub}`}>Global</span>
    </span>
  )
}
