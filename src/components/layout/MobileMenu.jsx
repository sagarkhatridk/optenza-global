import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { navPages, pages } from '../../data/pages'
import Icon from '../ui/Icon'
import Wordmark from '../ui/Wordmark'

// Full-screen menu below the lg breakpoint. Uses a modal <dialog>: the browser traps focus,
// makes the page behind it inert, and closes it on Escape.
export default function MobileMenu() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  // Close after navigating.
  useEffect(() => setOpen(false), [pathname])

  const items = [...navPages, { ...pages.contact, nav: 'Enquire' }]

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-forest"
      >
        <Icon name="menu" title="Open menu" />
      </button>

      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-forest backdrop:bg-graphite/40 open:animate-[menu-in_300ms_var(--ease-soft)]"
      >
        <div className="page-x flex h-18 items-center justify-between">
          {/* Light panel (was navy until 1 Jan 2027), so the logo is the same original navy-and-gold one as in the header. */}
          <Wordmark />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-forest"
          >
            <Icon name="close" title="Close menu" />
          </button>
        </div>
        <nav aria-label="Main" className="page-x pt-8">
          <ul className="space-y-1">
            {items.map((p, i) => (
              <li key={p.path} style={{ '--i': i }} className="animate-[menu-item_400ms_var(--ease-soft)_both] [animation-delay:calc(var(--i)*45ms)]">
                <NavLink
                  to={p.path}
                  // Close before the route changes, so the dialog's focus return (to the menu button)
                  // happens first and RouteEffects can then move focus to the new page's H1.
                  onClick={() => ref.current?.close()}
                  className={({ isActive }) =>
                    `block py-2.5 font-display text-[2rem] leading-tight ${isActive ? 'text-seaglass-deep underline decoration-1 underline-offset-8' : 'text-forest'}`
                  }
                >
                  {p.nav}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  )
}
