// One entry per route: path, page component (a file in src/pages, loaded as its own chunk), title, description,
// and whether it is in the main navigation.
// Used by the router (App.jsx), the pre-renderer (scripts/prerender.mjs), RouteEffects and the sitemap.
// Catalogue and category routes are generated from src/data/catalogues (catalogueRoutes()).
// Titles and descriptions: drafts from CONTENT-STRATEGY §12, pending copy approval.
import { catalogues, catalogueRoutes, cataloguePath, categoryPath } from './catalogues/index.js'

export const pages = {
  home: {
    path: '/',
    component: 'Home',
    title: 'Optenza Global · Seaweed-coated food packaging for Canada',
    description:
      'Where Optimum Sustainability Meets Natural Potency. Seaweed-coated, plastic-free food packaging for foodservice brands and distributors in Canada and worldwide.',
  },
  sustainability: {
    path: '/sustainability',
    component: 'Sustainability',
    nav: 'Sustainability',
    title: 'PFAS-free seaweed barrier coating, Canada · Optenza Global',
    description:
      'Why plastic linings and PFAS are being replaced in food packaging in Canada and worldwide, how an algae-based barrier coating works, and what happens after use.',
  },
  applications: {
    path: '/applications',
    component: 'Applications',
    nav: 'Applications',
    title: 'Sustainable QSR and takeaway packaging, Canada · Optenza Global',
    description:
      'Eco-friendly coated packaging for quick-service restaurants, cafés, bakeries, delivery and converters in Canada, matched to the right product.',
  },
  certifications: {
    path: '/certifications',
    component: 'Certifications',
    nav: 'Certifications',
    title: 'Compostable and food-contact certifications · Optenza Global',
    description:
      'Certifications for the coated materials, for buyers in Canada: home compostability, plastic-free, food contact, recyclability and FSC, and what each covers.',
  },
  about: {
    path: '/about',
    component: 'About',
    nav: 'About',
    title: 'About Optenza Global · Export house rooted in India',
    description:
      'The meaning behind Optenza, our philosophy, and our role as a B2B export house connecting businesses in Canada and beyond with materials made by nature.',
  },
  contact: {
    path: '/contact',
    component: 'Contact',
    title: 'Enquire from Canada: seaweed-coated packaging · Optenza Global',
    description:
      'Send Optenza Global a wholesale enquiry about seaweed-coated food packaging for Canada: the products you need, your quantities and your destination.',
  },
  privacy: {
    path: '/privacy',
    component: 'Privacy',
    title: 'Privacy · Optenza Global',
    description: 'How Optenza Global handles the information you send through this website.',
  },
  notFound: {
    path: '*',
    component: 'NotFound',
    title: 'Page not found · Optenza Global',
    description: 'This page could not be found.',
  },
}

// "Products" opens the product range directly (the Catalogues overview page was removed on 2 Jan 2027, at Sagar's
// request). With one range it is that range's page; a Products overview can return when a second range arrives.
export const productsNav = { path: cataloguePath(catalogues[0]), nav: 'Products' }
export const navPages = [productsNav, ...['sustainability', 'applications', 'certifications', 'about'].map((k) => pages[k])]

// Old or bare addresses that forward to a page. The pre-renderer writes a small redirect page for each (GitHub Pages
// has no server redirects), and the app redirects them too.
export const redirects = {
  '/products': productsNav.path,
  '/catalogues': productsNav.path,
  ...Object.fromEntries(
    catalogues.flatMap((c) => [
      [`/catalogues/${c.id}`, cataloguePath(c)],
      ...c.categories.map((cat) => [`/catalogues/${c.id}/${cat.id}`, categoryPath(c, cat)]),
    ]),
  ),
}

const generated = catalogueRoutes().map((r) => ({ ...r, component: r.kind === 'catalogue' ? 'Catalogue' : 'Category' }))
/** Every route, static pages first (with their key), then the generated catalogue routes. */
export const allPages = [...Object.entries(pages).map(([key, p]) => ({ key, ...p })), ...generated]

// Paths the pre-renderer writes (the 404 page is written separately as dist/404.html).
export const prerenderPaths = allPages.map((p) => p.path).filter((p) => p !== '*')

export function pageForPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return allPages.find((p) => p.path === clean) ?? allPages.find((p) => p.path === '*')
}
