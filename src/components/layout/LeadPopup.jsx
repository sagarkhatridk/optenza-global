import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { site } from '../../data/site'
import { whatsappHref } from '../../lib/whatsapp'
import { notifyEnquiry } from '../../lib/notify'
import Icon from '../ui/Icon'

// Lead panel (2 Jan 2027, Sagar's request): once the visitor has scrolled past two sections of any page, a small
// panel offers to send an enquiry straight to WhatsApp.
// Deliberately gentle:
// - Not modal: no backdrop, no focus theft, the page stays usable. It never shows on arrival (Google's intrusive-
//   interstitial guidance for phones) and never on /contact, which already has the full form.
// - Once per browser session: closing it or sending stores a flag in sessionStorage (not a cookie; cleared when the
//   tab closes). Escape closes it.
// - Without JavaScript nothing renders, and nothing is sent anywhere: the message is only handed to WhatsApp when the
//   visitor presses the button.
const KEY = 'optenza-lead-panel'
const SKIP = ['/contact', '/privacy']

const seen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}
const remember = () => {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* storage blocked: the panel may show again next page, nothing worse */
  }
}

export default function LeadPopup() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false) // drives the slide-in after mount
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const id = useId()
  const formRef = useRef(null)

  const path = pathname.replace(/\/+$/, '') || '/'
  const skip = SKIP.includes(path) || !site.contact.whatsapp

  // Trigger: the third section of the page reaching the viewport (the visitor has scrolled past two).
  // Short pages use their last section instead.
  useEffect(() => {
    if (skip || open || seen() || typeof IntersectionObserver === 'undefined') return
    let io
    const arm = () => {
      const sections = document.querySelectorAll('main section')
      if (sections.length < 2) return false
      const target = sections[Math.min(2, sections.length - 1)]
      io = new IntersectionObserver(
        ([e]) => {
          // Only on the way down, not when a page opens already scrolled (a reload mid-page or a #hash jump).
          if (e.isIntersecting && window.scrollY > 200 && !seen()) {
            setOpen(true)
            io.disconnect()
          }
        },
        { rootMargin: '0px 0px -35% 0px' },
      )
      io.observe(target)
      return true
    }
    // The page chunk may render after the route change.
    let tries = 0
    const t = setInterval(() => {
      if (arm() || ++tries > 20) clearInterval(t)
    }, 150)
    return () => {
      clearInterval(t)
      io?.disconnect()
    }
  }, [path, skip, open])

  useEffect(() => {
    if (!open) return
    const r = requestAnimationFrame(() => setShown(true))
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(r)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Leaving for the contact page (e.g. via the header's Enquire button) closes it.
  useEffect(() => {
    if (skip && open) setOpen(false)
  }, [skip, open])

  function close() {
    remember()
    setShown(false)
    setTimeout(() => setOpen(false), 250)
  }

  function onSubmit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) {
      // Honeypot filled: a bot. Act as if sent, send nothing.
      remember()
      setSent(true)
      return
    }
    const name = String(f.get('name') ?? '').trim()
    const message = String(f.get('message') ?? '').trim()
    const next = {}
    if (!name) next.name = 'Enter your name.'
    if (message.length < 5) next.message = 'Tell us briefly what you need.'
    setErrors(next)
    if (Object.keys(next).length) {
      formRef.current?.querySelector(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    const text = `Hello Optenza Global, I'm ${name}.\n\n${message}\n\n(Sent from ${site.url}${path === '/' ? '/' : path + '/'})`
    notifyEnquiry({ subject: `Website enquiry (quick panel) from ${name}`, body: text, name, source: 'Quick enquiry panel' })
    const href = whatsappHref(text)
    // Same pattern as the contact form: no 'noopener' feature (it makes window.open return null), opener cut by hand.
    const w = window.open(href, '_blank')
    if (w) w.opener = null
    else window.location.href = href
    remember()
    setSent(true)
  }

  if (!open || skip) return null

  const titleId = `${id}-title`
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={`lead-panel fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-line bg-paper p-4 text-forest shadow-[0_18px_50px_-12px_rgb(10_30_50/0.35)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[22rem] sm:p-6 ${shown ? 'is-shown' : ''}`}
    >
      <button
        type="button"
        onClick={close}
        className="absolute top-2.5 right-2.5 inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-forest/5 hover:text-forest"
      >
        <Icon name="close" size={18} title="Close" />
      </button>

      {sent ? (
        <div role="status" className="pr-8">
          <p id={titleId} className="font-display text-xl">Thank you</p>
          <p className="mt-2 text-sm text-muted">
            WhatsApp should have opened with your message ready. Press send there and we’ll reply on WhatsApp.
          </p>
          <button type="button" onClick={close} className="mt-4 text-sm font-medium text-seaglass-deep underline underline-offset-4">
            Close
          </button>
        </div>
      ) : (
        <>
          <p id={titleId} className="pr-10 font-display text-xl leading-snug">
            Looking for seaweed-coated packaging?
          </p>
          <p className="mt-1.5 text-sm text-muted">Send us a quick enquiry on WhatsApp.</p>
          <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
            {/* Spam trap: hidden from people and screen readers; bots tend to fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div>
              <label htmlFor={`${id}-name`} className="block text-sm font-medium">
                Name
              </label>
              <input
                id={`${id}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                className="field-control mt-1"
                aria-invalid={!!errors.name || undefined}
                aria-describedby={errors.name ? `${id}-name-error` : undefined}
              />
              {errors.name ? (
                <p id={`${id}-name-error`} className="mt-1 text-sm font-medium text-error">
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor={`${id}-message`} className="block text-sm font-medium">
                What are you looking for?
              </label>
              <textarea
                id={`${id}-message`}
                name="message"
                rows={2}
                required
                placeholder="e.g. coated trays for a café chain"
                className="field-control mt-1 resize-none"
                aria-invalid={!!errors.message || undefined}
                aria-describedby={errors.message ? `${id}-message-error` : undefined}
              />
              {errors.message ? (
                <p id={`${id}-message-error`} className="mt-1 text-sm font-medium text-error">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 font-medium text-ivory transition-colors hover:bg-forest-hover"
            >
              Continue on WhatsApp
              <Icon name="arrowUpRight" size={18} />
            </button>
          </form>
        </>
      )}
    </div>
  )
}
