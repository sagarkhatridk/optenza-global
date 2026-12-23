import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './styles/index.css'

const el = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Production pages ship pre-rendered HTML (scripts/prerender.mjs), so they hydrate. In dev, #root holds only
// the <!--app--> placeholder comment, so check for an element rather than any child node.
if (el.firstElementChild) hydrateRoot(el, app)
else createRoot(el).render(app)
