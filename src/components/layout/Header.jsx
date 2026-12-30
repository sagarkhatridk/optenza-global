import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navPages, pages } from '../../data/pages'
import Wordmark from '../ui/Wordmark'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'

const linkCls = ({ isActive }) =>
  `relative py-2 text-[0.95rem] transition-colors duration-200 ease-soft hover:text-forest ${
    isActive ? 'text-forest after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-forest' : 'text-graphite'
  }`

// Scroll behaviour (CSS in styles/index.css, .site-header): solid with a hairline after 80 px; hides when scrolling
// down past 200 px and comes back on any scroll up, or as soon as focus moves into it. On the home page it starts
// transparent over the hero's water (data-overlay). One passive, rAF-throttled scroll listener.
function useScrollState() {
  const [state, setState] = useState({ scrolled: false, hidden: false })
  useEffect(() => {
    let lastY = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const delta = y - lastY
      if (Math.abs(delta) < 6 && y > 0) return
      lastY = y
      setState((s) => {
        const scrolled = y > 80
        const hidden = y < 200 ? false : delta > 0
        return s.scrolled === scrolled && s.hidden === hidden ? s : { scrolled, hidden }
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return state
}

export default function Header() {
  const { pathname } = useLocation()
  const { scrolled, hidden } = useScrollState()
  return (
    <header
      data-overlay={pathname === '/' || undefined}
      data-scrolled={scrolled || undefined}
      data-hidden={hidden || undefined}
      className="site-header sticky top-0 z-40 border-b border-line bg-paper/95 supports-[backdrop-filter]:bg-paper/85 supports-[backdrop-filter]:backdrop-blur-md">
      <div className="page-x mx-auto flex h-18 max-w-page items-center justify-between gap-6">
        <Link to="/" className="shrink-0 rounded-sm">
          <Wordmark />
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navPages.map((p) => (
              <li key={p.path}>
                <NavLink to={p.path} className={linkCls}>
                  {p.nav}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Shown on phones too (main call to action); hidden only below 360px, where logo + button + menu overflow.
              The menu also lists Enquire. `!` because the Button's own inline-flex would win otherwise. */}
          <Button to={pages.contact.path} className="max-[359px]:hidden!">
            Enquire
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
