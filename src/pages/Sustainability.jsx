import { Link } from 'react-router'
import { pages } from '../data/pages'
import { catalogues } from '../data/catalogues/index.js'
import { certificationById, ownClaims } from '../data/certifications'
import { Container, Label, PageIntro, Chip } from '../components/ui/primitives'
import Icon from '../components/ui/Icon'
import Picture from '../components/ui/Picture'
import RegulationList from '../components/sections/RegulationList'
import LayerDiagram from '../components/sections/LayerDiagram'
import EnquiryCta from '../components/sections/EnquiryCta'
import { image } from '../lib/images'

// Sustainability (WEBSITE-BLUEPRINT §6.7, CONTENT-STRATEGY §9). The manufacturer's statements are quoted word for
// word (checked by verify-quotes against the page kept in the data) and attributed to "the manufacturer's catalogue"
// without its name or page: the name appears only in the footer (Sagar, 29 Dec 2026). Our own lines: COPY-REGISTER.md.
// Deliberately absent: CO2 figures, "ocean-safe", "biodegrades in X weeks", marine degradation claims.
const catalogue = catalogues[0]
const seaweed = image('zc-seaweed-polymer')
const coating = image(catalogue.images?.material)
const properties = ['Oil & grease resistance', 'Moisture resistance', 'Heat resistance', 'PFAS-free']
const pfas = ownClaims.find((c) => c.id === 'pfas-free')
const endOfLife = ['tuv-home', 'intertek-recycle'].map((id) => certificationById[id])

// Catalogue sentences, word for word (pages 2 and 3).
const quotes = {
  problem: {
    text: 'Most food packaging still relies on invisible plastic layers and synthetic coatings that are difficult to recycle and increasingly restricted by regulation.',
    page: 2,
  },
  // Catalogue p.2 names the manufacturer, so this one is our paraphrase, shown without quotation marks.
  polymers: {
    text: 'Our manufacturing partner develops next-generation materials from seaweed and other natural polymers to replace these fossil-based inputs with high-performance, plastic-free alternatives.',
    page: 2,
    paraphrase: true,
  },
  pfas: {
    text: 'High-performance barriers in packaging has long relied on PFAS, a class of persistent chemicals known to migrate into food and remain in the environment.',
    page: 3,
  },
}

function Quote({ q, className = '' }) {
  if (q.paraphrase) {
    return <p className={`border-l-2 border-seaglass pl-5 font-display text-display-s text-graphite ${className}`}>{q.text}</p>
  }
  return (
    <blockquote className={`border-l-2 border-seaglass pl-5 font-display text-display-s text-graphite ${className}`}>
      <p>&ldquo;{q.text}&rdquo;</p>
    </blockquote>
  )
}

function Section({ anchor, id, label, title, children, tone = '' }) {
  return (
    <section id={anchor} data-rule={tone ? undefined : ''} aria-labelledby={id} className={tone ? `${tone} wave-top` : 'border-t border-line'}>
      <Container className="py-16 md:py-24">
        <Label>{label}</Label>
        <h2 id={id} className="mt-4 max-w-3xl text-display-l">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  )
}

