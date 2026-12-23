import { certifications, ownClaims } from '../data/certifications'
import { catalogues } from '../data/catalogues/index.js'
import { site } from '../data/site'
import { Container, Label, PageIntro } from '../components/ui/primitives'
import EnquiryCta from '../components/sections/EnquiryCta'
import { enquiryHref } from '../lib/format'

// Certifications (WEBSITE-BLUEPRINT §6.8, CATALOGUE-ANALYSIS §5). One card per claim with issuer, scope, the
// catalogue's own words, what the catalogue does not say, and the evidence status. Text only: no logos (decided
// 23 Dec 2026). "SUPD Exempt" (catalogue p.4) is left out until there is evidence of what it rests on (D9).
const partner = catalogues[0].partner.name


function Row({ term, children }) {
  return (
    <div className="grid gap-1 border-t border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
      <dt className="text-sm text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export default function Certifications() {
  return (
    <>
      <PageIntro
        label="Certifications"
        title="Certifications and verification."
        lead={`${partner}'s materials carry third-party certifications. Each card shows who issued it, what it applies to, and what the catalogue does not say, so you know exactly what is covered.`}
      />

      <Container as="section" aria-labelledby="certs-title" className="pb-16 md:pb-24">
        <h2 id="certs-title" className="sr-only">
          Third-party certifications
        </h2>
        <ul className="grid gap-6">
          {certifications.map((c) => (
            <li key={c.id} id={c.id} tabIndex={-1} data-reveal className="rounded-lg border border-line bg-paper p-6 outline-none focus-visible:ring-2 focus-visible:ring-forest md:p-10">
              <article aria-labelledby={`${c.id}-title`} className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h3 id={`${c.id}-title`} className="text-display-m">
                    {c.claim}
                  </h3>
                </div>
                <dl className="md:col-span-8">
                  <Row term="Issued by">
                    {c.issuer}
                    {c.issuerNote ? <span className="mt-1 block text-sm text-muted">{c.issuerNote}</span> : null}
                  </Row>
                  <Row term="Applies to">{c.appliesTo}</Row>
                  <Row term="In the catalogue">
                    <blockquote>&ldquo;{c.quote}&rdquo;</blockquote>
                    <span className="mt-1 block text-xs text-muted">
                      {partner} catalogue 2026, page {c.page}
                    </span>
                  </Row>
                  {c.caveat ? <Row term="Good to know">{c.caveat}</Row> : null}
                  <Row term="Not stated">
                    <ul className="list-disc space-y-1 pl-5">
                      {c.notStated.map((n) => (
                        <li key={n}>{n.charAt(0).toUpperCase() + n.slice(1)}</li>
                      ))}
                    </ul>
                  </Row>
                  <Row term="Evidence">
                    {c.verified ? 'Certificate reviewed.' : `Certificate details are being confirmed with ${partner}.`}
                  </Row>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      </Container>

      <section aria-labelledby="own-title" className="border-t border-line">
        <Container className="py-16 md:py-24">
          <Label>Stated by {partner}</Label>
          <h2 id="own-title" className="mt-4 max-w-3xl text-display-l">
            Claims without a named certifier.
          </h2>
          <ul className="mt-10 grid gap-6">
            {ownClaims.map((c) => (
              <li key={c.id} className="grid gap-4 rounded-lg border border-line p-6 md:grid-cols-12 md:p-10">
                <h3 className="text-display-m md:col-span-4">{c.claim}</h3>
                <div className="md:col-span-8">
                  <blockquote>&ldquo;{c.quote}&rdquo;</blockquote>
                  <p className="mt-1 text-xs text-muted">
                    {partner} catalogue 2026, page {c.page}
                  </p>
                  <p className="mt-4 text-sm text-muted">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-prose text-sm text-muted">
            Certifications are held by {partner}. {site.name} is an {site.partnerStatement} and does not manufacture
            these products. Certification marks are not shown on this site.
          </p>
        </Container>
      </section>

      <EnquiryCta title="Need the certificate details?" text="Tell us which certification and market you need it for." to={enquiryHref('certifications')} />
    </>
  )
}
