// Catalogue registry. To add a catalogue: create catalogues/<id>/catalogue.js, import it here, add it to the
// list, and run the build. Routes, navigation counts, the pre-render list and enquiry options all derive from it.
import { seaweedPackaging } from './seaweed-packaging/catalogue.js'

export const catalogues = [seaweedPackaging]

// Products live under /products (was /catalogues until 2 Jan 2027; old URLs redirect, see redirects in pages.js).
export const catalogueBase = '/products'
export const cataloguePath = (c) => `${catalogueBase}/${c.id}`
export const categoryPath = (c, cat) => `${cataloguePath(c)}/${cat.id}`

/** Inline style that gives a catalogue's pages and cards its accent colour (overrides the seaglass tokens there). */
export const accentStyle = (c) =>
  c?.accent ? { '--color-seaglass': c.accent.color, '--color-seaglass-deep': c.accent.deep } : undefined

/** Computed counts: never type these numbers into copy. */
export function catalogueStats(c) {
  const products = c.categories.flatMap((cat) => cat.products)
  const finishes = [...new Set(products.flatMap((p) => p.finishes))]
  return { categories: c.categories.length, products: products.length, finishes }
}

/** Every catalogue route with its page metadata, for the router, the pre-renderer and <head> updates. */
export function catalogueRoutes() {
  const routes = []
  for (const c of catalogues) {
    routes.push({ path: cataloguePath(c), kind: 'catalogue', catalogueId: c.id, title: c.seo.title, description: c.seo.description })
    for (const cat of c.categories) {
      routes.push({
        path: categoryPath(c, cat),
        kind: 'category',
        catalogueId: c.id,
        categoryId: cat.id,
        title: cat.seo.title,
        description: cat.seo.description,
      })
    }
  }
  return routes
}

export function getCatalogue(id) {
  return catalogues.find((c) => c.id === id)
}

export function getCategory(catalogueId, categoryId) {
  const c = getCatalogue(catalogueId)
  return c?.categories.find((cat) => cat.id === categoryId)
}
