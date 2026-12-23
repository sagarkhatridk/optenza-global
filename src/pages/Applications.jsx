import { Link } from 'react-router'
import { applications } from '../data/applications'
import { catalogues, categoryPath } from '../data/catalogues/index.js'
import { Container, Label, PageIntro } from '../components/ui/primitives'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Picture from '../components/ui/Picture'
import EnquiryCta from '../components/sections/EnquiryCta'
import { enquiryHref } from '../lib/format'
import { image, categoryImage } from '../lib/images'

// Applications (WEBSITE-BLUEPRINT §6.9): one page, six anchored sections (/applications#cafes-bakeries …).
// Copy is the catalogue's own wording, quoted with its page (data/applications.js, verified against the PDF).
// Linked categories are computed from each category's `madeFor`, so every link is backed by the data.
const catalogue = catalogues[0]

export default function Applications() {
  return (
    <>
      <PageIntro
        label="Applications"
        title="Made for the pace of foodservice."
        lead={`Where each part of Catalogue ${catalogue.number} fits, in the words of the Zerocircle catalogue.`}
      >
        <nav aria-label="Applications on this page" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {applications.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className="inline-flex rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-forest hover:text-forest">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      {applications.map((a, i) => {
        const cats = catalogue.categories.filter((cat) => cat.madeFor.includes(a.id))
        const photo = image(a.image) ?? (cats[0] ? categoryImage(cats[0]) : null)
        const flip = i % 2 === 1
        return (
          <section key={a.id} id={a.id} data-rule aria-labelledby={`${a.id}-title`} className="border-t border-line">
            <Container className="grid gap-10 py-16 md:grid-cols-12 md:items-center md:py-24">
              {photo ? (
                <figure data-reveal="image" className={`md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
                  <Picture
                    image={photo}
                    sizes="(min-width: 768px) 32rem, 92vw"
                    className="block overflow-hidden rounded-lg"
                    imgClassName="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="mt-3 text-xs text-muted">Photo: {catalogue.partner.name}</figcaption>
                </figure>
              ) : null}
              <div data-reveal className={`md:col-span-6 ${flip ? 'md:order-1' : 'md:col-start-7'}`}>
                <Label tone="kraft">{String(i + 1).padStart(2, '0')}</Label>
                <h2 id={`${a.id}-title`} className="mt-3 text-display-l">
                  {a.name}
                </h2>
                <div className="mt-6 space-y-4">
                  {a.quotes.map((q) => (
                    <figure key={q.text}>
                      <blockquote className="text-lead text-muted">
                        <p>&ldquo;{q.text}&rdquo;</p>
                      </blockquote>
                      <figcaption className="mt-1 text-xs text-muted">
                        {catalogue.partner.name} catalogue, page {q.page}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                {cats.length ? (
                  <div className="mt-8">
                    <h3 className="label text-seaglass-deep">From the range</h3>
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {cats.map((cat) => (
                        <li key={cat.id}>
                          <Link to={categoryPath(catalogue, cat)} className="group flex items-center justify-between gap-4 py-3">
                            <span className="font-display text-xl text-forest">{cat.name}</span>
                            <span className="flex items-center gap-2 text-sm text-muted">
                              {cat.products.length} {cat.products.length === 1 ? 'product' : 'products'}
                              <Icon name="arrowRight" size={16} className="text-forest transition-transform duration-200 group-hover:translate-x-1" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-8">
                  <Button to={enquiryHref(catalogue.id, 'application', a.id)} variant="secondary" arrow>
                    Enquire for {a.name.toLowerCase()}
                  </Button>
                </div>
              </div>
            </Container>
          </section>
        )
      })}

      <EnquiryCta title="Not sure what fits?" text="Tell us what you serve and how it travels. We'll suggest options from the range." />
    </>
  )
}
