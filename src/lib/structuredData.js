// JSON-LD for each pre-rendered page (WEBSITE-BLUEPRINT §13). Used only at build time by scripts/prerender.mjs.
// Rules: facts from site.js and the catalogue data only. No address, contact or sameAs until they are
// confirmed (D6, D10), no Product offers or reviews (none exist), no FAQPage.
import { site } from '../data/site.js'
import { getCatalogue, getCategory, catalogueBase, cataloguePath, categoryPath } from '../data/catalogues/index.js'

// Trailing slash: GitHub Pages serves /about/ and 301-redirects /about, so absolute URLs use the final form.
const abs = (p) => site.url + (p === '/' ? '/' : p.replace(/\/?$/, '/'))
const orgId = `${site.url}/#organization`

function organization() {
  const org = {
    '@type': 'Organization',
    '@id': orgId,
    name: site.name,
    url: abs('/'),
    description: site.shortDescription,
    slogan: site.promise,
    logo: site.url + site.logo,
  }
  if (site.contact.email) org.email = site.contact.email
  if (site.contact.whatsapp)
    org.contactPoint = { '@type': 'ContactPoint', contactType: 'sales', telephone: site.contact.whatsapp.replace(/\s/g, '') }
  return org
}

const website = () => ({
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: abs('/'),
  inLanguage: 'en-GB',
  publisher: { '@id': orgId },
})

const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
})

const itemList = (name, items) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map(([itemName, url], i) => ({ '@type': 'ListItem', position: i + 1, name: itemName, url })),
})

/** The JSON-LD graph for a route record from pages.js (or null for the 404 page). */
export function structuredData(page) {
  if (page.path === '*') return null
  const graph = [organization()]
  if (page.path === '/') graph.push(website())

  if (page.kind === 'catalogue') {
    const c = getCatalogue(page.catalogueId)
    graph.push(breadcrumbs([['Catalogues', catalogueBase], [c.title, cataloguePath(c)]]))
    graph.push(itemList(`${c.title}: categories`, c.categories.map((cat) => [cat.name, abs(categoryPath(c, cat))])))
  }
  if (page.kind === 'category') {
    const c = getCatalogue(page.catalogueId)
    const cat = getCategory(page.catalogueId, page.categoryId)
    graph.push(breadcrumbs([['Catalogues', catalogueBase], [c.title, cataloguePath(c)], [cat.name, categoryPath(c, cat)]]))
    graph.push(itemList(`${cat.name}: products`, cat.products.map((p) => [p.option ? `${p.name}, ${p.option}` : p.name, `${abs(categoryPath(c, cat))}#${p.id}`])))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** Serialised for a <script type="application/ld+json"> tag ("<" escaped so no text can close the tag). */
export const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
