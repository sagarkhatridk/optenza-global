import { Link } from 'react-router'
import { accentStyle, cataloguePath, categoryPath, getCatalogue } from '../data/catalogues/index.js'
import { applicationById } from '../data/applications'
import Breadcrumbs from '../components/catalogue/Breadcrumbs'
import ProductDrawing from '../components/catalogue/ProductDrawing'
import ProductTable from '../components/catalogue/ProductTable'
import CategoryGallery from '../components/catalogue/CategoryGallery'
import TechSpecs from '../components/catalogue/TechSpecs'
import Picture from '../components/ui/Picture'
import EnquiryCta from '../components/sections/EnquiryCta'
import Icon from '../components/ui/Icon'
import { Chip, Container, Label, Swatch } from '../components/ui/primitives'
import { enquiryHref } from '../lib/format'
import { categoryGallery, categoryImage, specImage } from '../lib/images'

export default function Category({ catalogueId, categoryId }) {
  const c = getCatalogue(catalogueId)
  const index = c.categories.findIndex((x) => x.id === categoryId)
  const cat = c.categories[index]
  const prev = c.categories[index - 1]
  const next = c.categories[index + 1]
  const finishes = [...new Set(cat.products.flatMap((p) => p.finishes))]
  const hasPending = cat.products.some((p) => p.dimensions == null && !p.format)

  const photo = categoryImage(cat)

  return (
    <div style={accentStyle(c)}>
      <Container className="pt-10 pb-12 md:pt-14 md:pb-16">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: cataloguePath(c) },
            { label: cat.name },
          ]}
        />
        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <Label>
              Catalogue {c.number}
            </Label>
            <h1 tabIndex={-1} data-route-focus className="mt-5 text-display-l">
              {cat.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-muted">{cat.lead}</p>
            <p className="mt-3 max-w-2xl text-muted">Wholesale, for foodservice brands, importers and distributors in Canada and worldwide.</p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div className="basis-full">
                <dt className="label text-muted">Made for</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {cat.madeFor.map((id) => (
                    <Chip key={id}>{applicationById[id].name}</Chip>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="label text-muted">Finishes</dt>
                <dd className="mt-2 flex gap-4">
                  {finishes.map((f) => (
                    <Swatch key={f} finish={f} />
                  ))}
                </dd>
              </div>
              <div>
                <dt className="label text-muted">Branding</dt>
                <dd className="mt-2 text-sm">{c.customisation}</dd>
              </div>
            </dl>
          </div>
          {photo ? (
            <figure className="md:col-span-5">
              <Picture
                image={photo}
                priority
                sizes="(min-width: 768px) 34rem, 92vw"
                className="block overflow-hidden rounded-lg"
                imgClassName="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
              />
            </figure>
          ) : (
            <div className="hidden justify-center md:col-span-5 md:flex" aria-hidden="true">
              <div className="grid w-full max-w-md grid-cols-2 items-end gap-6">
                <ProductDrawing shape={cat.shape} finish="white" className="h-40 w-full" />
                <ProductDrawing shape={cat.shape} finish="kraft" className="h-40 w-full" />
              </div>
            </div>
          )}
        </div>
      </Container>

      <CategoryGallery photos={categoryGallery(cat)} name={cat.name} />
      <TechSpecs specs={cat.specs} photo={specImage(cat)} />

      <section aria-labelledby="products-title" className="band-sand wave-top">
        <Container className="py-14 md:py-20">
          <h2 id="products-title" className="text-display-m">
            Products
          </h2>
          {hasPending ? (
            <p className="mt-3 max-w-prose text-sm text-muted">
              Some sizes are being confirmed with the manufacturer and are shown as “On request”. Ask us for current details.
            </p>
          ) : null}
          <div className="mt-8">
            <ProductTable category={cat} catalogue={c} />
          </div>
          <p className="mt-6 text-sm text-muted">
            Material certifications are listed on the{' '}
            <Link to={cataloguePath(c)} className="link">
              Catalogue {c.number} overview
            </Link>
            .
          </p>
        </Container>
      </section>

      <nav aria-label="Other categories" className="border-t border-line">
        <Container className="grid grid-cols-2 gap-4 py-8">
          <div>
            {prev ? (
              <Link to={categoryPath(c, prev)} className="group inline-flex flex-col">
                <span className="label text-muted">Previous</span>
                <span className="mt-1 inline-flex items-center gap-2 font-display text-display-s text-forest">
                  <Icon name="arrowRight" size={18} className="rotate-180 transition-transform group-hover:-translate-x-1" />
                  {prev.name}
                </span>
              </Link>
            ) : null}
          </div>
          <div className="text-right">
            {next ? (
              <Link to={categoryPath(c, next)} className="group inline-flex flex-col items-end">
                <span className="label text-muted">Next</span>
                <span className="mt-1 inline-flex items-center gap-2 font-display text-display-s text-forest">
                  {next.name}
                  <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ) : null}
          </div>
        </Container>
      </nav>

      <EnquiryCta
        label={cat.name}
        title={`Enquire about ${cat.name.toLowerCase()}`}
        text="Tell us which sizes and finishes you need, your quantities and destination. We'll confirm details and options."
        to={enquiryHref(c.id, cat.id)}
      />
    </div>
  )
}
