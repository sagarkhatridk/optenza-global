import { regulations } from '../../data/regulations'
import { Label } from '../ui/primitives'
import ExternalLink from '../ui/ExternalLink'

// Sourced regulation cards (data/regulations.js), shared by Home and Sustainability. Always shown with the
// "not legal advice" note.
export default function RegulationList({ className = '' }) {
  return (
    <div className={className}>
      <ul className="grid gap-4 md:grid-cols-3">
        {regulations.map((r) => (
          <li key={r.id} data-reveal className="flex flex-col rounded-lg border border-line bg-ivory p-6">
            <Label tone="kraft">{r.region}</Label>
            <p className="mt-4 flex-1">{r.text}</p>
            <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4">
              <span className="sr-only">Source:</span>
              {r.sources.map((s) => (
                <ExternalLink key={s.url} href={s.url}>
                  {s.name}
                </ExternalLink>
              ))}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">Summaries for orientation, not legal advice. Check the rules that apply in your market.</p>
    </div>
  )
}