export default function Sustainability() {
  return (
    <>
      <PageIntro
        label="Sustainability"
        title="Nature's own engineering."
        lead="Why plastic linings and PFAS are being replaced in food packaging, how a seaweed-based coating does the same job, and what happens after use."
      >
        <nav aria-label="On this page" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {[
              ['problem', 'The problem'],
              ['polymers', 'Natural polymers'],
              ['coating', 'The coating'],
              ['pfas', 'PFAS-free'],
              ['end-of-life', 'After use'],
            ].map(([id, name]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-forest hover:text-forest">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <section id="problem" aria-labelledby="problem-title" className="band-tide wave-top">
        <Container className="py-16 md:py-24">
          <Label>The problem</Label>
          <h2 id="problem-title" className="mt-4 max-w-3xl text-display-l">
            The plastic you don&rsquo;t see.
          </h2>
          <Quote q={quotes.problem} className="mt-8 max-w-3xl" />
          <p className="mt-10 max-w-prose text-lead text-muted">Rules on PFAS in food packaging are tightening in major markets:</p>
          <RegulationList className="mt-6" />
        </Container>
      </section>

      <Section anchor="polymers" id="polymers-title" label="Natural polymers" title="Materials made by living things.">
          <div className="mt-8 grid gap-10 md:grid-cols-12 md:items-center">
            <div className="space-y-8 md:col-span-7">
              <p className="max-w-prose text-lead text-muted">
                Polymers are long chains of repeating molecules. Plastics are polymers made from fossil fuels. Natural
                polymers are made by plants, algae and other living things: cellulose in wood fibre and starch in plants
                are familiar examples, and seaweed is another rich source.
              </p>
              <Quote q={quotes.polymers} />
            </div>
            {seaweed ? (
              <figure data-parallax className="md:col-span-5">
                <Picture image={seaweed} sizes="(min-width: 768px) 30rem, 92vw" className="block overflow-hidden rounded-lg" imgClassName="aspect-[4/3] w-full object-cover" />
              </figure>
            ) : null}
          </div>
      </Section>

      <Section anchor="coating" id="coating-title" label="The coating" title="A seaweed-based layer, in place of plastic." tone="band-sand">
          <div className="mt-8 grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-lead text-muted">{catalogue.material}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Properties">
                {properties.map((p) => (
                  <li key={p}>
                    <Chip>{p}</Chip>
                  </li>
                ))}
              </ul>
              {coating ? (
                <figure data-reveal="image" className="mt-10">
                  <Picture image={coating} sizes="(min-width: 768px) 36rem, 92vw" className="block overflow-hidden rounded-lg" imgClassName="aspect-[16/9] w-full object-cover" />
                </figure>
              ) : null}
            </div>
            <figure className="md:col-span-6">
              <LayerDiagram className="mx-auto w-full max-w-md" />
              <figcaption className="mt-6 text-sm text-muted">
                1. Seaweed-based coating, from seaweed and other natural polymers. 2. Paper or paperboard, the base it is
                applied to. Illustration, not to scale.
              </figcaption>
            </figure>
          </div>
      </Section>

      <Section anchor="pfas" id="pfas-title" label="PFAS-free" title="PFAS-free, as the manufacturer states it.">
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <Quote q={quotes.pfas} />
            <div>
              <Quote q={{ text: pfas.quote, page: pfas.page }} />
              <p className="mt-4 pl-5 text-sm text-muted">{pfas.note}</p>
            </div>
          </div>
      </Section>

      <Section anchor="end-of-life" id="end-of-life-title" label="After use" title="Two ways back, each with its scope." tone="band-tide">
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {endOfLife.map((c) => (
              <li key={c.id} data-reveal className="flex flex-col rounded-lg border border-line bg-ivory p-6 md:p-8">
                <h3 className="text-display-s">{c.claim}</h3>
                <p className="mt-2 text-sm text-muted">
                  Certified by {c.issuer}, for: {c.appliesTo.charAt(0).toLowerCase() + c.appliesTo.slice(1)}
                </p>
                <p className="mt-5 flex-1">&ldquo;{c.quote}&rdquo;</p>
                <p className="mt-5 border-t border-line pt-4 text-sm font-medium text-forest">{c.caveat}</p>
              </li>
            ))}
          </ul>
          <Link to={pages.certifications.path} className="mt-10 inline-flex items-center gap-2 font-medium text-forest underline-offset-4 hover:underline">
            What each certification covers <Icon name="arrowRight" size={18} />
          </Link>
      </Section>

      <EnquiryCta title="Ask about the material." text="Questions about coatings, finishes or end of life for your market? Tell us what you pack." />
    </>
  )
}
