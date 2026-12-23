import { Fragment } from 'react'
import { Link } from 'react-router'
import { site } from '../data/site'
import { pages } from '../data/pages'
import { nameIdeals, belief, rootedInIndia } from '../data/brand'
import RegulationList from '../components/sections/RegulationList'
import { applications } from '../data/applications'
import { catalogues, cataloguePath, categoryPath, catalogueStats } from '../data/catalogues/index.js'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { Container, Label, Chip } from '../components/ui/primitives'
import ProductDrawing from '../components/catalogue/ProductDrawing'
import { CategoryCard } from '../components/catalogue/Cards'
import CertificationList from '../components/sections/CertificationList'
import EnquiryCta from '../components/sections/EnquiryCta'
import { enquiryHref } from '../lib/format'
import LayerDiagram from '../components/sections/LayerDiagram'
import WaterCaustics from '../components/effects/WaterCaustics'
import Picture from '../components/ui/Picture'
import { image, categoryImage } from '../lib/images'
import NameIdeals from '../components/sections/NameIdeals'

// Home scroll story (WEBSITE-BLUEPRINT §6.1). Copy: CONTENT-STRATEGY §4 drafts, pending Sagar's approval line by
// line (see COPY-REGISTER.md). Supplied texts come from data/brand.js; counts and finishes are computed.
const catalogue = catalogues[0]
const stats = catalogueStats(catalogue)
const cover = image(catalogue.images?.cover)
const coverSmall = image(`${catalogue.images?.cover}-wide`) // 4:3 crop of the cover for phones (layout is 4:3 there)
const polymer = image('zc-polymer-pour') // Zerocircle website (Sagar, 23 Dec); see CREDITS.md
const everyCategoryInBothFinishes = catalogue.categories.every((cat) => {
  const f = new Set(cat.products.flatMap((p) => p.finishes))
  return f.has('white') && f.has('kraft')
})

// From the catalogue's material description (catalogue.material).
const properties = ['Oil & grease resistance', 'Moisture resistance', 'Heat resistance', 'PFAS-free']

