import { Link } from 'react-router'
import { pages } from '../../data/pages'
import { site } from '../../data/site'
import Wordmark from '../ui/Wordmark'
import { Rule } from '../ui/primitives'
import WaterSurface from '../effects/WaterSurface'

const explore = ['catalogues', 'sustainability', 'applications', 'certifications'].map((k) => pages[k])
const company = [pages.about, { ...pages.contact, nav: 'Enquire' }, { ...pages.privacy, nav: 'Privacy' }]

function FooterLinks({ title, items }) {
  return (
    <div>
      <h2 className="label font-sans text-seaglass">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="text-ivory/90 transition-colors hover:text-ivory hover:underline">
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
    <footer className="on-dark relative bg-graphite text-ivory">
      {/* Water surface rising from the footer into the section above it. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-28 md:h-40">
        <WaterSurface />
      </div>
      <div className="page-x mx-auto max-w-page pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark tone="light" />
            <p className="mt-6 max-w-sm font-display text-display-s text-ivory">{site.promise}</p>
            <p className="label mt-8 text-seaglass">{site.partnerStatement}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <FooterLinks title="Explore" items={explore} />
            <FooterLinks title="Company" items={company} />
          </div>
          <div className="md:col-span-3">
            <h2 className="label font-sans text-seaglass">Contact</h2>
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="mt-4 block text-ivory/90 hover:text-ivory hover:underline">
                {contact.email}
              </a>
            ) : (
              <p className="mt-4 text-ivory/90">
                Questions about the range?{' '}
                <Link to={pages.contact.path} className="underline underline-offset-4 hover:text-ivory">
                  Send an enquiry
                </Link>
                .
              </p>
            )}
            {contact.phone ? <p className="mt-2 text-ivory/90">{contact.phone}</p> : null}
            {contact.address ? <p className="mt-2 text-ivory/90">{contact.address}</p> : null}
          </div>
        </div>

        <Rule tone="light" className="mt-14" />
        <div className="mt-6 flex flex-col gap-2 text-sm text-ivory/75 md:flex-row md:justify-between">
          <p>
            © {__BUILD_YEAR__} {legal.entityName ?? site.name}
            {legal.iec ? ` · IEC ${legal.iec}` : ''}
          </p>
          <p>Zerocircle and ZC Nativ product names are trademarks of their owner. Product photos: Zerocircle.</p>
        </div>
      </div>
    </footer>
  )
}
