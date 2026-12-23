// One entry per route: path, page component (a file in src/pages, loaded as its own chunk), title, description,
// and whether it is in the main navigation.
// Used by the router (App.jsx), the pre-renderer (scripts/prerender.mjs), RouteEffects and the sitemap.
// Catalogue and category routes are generated from src/data/catalogues (catalogueRoutes()).
// Titles and descriptions: drafts from CONTENT-STRATEGY §12, pending copy approval.
import { catalogueRoutes } from './catalogues/index.js'

export const pages = {
  home: {
    path: '/',
    component: 'Home',
    title: 'Optenza Global · Plastic-free, PFAS-free food packaging',
    description:
      'Optenza Global: Where Optimum Sustainability Meets Natural Potency. Authorized Channel Partner of Zerocircle for seaweed-powered food packaging.',
  },
  catalogues: {
    path: '/catalogues',
    component: 'CataloguesIndex',
    nav: 'Catalogues',
    title: 'Catalogues · Optenza Global',
    description:
      'Browse the material and packaging catalogues Optenza Global supplies, starting with Zerocircle seaweed-powered food packaging.',
  },
  sustainability: {
    path: '/sustainability',
    component: 'Sustainability',
    nav: 'Sustainability',
    title: 'Seaweed coating and PFAS-free packaging · Optenza Global',
    description:
      'Why plastic linings and PFAS are being replaced, how a seaweed-based coating works, and what happens at end of life.',
  },
  applications: {
    path: '/applications',
    component: 'Applications',
    nav: 'Applications',
    title: 'Packaging by application · Optenza Global',
    description:
      'Coated packaging for cafés, bakeries, quick-service, delivery, snacks and converters, matched to the right product.',
  },
  certifications: {
    path: '/certifications',
    component: 'Certifications',
    nav: 'Certifications',
    title: 'Certifications · Optenza Global',
    description:
      'Third-party certifications for Zerocircle materials: home compostability, plastic-free, food contact, recyclability and FSC, with what each one covers.',
  },
  about: {
    path: '/about',
    component: 'About',
    nav: 'About',
    title: 'About Optenza Global · Export house rooted in India',
    description:
      'The meaning behind Optenza, our philosophy, and our role as an export house connecting businesses with materials made by nature.',
  },
  contact: {
    path: '/contact',
    component: 'Contact',
    title: 'Enquire · Optenza Global',
    description: 'Send an enquiry about seaweed-powered food packaging from the Zerocircle range.',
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

export const navPages = ['catalogues', 'sustainability', 'applications', 'certifications', 'about'].map((k) => pages[k])

const generated = catalogueRoutes().map((r) => ({ ...r, component: r.kind === 'catalogue' ? 'Catalogue' : 'Category' }))
/** Every route, static pages first (with their key), then the generated catalogue routes. */
export const allPages = [...Object.entries(pages).map(([key, p]) => ({ key, ...p })), ...generated]

// Paths the pre-renderer writes (the 404 page is written separately as dist/404.html).
export const prerenderPaths = allPages.map((p) => p.path).filter((p) => p !== '*')

export function pageForPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return allPages.find((p) => p.path === clean) ?? allPages.find((p) => p.path === '*')
}
