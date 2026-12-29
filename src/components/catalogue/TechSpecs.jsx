// Technical specifications for a category, as the manufacturer publishes them (data: category.specs).
// Desktop: a card laid over a full-width photo. Phones: the photo, then the card.
import Picture from '../ui/Picture'

export default function TechSpecs({ specs, photo }) {
  if (!specs?.length) return null
  return (
    <section aria-labelledby="specs-title" className="relative border-t border-line md:min-h-[44rem]">
      {photo ? (
        <Picture
          image={photo}
          sizes="100vw"
          className="block md:absolute md:inset-0"
          imgClassName="aspect-[16/10] w-full object-cover md:aspect-auto md:h-full"
        />
      ) : null}
      <div className="page-x relative mx-auto max-w-[90rem] py-10 md:py-16">
        <div data-reveal className="max-w-xl rounded-2xl border border-line bg-ivory/95 p-7 shadow-[0_30px_60px_-30px_rgba(11,37,69,0.45)] md:p-10 md:backdrop-blur">
          <h2 id="specs-title" className="text-display-m">
            Technical specifications
          </h2>
          <div className="mt-8 divide-y divide-line">
            {specs.map((g) => (
              <div key={g.group} className="grid gap-2 py-4 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <h3 className="label text-seaglass-deep">{g.group}</h3>
                <ul className="space-y-1.5 text-sm text-graphite">
                  {g.items.map((it) =>
                    Array.isArray(it) ? (
                      <li key={it[0]}>
                        <span className="text-muted">{it[0]}:</span> {it[1]}
                      </li>
                    ) : (
                      <li key={it}>{it}</li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">As stated by the manufacturer. Ask us for test reports and certificates.</p>
        </div>
      </div>
    </section>
  )
}
