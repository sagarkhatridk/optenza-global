import { Link } from 'react-router'
import { pages } from '../data/pages'
import { catalogues, categoryPath } from '../data/catalogues/index.js'
import { site } from '../data/site'
import { Container, Label, PageIntro } from '../components/ui/primitives'
import { CategoryCard } from '../components/catalogue/Cards'
import EnquiryCta from '../components/sections/EnquiryCta'

// Canada landing page (2 Jan 2027, from the keyword list Sagar supplied). Written to the same rule as the rest of the
// site: only what the catalogue states, attributed to the manufacturer.
// The keywords we cannot truthfully claim (BPI certified, CFIA compliant, "biodegradable", a supplier or stock in
// Canada, local suppliers in Toronto/Vancouver/Montreal) appear only as questions with honest answers, never as
// claims. Change those answers only when Optenza supplies evidence (certificate, import documentation, warehouse).
const c = catalogues[0]
const cat = (id) => c.categories.find((x) => x.id === id)

const material = [
  ['Seaweed barrier coating', 'A bio-based polymer derived from seaweed replaces the plastic lining on paper and paperboard.'],
  ['PFAS-free', 'The manufacturer states the whole range is 100% PFAS-free. The catalogue names no test report.'],
  ['Grease resistant', 'Formed products pass a minimum KIT 10 on the plain surface, as stated by the manufacturer.'],
  ['Home compostable', 'Certified home compostable by TÜV Austria (OK compost HOME), as shown in the catalogue.'],
  ['Recyclable with paper', 'Stated as recyclable in standard paper recycling streams. Acceptance depends on local collection.'],
  ['Food contact', 'The manufacturer states compliance with US FDA and EU 10/2011 food-contact regulations.'],
]

const buyers = [
  ['Importers and wholesale distributors', 'The standard range in white and kraft, packed in cartons, for resale across Canada.'],
  ['Quick-service and restaurant chains', 'Burger boxes, snack trays and wrap for takeaway, delivery and QSR counters.'],
  ['Cafés, bakeries and caterers', 'Food boxes and trays for pastries, desserts, sides and single meals.'],
  ['Packaging converters', 'Seaweed-coated paperboard in rolls up to 108 cm wide, to form your own products.'],
]

export default function Canada() {
  const faq = [
    {
      q: 'Is the packaging BPI certified?',
      a: (
        <>
          BPI certification is not stated in the manufacturer&rsquo;s catalogue. BPI covers commercial (industrial)
          compostability in North America; the certification the catalogue shows is TÜV Austria&rsquo;s OK compost HOME,
          for home composting. If your buyers or municipality require BPI, tell us and we&rsquo;ll confirm what is available.
        </>
      ),
    },
    {
      q: 'Is it CFIA compliant, and does it meet Canadian food-contact rules?',
      a: (
        <>
          The manufacturer states compliance with US FDA and EU 10/2011 food-contact regulations, and the catalogue lists Intertek for food-contact safety. A
          Canada-specific assessment is not stated in the catalogue. Tell us what your importer or food inspector needs and
          we&rsquo;ll confirm which documents can be supplied; until then, treat it as requiring confirmation.
        </>
      ),
    },
    {
      q: 'Is it biodegradable?',
      a: (
        <>
          We don&rsquo;t use the word, because it says nothing about how or where a material breaks down. The specific
          claims are: certified home compostable (TÜV Austria) and recyclable in paper streams. See{' '}
          <Link to={pages.certifications.path} className="link">what each certification covers</Link>.
        </>
      ),
    },
    {
      q: 'Can it replace greaseproof paper?',
      a: (
        <>
          <Link to={categoryPath(c, cat('coated-wrap'))} className="link">Coated Wrap</Link> is a grease-resistant
          wrapping paper with no added plastic layer and no PFAS, for wraps, rolls and handheld food. Ask us whether samples are available
          to test with your own menu.
        </>
      ),
    },
    {
      q: 'Can we print our own brand on it (private label)?',
      a: (
        <>
          The manufacturer states the material is compatible with digital printing, and the paperboard also with offset
          and flexo printing. Custom printing, minimum quantities and lead times are confirmed per order.
        </>
      ),
    },
    {
      q: 'Do you have stock in Canada, or suppliers in Toronto, Vancouver or Montreal?',
      a: (
        <>
          {site.name} is an export house based in India, and this site doesn&rsquo;t list a warehouse in Canada. Enquiries
          are welcome from anywhere in Canada, including Toronto, Vancouver and Montreal: tell us your city, products and
          quantities, and we&rsquo;ll come back with the options.
        </>
      ),
    },
  ]

  return (
    <>
      <PageIntro
        label="Canada"
        title="Seaweed-coated food packaging for Canada."
        lead={`Plastic-free, PFAS-free burger boxes, takeaway food boxes, fibre trays, wrap and coated paperboard, for importers, distributors and foodservice brands in Canada. ${site.name} brings the range to international buyers as an authorised channel partner of the manufacturer.`}
      />

      <section aria-labelledby="ca-range-title" className="band-sand wave-top">
        <Container className="py-16 md:py-24">
          <Label>The range</Label>
          <h2 id="ca-range-title" className="mt-4 max-w-3xl text-display-l">
            Six formats for takeaway, delivery and QSR.
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.categories.map((x, i) => (
              <li key={x.id}>
                <CategoryCard catalogue={c} category={x} index={i} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="ca-material-title" className="border-t border-line">
        <Container className="py-16 md:py-24">
          <Label>The material</Label>
          <h2 id="ca-material-title" className="mt-4 max-w-3xl text-display-l">
            An algae-based coating in place of plastic.
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {material.map(([t, d]) => (
              <div key={t} className="border-t border-line pt-5">
                <dt className="font-display text-xl text-forest">{t}</dt>
                <dd className="mt-2 text-muted">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-prose text-sm text-muted">
            All claims are the manufacturer&rsquo;s. {site.name} does not manufacture these products. Read more about{' '}
            <Link to={pages.sustainability.path} className="link">the seaweed coating</Link> and{' '}
            <Link to={pages.certifications.path} className="link">its certifications</Link>.
          </p>
        </Container>
      </section>

      <section aria-labelledby="ca-buyers-title" className="band-tide wave-top">
        <Container className="py-16 md:py-24">
          <Label>Who we work with</Label>
          <h2 id="ca-buyers-title" className="mt-4 max-w-3xl text-display-l">
            B2B supply for Canadian businesses.
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {buyers.map(([t, d]) => (
              <li key={t} className="rounded-lg border border-line bg-paper p-6">
                <h3 className="font-display text-xl text-forest">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose">
            Not sure which format fits? See <Link to={pages.applications.path} className="link">packaging by application</Link>.
          </p>
        </Container>
      </section>

      <section aria-labelledby="ca-faq-title" className="border-t border-line">
        <Container className="py-16 md:py-24">
          <Label>Questions from Canadian buyers</Label>
          <h2 id="ca-faq-title" className="mt-4 max-w-3xl text-display-l">
            Straight answers.
          </h2>
          <div className="mt-10 grid max-w-3xl gap-8">
            {faq.map(({ q, a }) => (
              <div key={q} className="border-t border-line pt-6">
                <h3 className="font-display text-xl text-forest">{q}</h3>
                <p className="mt-3">{a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <EnquiryCta
        title="Sourcing for Canada?"
        text="Tell us your products, quantities and destination city. We'll reply on WhatsApp with options from the range."
      />
    </>
  )
}
