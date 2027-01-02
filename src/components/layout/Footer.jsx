import { Link } from 'react-router'
import { whatsappHref } from '../../lib/whatsapp'
import { pages, productsNav } from '../../data/pages'
import { site } from '../../data/site'
import Wordmark from '../ui/Wordmark'
import { Rule } from '../ui/primitives'
import WaterSurface from '../effects/WaterSurface'

const explore = [productsNav, ...['sustainability', 'applications', 'certifications'].map((k) => pages[k])]
const company = [pages.about, { ...pages.contact, nav: 'Enquire' }, { ...pages.privacy, nav: 'Privacy' }]

function FooterLinks({ title, items }) {
  return (
    <div>
      <h2 className="label font-sans text-seaglass-deep">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="text-graphite/85 transition-colors hover:text-forest hover:underline">
              {p.nav}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  const { contact, legal } = site
  return (
    <footer className="relative bg-sand text-graphite">
      {/* Water surface rising from the footer into the section above it; its front wave is the footer's sand, a shoreline. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-28 md:h-40">
        <WaterSurface />
      </div>
      <div className="page-x mx-auto max-w-page pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-6 max-w-sm font-display text-display-s text-forest">{site.promise}</p>
            <p className="label mt-8 text-seaglass-deep">
              {site.partner && site.partnerStatement.endsWith(site.partner.name) ? (
                <>
                  {site.partnerStatement.slice(0, -site.partner.name.length)}
                  <a
                    href={site.partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-forest"
                  >
                    {site.partner.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </>
              ) : (
                site.partnerStatement
              )}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <FooterLinks title="Explore" items={explore} />
            <FooterLinks title="Company" items={company} />
          </div>
          <div className="min-w-0 md:col-span-3">
            <h2 className="label font-sans text-seaglass-deep">Contact</h2>
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="mt-4 block text-graphite/85 hover:text-forest hover:underline">
                {/* Break after the @ when the column is narrow (768 px), not mid-word. */}
                {contact.email.split('@')[0]}@<wbr />
                {contact.email.split('@')[1]}
              </a>
            ) : (
              <p className="mt-4 text-graphite/85">
                Questions about the range?{' '}
                <Link to={pages.contact.path} className="underline underline-offset-4 hover:text-forest">
                  Send an enquiry
                </Link>
                .
              </p>
            )}
            {contact.phone ? <p className="mt-2 text-graphite/85">{contact.phone}</p> : null}
            {contact.whatsapp ? (
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="mt-2 block text-graphite/85 hover:text-forest hover:underline">
                WhatsApp {contact.whatsapp}
                <span className="sr-only"> (opens WhatsApp)</span>
              </a>
            ) : null}
            {contact.address ? <p className="mt-2 text-graphite/85">{contact.address}</p> : null}
          </div>
        </div>

        <Rule className="mt-14" />
        <div className="mt-6 flex flex-col gap-2 text-sm text-muted md:flex-row md:justify-between">
          <p>
            © {__BUILD_YEAR__} {legal.entityName ?? site.name}
            {legal.iec ? ` · IEC ${legal.iec}` : ''}
          </p>
        </div>
      </div>
    </footer>
  )
}
