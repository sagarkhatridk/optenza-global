import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { pageForPath } from '../../data/pages'
import { site } from '../../data/site'

// Client-side companion to the pre-renderer: the static HTML already has the right <head> for the first
// page. On later navigations this updates title, description and canonical, scrolls to the top (or to
// the hash) and moves focus to the page's H1 so screen-reader users hear the new page.
function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export default function RouteEffects() {
  const { pathname, hash } = useLocation()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const page = pageForPath(pathname)
    document.title = page.title
    setMeta('meta[name="description"]', 'content', page.description)
    setMeta('meta[property="og:title"]', 'content', page.title)
    setMeta('meta[property="og:description"]', 'content', page.description)
    setMeta('link[rel="canonical"]', 'href', site.url + (page.path === '*' ? pathname : page.path))

    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (target) {
      target.scrollIntoView()
      // Move focus with the scroll, so keyboard and screen-reader users land where sighted users do.
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    } else {
      window.scrollTo(0, 0)
      document.querySelector('[data-route-focus]')?.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return null
}
