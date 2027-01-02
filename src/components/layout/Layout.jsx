import { Suspense, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import RouteEffects from './RouteEffects'
import LeadPopup from './LeadPopup'
import ScrollReveal from '../effects/ScrollReveal'

export default function Layout() {
  const { pathname } = useLocation()
  // After the first client navigation, each new page fades in (CSS .page-enter, skipped under reduced motion).
  // The first, pre-rendered page never animates, so its largest paint is not delayed.
  const initial = useRef(pathname)
  const navigated = useRef(false)
  if (pathname !== initial.current) navigated.current = true
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-forest px-5 py-3 text-ivory transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <RouteEffects />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Pages are lazy chunks (App.jsx). Server and client both render this boundary, so hydration keeps the
            pre-rendered page while its chunk loads; on client navigation the router's transition keeps the
            previous page on screen instead of showing the empty fallback. */}
        <Suspense fallback={null}>
          <div key={pathname} className={navigated.current ? 'page-enter' : undefined}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <ScrollReveal />
      <LeadPopup />
    </>
  )
}
