import { Link } from 'react-router'
import { accentStyle, catalogueBase, getCatalogue } from '../data/catalogues/index.js'
import { CategoryCard } from '../components/catalogue/Cards'
import Breadcrumbs from '../components/catalogue/Breadcrumbs'
import CertificationList from '../components/sections/CertificationList'
import EnquiryCta from '../components/sections/EnquiryCta'
import { Container, Label } from '../components/ui/primitives'
import { enquiryHref } from '../lib/format'
import { image } from '../lib/images'
import Picture from '../components/ui/Picture'

export default function Catalogue({ id }) {
  const c = getCatalogue(id)
  const materialPhoto = image(c.images?.material)

  return (
    <div style={accentStyle(c)}>
      <Container className="pt-10 pb-14 md:pt-14 md:pb-20">
        <Breadcrumbs items={[{ label: 'Catalogues', to: catalogueBase }, { label: c.title }]} />
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <div className="md:col-span-8">
            <Label>
              Catalogue {c.number}
            </Label>
            <h1 tabIndex={-1} data-route-focus className="mt-5 text-display-l">
              {c.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-muted">{c.definition}</p>
          </div>
          <aside aria-label="About this catalogue" className="md:col-span-4 md:pt-2">
            <div className="rounded-lg border border-line bg-paper p-6">
              <p className="label text-seaglass-deep">Who makes it</p>
              <p className="mt-3 text-sm text-muted">
                The materials and products in this catalogue are made by our manufacturing partner. Optenza Global
                brings the range to international buyers.
              </p>
            </div>
          </aside>
        </div>

        {c.highlights?.length ? (
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
            {c.highlights.map(([term, value]) => (
              <div key={term} className="bg-ivory p-5">
                <dt className="label text-muted">{term}</dt>
                <dd className="mt-2 font-display text-display-s text-forest">{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Container>

      <section aria-labelledby="categories-title" className="band-sand wave-top">
        <Container className="py-16 md:py-24">
          <h2 id="categories-title" className="text-display-m">
            The range
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.categories.map((cat, i) => (
              <li key={cat.id} data-reveal>
                <CategoryCard catalogue={c} category={cat} index={i} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="material-title">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:items-center md:py-24">
          <div className="md:col-span-6">
            <Label>The material</Label>
            <h2 id="material-title" className="mt-4 text-display-m">
              A coating from seaweed, not plastic
            </h2>
            <p className="mt-6 text-lead text-muted">{c.material}</p>
            <Link to="/sustainability" className="link mt-5 inline-block">
              How the seaweed-based coating works
            </Link>
          </div>
          {materialPhoto ? (
            <figure data-reveal="image" className="md:col-span-6">
              <Picture
                image={materialPhoto}
                sizes="(min-width: 768px) 40rem, 92vw"
                className="block overflow-hidden rounded-lg"
                imgClassName="aspect-[3/2] w-full object-cover"
              />
            </figure>
          ) : null}
        </Container>
      </section>

      <section aria-labelledby="certs-title" className="band-tide wave-top">
        <Container className="py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <Label>Certifications</Label>
              <h2 id="certs-title" className="mt-4 text-display-m">
                What is certified, and for what
              </h2>
            </div>
            <p className="text-muted md:col-span-8">
              These certifications are held by the manufacturer. Each one covers
              a specific material or component, shown under “Applies to”. Ask us if you need certificate details.
            </p>
          </div>
          <div className="mt-10">
            <CertificationList ids={c.certifications} />
          </div>
        </Container>
      </section>

      <EnquiryCta
        label={`Catalogue ${c.number}`}
        title="Ask about the range"
        text="Tell us which products you’re interested in, your quantities and destination, and whether you need white, kraft or custom branding."
        to={enquiryHref(c.id)}
        secondary={{ label: 'Request the full catalogue', to: enquiryHref(c.id, 'catalogue-request') }}
      />
    </div>
  )
}