function SectionHead({ id, label, title, children, tone }) {
  return (
    <div data-reveal className="max-w-3xl">
      {label ? <Label tone={tone}>{label}</Label> : null}
      <h2 id={id} className="mt-4 text-display-l">
        {title}
      </h2>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* 1. Hero: our water-light shader behind the content; the CSS gradient is the no-WebGL/no-JS fallback. */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate -mt-18 overflow-hidden pt-18 bg-[linear-gradient(160deg,var(--hero-a)_0%,var(--hero-b)_55%,var(--hero-c)_100%)]"
      >
        <WaterCaustics className="absolute inset-0 -z-10 h-full w-full" />
        <Container className="grid gap-10 pt-14 pb-16 md:grid-cols-12 md:items-center md:pt-20 md:pb-24">
          <div className="md:col-span-7">
            <Label tone="forest" className="mb-6">Optenza Global · Export house · India</Label>
            <h1 id="hero-title" tabIndex={-1} data-route-focus className="text-display-xl">
              {/* Words rise in sequence on load (CSS, transform only); the text itself is unchanged. */}
              {site.promise.split(' ').map((w, i) => (
                <Fragment key={i}>
                  {i ? ' ' : null}
                  <span className="hero-word" style={{ '--i': i }}>
                    {w}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="mt-8 max-w-2xl text-lead text-graphite/80">
              We connect international businesses with high-performance materials and packaging made by nature, not by
              plastic.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to={cataloguePath(catalogue)} arrow>
                Explore Catalogue {catalogue.number}
              </Button>
              <Button to={pages.contact.path} variant="secondary">
                Send an enquiry
              </Button>
            </div>
          </div>
          {cover ? (
            <figure className="md:col-span-5">
              <Picture
                image={cover}
                small={coverSmall}
                smallSizes="calc(100vw - 2.5rem)"
                priority
                sizes="(min-width: 768px) 36rem, 92vw"
                className="hero-media block overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(30,58,47,0.45)]"
                imgClassName="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
              />
              <figcaption className="mt-3 text-xs text-graphite/70">
                {catalogue.partner.name} coated tray, from Catalogue {catalogue.number}
              </figcaption>
            </figure>
          ) : null}
        </Container>
      </section>

      {/* 2. Partner band */}
      <section aria-labelledby="partner-title" className="on-dark bg-forest text-ivory">
        <Container className="grid gap-6 py-12 md:grid-cols-12 md:items-center md:py-16">
          <h2 id="partner-title" className="font-display text-display-m text-ivory md:col-span-6">
            {site.partnerStatement}
          </h2>
          <div className="md:col-span-6">
            <p className="text-lead text-ivory/90">
              Zerocircle develops plastic-free materials from seaweed and other natural polymers. We bring their food
              packaging range to international buyers.
            </p>
            <Link
              to={pages.about.path + '#partnership'}
              className="mt-5 inline-flex items-center gap-2 text-seaglass underline-offset-4 hover:underline"
            >
              About the partnership <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </Container>
      </section>

      {/* 3. The name */}
      <Container as="section" aria-labelledby="name-title" className="py-20 md:py-28">
        <SectionHead id="name-title" label="The name" title="Two ideals, one name.">
          <p className="mt-6 text-lead text-muted">{nameIdeals.intro}</p>
        </SectionHead>
        <NameIdeals className="mt-12" />
        <p className="mt-12 max-w-3xl font-display text-display-s text-graphite">{belief}</p>
      </Container>

      {/* 4. The problem */}
      <section data-rule aria-labelledby="problem-title" className="border-t border-line bg-paper">
        <Container className="py-20 md:py-28">
          <SectionHead id="problem-title" label="The problem" title="The plastic you don't see.">
            <p className="mt-6 text-lead text-muted">
              Paper food packaging often gets its grease and moisture resistance from a thin plastic layer or from PFAS
              chemistry. Rules on PFAS in food packaging are tightening.
            </p>
          </SectionHead>
          <RegulationList className="mt-12" />
          <a href="#material-title" className="mt-8 inline-flex items-center gap-2 font-medium text-forest underline-offset-4 hover:underline">
            How a seaweed-based coating changes this <Icon name="arrowRight" size={18} />
          </a>
        </Container>
      </section>

      {/* 5. The material */}
      <Container as="section" aria-labelledby="material-title" className="grid gap-12 py-20 md:grid-cols-12 md:items-center md:py-28">
        <div className="md:col-span-6">
          <SectionHead id="material-title" label="The material" title="Nature's own engineering.">
            <p className="mt-6 text-lead text-muted">{catalogue.material}</p>
          </SectionHead>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Properties">
            {properties.map((p) => (
              <li key={p}>
                <Chip>{p}</Chip>
              </li>
            ))}
          </ul>
          {polymer ? (
            <figure data-parallax className="mt-10">
              <Picture image={polymer} sizes="(min-width: 768px) 36rem, 92vw" className="block overflow-hidden rounded-lg" imgClassName="aspect-[16/9] w-full object-cover" />
              <figcaption className="mt-3 text-xs text-muted">Photo: {catalogue.partner.name}</figcaption>
            </figure>
          ) : null}
        </div>
        <figure className="md:col-span-6">
          <LayerDiagram className="mx-auto w-full max-w-md" />
          <figcaption>
            <ol className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <li className="flex gap-3">
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-forest text-xs font-semibold text-ivory">1</span>
                <span><strong className="font-medium">Seaweed-based coating</strong>: from seaweed and other natural polymers, in place of a plastic lining.</span>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-forest text-xs font-semibold text-ivory">2</span>
                <span><strong className="font-medium">Paper or paperboard</strong>: the base the coating is applied to.</span>
              </li>
            </ol>
            <p className="mt-4 text-xs text-muted">Illustration, not to scale.</p>
          </figcaption>
        </figure>
      </Container>

      {/* 6. Catalogue 01 */}
      <section data-rule aria-labelledby="catalogue-title" className="border-t border-line bg-paper">
        <Container className="py-20 md:py-28">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionHead id="catalogue-title" label={`Catalogue ${catalogue.number} · ${catalogue.partner.name}`} title={catalogue.title}>
                <p className="mt-6 text-lead text-muted">{catalogue.definition}</p>
              </SectionHead>
            </div>
            <p className="text-muted md:col-span-5 md:text-right">
              {stats.categories} categories · {stats.products} products · White &amp; kraft
            </p>
          </div>
          {/* Phones: compact rows, so six full cards don't add ~3,000px to the page. Larger screens: the cards. */}
          <ul className="mt-10 divide-y divide-line border-y border-line sm:hidden">
            {catalogue.categories.map((cat) => (
              <li key={cat.id}>
                <Link to={categoryPath(catalogue, cat)} className="flex items-center gap-4 py-4">
                  {categoryImage(cat) ? (
                    <Picture image={categoryImage(cat)} alt="" sizes="5rem" className="block size-16 shrink-0 overflow-hidden rounded-md" imgClassName="h-full w-full object-cover" />
                  ) : (
                    <ProductDrawing shape={cat.shape} finish="kraft" className="h-12 w-16 shrink-0" />
                  )}
                  <span className="flex-1">
                    <span className="block font-display text-xl text-forest">{cat.name}</span>
                    <span className="text-sm text-muted">
                      {cat.products.length} {cat.products.length === 1 ? 'product' : 'products'}
                    </span>
                  </span>
                  <Icon name="arrowRight" size={18} className="text-forest" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-12 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {catalogue.categories.map((cat, i) => (
              <li key={cat.id} data-reveal>
                <CategoryCard catalogue={catalogue} category={cat} index={i} />
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button to={cataloguePath(catalogue)} arrow>
              Browse the catalogue
            </Button>
          </div>
        </Container>
      </section>

      {/* 7. Applications */}
      <Container as="section" aria-labelledby="applications-title" className="py-20 md:py-28">
        <SectionHead id="applications-title" label="Applications" title="Made for the pace of foodservice." />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((a) => {
            const cats = catalogue.categories.filter((cat) => cat.madeFor.includes(a.id))
            return (
              <li key={a.id} data-reveal className="bg-ivory p-6 md:p-8">
                <h3 className="text-display-s">
                  <Link to={`${pages.applications.path}#${a.id}`} className="hover:underline">
                    {a.name}
                  </Link>
                </h3>
                {cats.length ? (
                  <p className="mt-3 text-sm text-muted">
                    <span className="label mr-2 text-seaglass-deep">From the range</span>
                    {cats.map((cat, i) => (
                      <span key={cat.id}>
                        {i ? ', ' : ''}
                        <Link to={categoryPath(catalogue, cat)} className="link text-graphite">
                          {cat.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      </Container>

      {/* 8. Certifications */}
      <section data-rule aria-labelledby="certs-title" className="border-t border-line bg-paper">
        <Container className="grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <SectionHead id="certs-title" label="Certifications" title="Claims you can check.">
              <p className="mt-6 text-muted">
                Zerocircle&rsquo;s materials carry third-party certifications. Each one covers a specific material or
                product, and we show you which.
              </p>
            </SectionHead>
            <Link to={pages.certifications.path} className="mt-6 inline-flex items-center gap-2 font-medium text-forest underline-offset-4 hover:underline">
              All certifications <Icon name="arrowRight" size={18} />
            </Link>
          </div>
          <div className="md:col-span-8">
            <CertificationList ids={catalogue.certifications} />
          </div>
        </Container>
      </section>

      {/* 9. Why Optenza */}
      <Container as="section" aria-labelledby="why-title" className="py-20 md:py-28">
        <SectionHead id="why-title" label="Why Optenza" title="Why source through Optenza Global." />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            ['An authorized channel', `Optenza Global is an ${site.partnerStatement}.`],
            ['One point of contact', 'For questions on the range, finishes and customisation.'],
            everyCategoryInBothFinishes
              ? ['White and kraft', `All ${stats.categories} categories in the catalogue come in both finishes.`]
              : null,
            ['Customisable', `${catalogue.customisation}, as the catalogue puts it. Tell us what you need.`],
          ]
            .filter(Boolean)
            .map(([title, text], i) => (
              <li key={title} data-reveal className="border-t border-line-strong pt-5">
                <span className="label text-kraft-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-sans text-lg font-medium text-forest">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
        </ol>
      </Container>

      {/* 10. Rooted in India */}
      <section data-rule aria-labelledby="india-title" className="border-t border-line">
        <Container className="grid gap-8 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <Label>Global trade</Label>
            <h2 id="india-title" className="mt-4 text-display-l">
              Rooted in India. Built for global trade.
            </h2>
          </div>
          <p className="font-display text-display-s text-muted md:col-span-6 md:col-start-7 md:self-end">{rootedInIndia}</p>
        </Container>
      </section>

      {/* 11. Enquiry */}
      <EnquiryCta secondary={{ to: enquiryHref(catalogue.id, 'catalogue-request'), label: 'Request the full catalogue' }} />
    </>
  )
}
