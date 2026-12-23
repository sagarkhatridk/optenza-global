import { site } from '../data/site'
import { pages } from '../data/pages'
import { nameIdeals, belief, rootedInIndia, philosophy } from '../data/brand'
import { catalogues, cataloguePath } from '../data/catalogues/index.js'
import Icon from '../components/ui/Icon'
import { Container, Label } from '../components/ui/primitives'
import NameIdeals from '../components/sections/NameIdeals'
import EnquiryCta from '../components/sections/EnquiryCta'
import Picture from '../components/ui/Picture'
import { image } from '../lib/images'

// About page (WEBSITE-BLUEPRINT §6.2, CONTENT-STRATEGY §5–6). Supplied texts come from data/brand.js, word for
// word. Everything else is draft copy listed in COPY-REGISTER.md. Deliberately absent (decided 23 Dec): team,
// founders, dates, offices, facilities. The partnership panel states only what the Zerocircle catalogue supports;
// the services Optenza offers (samples, MOQ, shipping…) wait for decision D11, the partner territory for D1.
const catalogue = catalogues[0]
const partner = catalogue.partner
const materialPhoto = image('zc-seaweed-polymer') // Zerocircle website (Sagar, 23 Dec); see CREDITS.md

// Who does what. Each row is backed by the catalogue (pp.2–4, 12) or by the partner statement itself.
const roles = [
  ['Develops the materials and the seaweed-based coating', 'Introduces the range to international buyers'],
  ['Offers the ZC Nativ product range in white and kraft', 'Answers enquiries about products, finishes and customisation'],
  ['Holds the certifications for its materials', 'Shows which certification covers what, on this site'],
]

const principles = [
  ['Nature first', 'Materials derived from natural sources, in place of synthetic plastics and chemical additives.'],
  ['Performance without compromise', 'An alternative has to do the job: hold grease, moisture and heat, and run on existing lines.'],
  ['Claims with evidence', 'Every claim names who certified it and what it applies to.'],
]

function Block({ id, label, title, children }) {
  return (
    <section data-rule aria-labelledby={id} className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-4">
        <Label>{label}</Label>
        <h2 id={id} className="mt-3 text-display-m">
          {title}
        </h2>
      </div>
      <div className="space-y-5 text-lead text-muted md:col-span-7 md:col-start-6">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <>
      {/* Opening: the full brand line, word for word, as the H1 */}
      <Container className="pt-14 pb-16 md:pt-24 md:pb-20">
        <Label className="mb-5">About</Label>
        <h1 tabIndex={-1} data-route-focus className="max-w-5xl text-display-l">
          {site.brandLine}
        </h1>
      </Container>

      {/* The name */}
      <Container as="section" aria-labelledby="name-title" className="pb-16 md:pb-24">
        <h2 id="name-title" className="sr-only">
          The name
        </h2>
        <p className="max-w-3xl text-lead text-muted">{nameIdeals.intro}</p>
        <NameIdeals className="mt-10" />
      </Container>

      {/* Belief */}
      <section aria-label="What we believe" className="on-dark bg-forest text-ivory">
        <Container className="py-16 md:py-24">
          <Label tone="light">What we believe</Label>
          <p className="mt-6 max-w-4xl font-display text-display-m text-ivory">{belief}</p>
        </Container>
      </section>

      <Container>
        <Block id="who-title" label="Who we are" title="An export house rooted in India.">
          <p>{rootedInIndia}</p>
        </Block>
        <Block id="what-title" label="What we do" title="Better alternatives, derived from nature.">
          {philosophy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Block>
        <Block id="how-title" label="How we work" title="With the partners who make the materials.">
          <p>
            We work with partners who develop the materials and make the products. Our role is to bring their ranges to
            international buyers and to answer your questions about them.
          </p>
        </Block>
      </Container>

      {/* Partnership panel: target of the home page's "About the partnership" link */}
      <section id="partnership" aria-labelledby="partnership-title" className="border-t border-line bg-paper">
        <Container className="py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <Label>Our first partner</Label>
              <h2 id="partnership-title" className="mt-4 max-w-3xl text-display-l">
                {site.partnerStatement}
              </h2>
              <p className="mt-6 max-w-prose text-lead text-muted">
                Zerocircle develops plastic-free materials from seaweed and other natural polymers, and coated paper
                packaging made with them. Optenza Global brings Zerocircle&rsquo;s food packaging range to international
                buyers.
              </p>
            </div>
            {materialPhoto ? (
              <figure data-parallax className="md:col-span-5">
                <Picture image={materialPhoto} sizes="(min-width: 768px) 30rem, 92vw" className="block overflow-hidden rounded-lg" imgClassName="aspect-[4/3] w-full object-cover" />
                <figcaption className="mt-3 text-xs text-muted">Photo: {partner.name}</figcaption>
              </figure>
            ) : null}
          </div>

          <table className="mt-12 w-full border-collapse text-left">
            <caption className="sr-only">Who does what in the partnership</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="label w-1/2 pr-4 pb-3 text-kraft-deep">
                  {partner.name}
                </th>
                <th scope="col" className="label w-1/2 pb-3 pl-4 text-seaglass-deep">
                  {site.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {roles.map(([theirs, ours]) => (
                <tr key={theirs} className="border-b border-line align-top">
                  <td className="py-4 pr-4 md:py-5">{theirs}</td>
                  <td className="py-4 pl-4 md:py-5">{ours}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-10">
            <a href={partner.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              Zerocircle&rsquo;s website
              <Icon name="arrowUpRight" size={16} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-8 text-sm text-muted">
            The materials, products and certifications described here are Zerocircle&rsquo;s. Zerocircle and ZC Nativ
            product names are trademarks of their owner.
          </p>
        </Container>
      </section>

      {/* Approach */}
      <Container as="section" aria-labelledby="approach-title" className="py-16 md:py-24">
        <Label>Our approach</Label>
        <h2 id="approach-title" className="mt-4 text-display-l">
          Three principles.
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {principles.map(([title, text], i) => (
            <li key={title} className="border-t border-line-strong pt-5">
              <span className="label text-kraft-deep">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-sans text-lg font-medium text-forest">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <EnquiryCta
        label="Work with us"
        title="Tell us what you pack."
        secondary={{ to: cataloguePath(catalogue), label: `Browse Catalogue ${catalogue.number}` }}
        to={pages.contact.path}
      />
    </>
  )
}
