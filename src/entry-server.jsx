// Build-time renderer used by scripts/prerender.mjs. Not shipped to the browser.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App, { pageName, pageSource } from './App'

export { pages, prerenderPaths, pageForPath, redirects } from './data/pages'
export { site } from './data/site'
export { pageSource }
export { structuredData, jsonLd } from './lib/structuredData'

export const BASE = import.meta.env.BASE_URL // '/' or '/<repo>/'

// Pages imported eagerly, so nothing suspends while pre-rendering and every page's HTML is complete without
// JavaScript (see the note in App.jsx). This glob exists only in the server bundle.
const eager = import.meta.glob(['./pages/*.jsx', '!./pages/Styleguide.jsx'], { eager: true, import: 'default' })
const components = Object.fromEntries(Object.entries(eager).map(([file, C]) => [pageName(file), C]))

/** Render the app for a site path such as '/about' (without the base). */
export function render(path) {
  const basename = BASE.replace(/\/$/, '')
  return renderToString(
    <StrictMode>
      <StaticRouter location={basename + path} basename={basename}>
        <App components={components} />
      </StaticRouter>
    </StrictMode>,
  )
}
