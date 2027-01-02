import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Scroll reveal for the whole site (2 Jan 2027, replacing the CSS scroll-timeline reveal, which Firefox lacks and
// which covered only a few elements). Every block inside a page container fades and rises in as it enters the
// viewport; items of a card grid come in one after another.
// Safe by construction:
// - Only JavaScript adds the hiding class, so without JS (and in the pre-rendered HTML) everything is visible.
// - Anything already on screen when the page opens is left alone, so the first view and its LCP are never delayed.
// - Skipped entirely under prefers-reduced-motion or without IntersectionObserver.
// - A block that receives keyboard focus is revealed at once, so focus never lands on invisible content.
// - Movement is transform + opacity only (no layout shift); the transition is time-based, so it always completes.
const ROOT = 'main'
const CONTAINER = '.max-w-page' // the Container primitive

function candidates(main) {
  const out = new Set()
  for (const box of main.querySelectorAll(CONTAINER)) {
    for (const el of box.children) {
      if (el.closest('[data-no-reveal]')) continue
      // A card grid or list: reveal its items one by one instead of the whole list.
      if ((el.tagName === 'UL' || el.tagName === 'OL') && el.children.length > 1 && /\bgrid\b/.test(el.className)) {
        for (const li of el.children) out.add(li)
      } else if (!el.querySelector(CONTAINER)) {
        out.add(el)
      }
    }
  }
  for (const el of main.querySelectorAll('[data-reveal]')) out.add(el)
  // Never animate an element inside another one that animates.
  return [...out].filter((el) => ![...out].some((o) => o !== el && o.contains(el)))
}

export default function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const main = document.querySelector(ROOT)
    if (!main) return

    const show = (el) => {
      el.classList.add('rv-in')
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        entering
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
          .forEach((el, i) => {
            el.style.transitionDelay = `${Math.min(i, 4) * 90}ms`
            show(el)
            io.unobserve(el)
          })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const setup = () => {
      const fold = window.innerHeight * 0.92
      const hidden = []
      for (const el of candidates(main)) {
        if (el.dataset.rv) continue
        el.dataset.rv = '1'
        const r = el.getBoundingClientRect()
        if (r.height === 0 || r.top < fold) continue // on screen (or above) at load: leave visible
        // Hide at once, not with a fade-out (which would leave half-transparent text around for 0.7 s).
        el.style.transition = 'none'
        el.classList.add('rv')
        hidden.push(el)
      }
      if (!hidden.length) return
      void main.offsetHeight // commit the hidden state before transitions come back
      for (const el of hidden) {
        el.style.transition = ''
        io.observe(el)
      }
    }

    // The page chunk may render a moment after the route changes, and panels can add content later: watch for it.
    let raf = requestAnimationFrame(setup)
    let timer
    const mo = new MutationObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(setup, 120)
    })
    mo.observe(main, { childList: true, subtree: true })

    const onFocus = (e) => {
      const hidden = e.target.closest?.('.rv:not(.rv-in)')
      if (hidden) show(hidden)
    }
    document.addEventListener('focusin', onFocus)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      mo.disconnect()
      io.disconnect()
      document.removeEventListener('focusin', onFocus)
    }
  }, [pathname])

  return null
}
