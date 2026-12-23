import { nameIdeals } from '../../data/brand'

/** The two ideals behind the name (supplied text, word for word). Used on Home and About. */
export default function NameIdeals({ className = '' }) {
  return (
    <dl className={`grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 ${className}`}>
      {nameIdeals.ideals.map((it) => (
        <div key={it.word} className="bg-paper p-8 md:p-12">
          <dt className="font-display text-display-l text-forest">{it.word}</dt>
          {/* The supplied text reads "Optimum — the highest standard…"; the dash is kept for screen readers and copy-paste. */}
          <dd className="mt-3 text-lead text-muted">
            <span className="sr-only">— </span>
            {it.meaning}
          </dd>
        </div>
      ))}
    </dl>
  )
}
