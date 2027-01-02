import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { allPages, redirects } from './data/pages'
import Layout from './components/layout/Layout'

// Every page is its own chunk, so a visitor downloads only the code for the page they open. The pre-renderer
// adds a modulepreload link for the page's chunk, and the Suspense boundary in Layout keeps the pre-rendered
// HTML on screen while the chunk loads during hydration.
// The Styleguide is excluded here: it is dev-only and must never reach dist.
//
// The server must NOT render lazy pages: a page that suspends during pre-rendering is emitted as a hidden
// segment plus an inline script that moves it into place, so the HTML would be empty without JavaScript.
// entry-server.jsx therefore passes eagerly imported pages through the `components` prop; the browser uses
// these lazy ones, and hydration keeps the server HTML while a chunk loads.
const modules = import.meta.glob(['./pages/*.jsx', '!./pages/Styleguide.jsx'])
export const pageName = (file) => file.slice('./pages/'.length, -'.jsx'.length)
const lazyPages = Object.fromEntries(Object.entries(modules).map(([file, load]) => [pageName(file), lazy(load)]))

/** Source file of a page component, as it appears in Vite's build manifest. */
export const pageSource = (component) => `src/pages/${component}.jsx`

const Styleguide = import.meta.env.DEV ? lazy(() => import('./pages/Styleguide')) : null

// Props each page component takes from its route record.
function element(p, components) {
  const C = components[p.component]
  if (!C) throw new Error(`No page component src/pages/${p.component}.jsx for ${p.path}`)
  if (p.component === 'Catalogue') return <C id={p.catalogueId} />
  if (p.component === 'Category') return <C catalogueId={p.catalogueId} categoryId={p.categoryId} />
  return <C />
}

// Catalogue and category routes are explicit paths generated from data (not URL params), so an unknown
// category falls through to the 404 page.
export default function App({ components = lazyPages }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        {allPages.map((p) =>
          p.path === '/' ? (
            <Route key="/" index element={element(p, components)} />
          ) : (
            <Route key={p.path} path={p.path} element={element(p, components)} />
          ),
        )}
        {Object.entries(redirects).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        {Styleguide ? <Route path="/_styleguide" element={<Styleguide />} /> : null}
      </Route>
    </Routes>
  )
}
