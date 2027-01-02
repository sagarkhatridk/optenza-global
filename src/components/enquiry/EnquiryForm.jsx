import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { site } from '../../data/site'
import { pages } from '../../data/pages'
import { countries } from '../../data/countries'
import { enquiryMode, roles, interestGroups, parseInterest, validate, submitEnquiry, sendEnquiry, whatsappHref, MESSAGE_MIN } from '../../lib/enquiry'
import Icon from '../ui/Icon'

// Enquiry form (WEBSITE-BLUEPRINT §7). Accessible by default: every field has a visible label, errors are text
// (summary with links at the top, plus a message under each field), and focus moves to the summary on a failed
// submit. Pre-fill: ?interest=<catalogue>/<category>/<product> (from enquiryHref) selects the product.
// Without JavaScript: in 'mailto' mode the form posts to the visitor's email app; in 'whatsapp' and 'closed' mode the
// submit button stays disabled, so no data can leave the page as a query string (the Contact page also links WhatsApp).
const GROUPS = interestGroups()

function Field({ id, label, optional, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-medium text-forest">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-1.5 text-sm font-medium text-error">
          <span className="sr-only">Error:</span>
          {error}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
    </div>
  )
}

const describedBy = (id, { hint, error }) => [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined

export default function EnquiryForm() {
  const { search } = useLocation()
  const [hydrated, setHydrated] = useState(false)
  const [interest, setInterest] = useState('')
  const [requestCatalogue, setRequestCatalogue] = useState(false)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [sending, setSending] = useState(false)
  const summaryRef = useRef(null)
  const resultRef = useRef(null)

  useEffect(() => setHydrated(true), [])
  // Pre-fill after hydration (the pre-rendered HTML has no query string, so doing it in render would mismatch).
  useEffect(() => {
    const p = parseInterest(search)
    if (p.interest) setInterest(p.interest)
    if (p.requestCatalogue) setRequestCatalogue(true)
  }, [search])

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (sending) return
    const form = ev.currentTarget
    const fd = new FormData(form)
    const data = { ...Object.fromEntries(fd), consent: fd.get('consent') === 'yes', requestCatalogue }
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      setResult(null)
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (enquiryMode === 'email') {
      setSending(true)
      setResult(null)
      const r = await sendEnquiry(data)
      setSending(false)
      const status = r.status === 'ignored' ? 'email' : r.status
      setResult(status)
      // Sent: clear the form. Failed: keep what they typed so they can try again.
      if (status === 'email') {
        form.reset()
        setInterest('')
        setRequestCatalogue(false)
      }
      requestAnimationFrame(() => resultRef.current?.focus())
      return
    }
    const r = submitEnquiry(data)
    setResult(r.status === 'ignored' ? enquiryMode : r.status)
    requestAnimationFrame(() => resultRef.current?.focus())
  }

  // Remove a field's error as soon as it is edited; the full check runs again on submit.
  const clear = (name) => () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest)
  const errorList = Object.entries(errors)

  const mailto = enquiryMode === 'mailto'
  const whatsapp = enquiryMode === 'whatsapp'
  return (
    <div>
      {enquiryMode === 'closed' && !result ? (
        <p className="mb-8 rounded-lg border border-kraft/60 bg-paper p-4 text-sm">
          <strong className="font-medium">Enquiries through this form open soon.</strong> Until then, nothing you enter here
          is sent.
        </p>
      ) : null}

      {errorList.length ? (
        <div ref={summaryRef} tabIndex={-1} role="group" aria-labelledby="error-summary-title" className="mb-8 rounded-lg border-2 border-error bg-paper p-5 outline-none focus-visible:ring-2 focus-visible:ring-forest">
          <h2 id="error-summary-title" className="font-sans text-base font-semibold text-error">
            Please check {errorList.length === 1 ? 'one field' : `${errorList.length} fields`}
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorList.map(([name, msg]) => (
              <li key={name}>
                <a href={`#enq-${name}`} className="text-error underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {result ? (
        <div ref={resultRef} tabIndex={-1} role="status" className={`mb-8 rounded-lg bg-paper p-5 outline-none focus-visible:ring-2 focus-visible:ring-forest ${result === 'email-failed' ? 'border-2 border-error' : 'border border-seaglass-deep'}`}>
          {result === 'email' ? (
            <>
              <p className="font-medium text-forest">Thank you. Your enquiry has been sent.</p>
              <p className="mt-1 text-sm text-muted">
                Our sales team will reply to the email address you gave.
                {site.contact.whatsapp ? (
                  <>
                    {' '}Prefer to chat?{' '}
                    <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                      Message us on WhatsApp at {site.contact.whatsapp}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </>
          ) : result === 'email-failed' ? (
            <>
              <p className="font-medium text-error">Sorry, your enquiry couldn&rsquo;t be sent.</p>
              <p className="mt-1 text-sm text-muted">
                Your details are still in the form, so please try again in a moment. Or reach us directly
                {site.contact.email ? (
                  <>
                    {' '}at{' '}
                    <a className="link" href={`mailto:${site.contact.email}`}>
                      {site.contact.email}
                    </a>
                  </>
                ) : null}
                {site.contact.whatsapp ? (
                  <>
                    {' '}or on{' '}
                    <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                      WhatsApp {site.contact.whatsapp}
                    </a>
                  </>
                ) : null}
                .
              </p>
            </>
          ) : result === 'whatsapp' ? (
            <>
              <p className="font-medium text-forest">WhatsApp should now open with your enquiry written out.</p>
              <p className="mt-1 text-sm text-muted">
                Press send there to reach us. If nothing opened,{' '}
                <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  message us on WhatsApp at {site.contact.whatsapp}
                </a>
                .
              </p>
            </>
          ) : result === 'mailto' ? (
            <>
              <p className="font-medium text-forest">Your email app should now open with your enquiry.</p>
              <p className="mt-1 text-sm text-muted">
                Press send there to reach us. If nothing opened, write to{' '}
                <a className="link" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p className="font-medium text-forest">Your enquiry is complete, but this form isn&rsquo;t sending yet.</p>
              <p className="mt-1 text-sm text-muted">Nothing was sent. Enquiries through this form open soon.</p>
            </>
          )}
        </div>
      ) : null}

      <form
        onSubmit={onSubmit}
        noValidate={hydrated}
        {...(mailto ? { action: `mailto:${site.contact.email}`, method: 'post', encType: 'text/plain' } : {})}
        aria-describedby="enq-required-note"
        className="grid gap-7"
      >
        <p id="enq-required-note" className="text-sm text-muted">
          All fields are required unless marked optional.
        </p>

        <div className="grid gap-7 sm:grid-cols-2">
          <Field id="enq-name" label="Name" error={errors.name}>
            <input id="enq-name" name="name" type="text" autoComplete="name" required className="field-control" aria-invalid={!!errors.name || undefined} aria-describedby={describedBy('enq-name', { error: errors.name })} onChange={clear('name')} />
          </Field>
          <Field id="enq-company" label="Company" error={errors.company}>
            <input id="enq-company" name="company" type="text" autoComplete="organization" required className="field-control" aria-invalid={!!errors.company || undefined} aria-describedby={describedBy('enq-company', { error: errors.company })} onChange={clear('company')} />
          </Field>
          <Field id="enq-email" label="Business email" error={errors.email}>
            <input id="enq-email" name="email" type="email" autoComplete="email" spellCheck={false} required className="field-control" aria-invalid={!!errors.email || undefined} aria-describedby={describedBy('enq-email', { error: errors.email })} onChange={clear('email')} />
          </Field>
          <Field id="enq-country" label="Country" hint="Where the packaging will be used." error={errors.country}>
            <select id="enq-country" name="country" autoComplete="country" required defaultValue="" className="field-control" aria-invalid={!!errors.country || undefined} aria-describedby={describedBy('enq-country', { hint: true, error: errors.country })} onChange={clear('country')}>
              <option value="" disabled>
                Choose a country
              </option>
              {countries.map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </Field>
          <Field id="enq-role" label="I am a…" optional>
            <select id="enq-role" name="role" defaultValue="" className="field-control">
              <option value="">Choose one</option>
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </Field>
          <Field id="enq-interest" label="Catalogue or product" optional>
            <select id="enq-interest" name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className="field-control">
              <option value="">Not sure yet</option>
              {GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>

        <Field id="enq-quantity" label="Estimated quantity" optional hint="For example: 50,000 units a month.">
          <input id="enq-quantity" name="quantity" type="text" className="field-control" aria-describedby="enq-quantity-hint" />
        </Field>

        <Field id="enq-message" label="Message" hint={`What you pack, how it travels, and anything else we should know. At least ${MESSAGE_MIN} characters.`} error={errors.message}>
          <textarea id="enq-message" name="message" rows={6} required minLength={MESSAGE_MIN} className="field-control" aria-invalid={!!errors.message || undefined} aria-describedby={describedBy('enq-message', { hint: true, error: errors.message })} onChange={clear('message')} />
        </Field>

        <div className="grid gap-5">
          <label className="flex items-start gap-3">
            <input type="checkbox" name="requestCatalogue" value="yes" checked={requestCatalogue} onChange={(e) => setRequestCatalogue(e.target.checked)} className="field-check" />
            <span>Send me the full catalogue</span>
          </label>
          <div>
            {errors.consent ? (
              <p id="enq-consent-error" className="mb-2 text-sm font-medium text-error">
                <span className="sr-only">Error:</span>
                {errors.consent}
              </p>
            ) : null}
            <label className="flex items-start gap-3">
              <input id="enq-consent" type="checkbox" name="consent" value="yes" required className="field-check" aria-invalid={!!errors.consent || undefined} aria-describedby={errors.consent ? 'enq-consent-error' : undefined} onChange={clear('consent')} />
              <span>
                I agree that {site.name} may contact me about this enquiry. See the{' '}
                <Link to={pages.privacy.path} className="link">
                  privacy notice
                </Link>
                .
              </span>
            </label>
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive technology; bots that fill it are ignored. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="enq-website">Website</label>
          <input id="enq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <button
            type="submit"
            disabled={(!mailto && !hydrated) || sending}
            aria-busy={sending || undefined}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 font-medium text-ivory transition-colors hover:bg-forest-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? 'Sending…' : whatsapp ? 'Send on WhatsApp' : 'Send enquiry'}
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </form>
    </div>
  )
}
