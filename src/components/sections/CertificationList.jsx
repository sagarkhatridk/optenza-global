import { certificationById } from '../../data/certifications'

// Text-only certification rows (no logos, decided 23 Dec 2026), each with issuer and exact scope.
export default function CertificationList({ ids }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {ids.map((id) => {
        const c = certificationById[id]
        return (
          <li key={id} className="grid gap-2 py-5 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <h3 className="font-sans text-base font-medium text-forest">{c.claim}</h3>
              <p className="text-sm text-muted">{c.issuer}</p>
            </div>
            <div className="md:col-span-8">
              <p>
                <span className="label mr-2 text-seaglass-deep">Applies to</span>
                {c.appliesTo}
              </p>
              <p className="mt-1 text-muted">&ldquo;{c.quote}&rdquo;</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
