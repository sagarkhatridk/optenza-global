// Enquiry adapter (WEBSITE-BLUEPRINT §7). The form only calls these functions, so the delivery method can change
// (decision D5) without touching the UI.
//   'closed' : no business email confirmed yet. The form validates, sends nothing and says so.
//   'mailto' : site.contact.email is set. The visitor's email app opens with the enquiry filled in.
//   'whatsapp': site.contact.whatsapp is set (takes priority). WhatsApp opens with the enquiry as a ready message.
//   'email'  : site.forms.web3formsKey is set (takes priority, 2 Jan 2027). The form emails the enquiry via Web3Forms
//              (lib/notify.js) and shows whether it was accepted.
import { sendEnquiryEmail } from './notify'
import { site } from '../data/site'
import { whatsappHref } from './whatsapp'
import { catalogues } from '../data/catalogues/index.js'
import { applications } from '../data/applications'
import { countries } from '../data/countries'

export const enquiryMode = site.forms?.web3formsKey ? 'email' : site.contact.whatsapp ? 'whatsapp' : site.contact.email ? 'mailto' : 'closed'
export { whatsappHref }

export const roles = ['Importer', 'Distributor', 'Foodservice brand', 'Hospitality group', 'Packaging converter', 'Other']

const productLabel = (p) => (p.option ? `${p.name}, ${p.option}` : p.name)

/** Option groups for "Catalogue or product of interest". Values match the paths built by enquiryHref(). */
export function interestGroups() {
  const groups = []
  for (const c of catalogues) {
    groups.push({
      label: c.title,
      options: [{ value: c.id, label: 'The whole range' }, ...c.categories.map((cat) => ({ value: `${c.id}/${cat.id}`, label: cat.name }))],
    })
    for (const cat of c.categories)
      groups.push({ label: cat.name, options: cat.products.map((p) => ({ value: `${c.id}/${cat.id}/${p.id}`, label: productLabel(p) })) })
    groups.push({ label: 'By application', options: applications.map((a) => ({ value: `${c.id}/application/${a.id}`, label: a.name })) })
  }
  groups.push({ label: 'Other', options: [{ value: 'certifications', label: 'Certification details' }] })
  return groups
}

const allOptions = () => interestGroups().flatMap((g) => g.options)
export const interestLabel = (value) => allOptions().find((o) => o.value === value)?.label ?? ''

/** Reads ?interest= from a link elsewhere on the site. Unknown values are ignored. */
export function parseInterest(search) {
  const raw = new URLSearchParams(search).get('interest') ?? ''
  const requestCatalogue = raw.endsWith('/catalogue-request')
  const value = requestCatalogue ? raw.slice(0, -'/catalogue-request'.length) : raw
  return { interest: allOptions().some((o) => o.value === value) ? value : '', requestCatalogue }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const MESSAGE_MIN = 20

/** Returns { field: message } for every problem, in form order. Messages say how to fix the problem. */
export function validate(d) {
  const e = {}
  if (!d.name?.trim()) e.name = 'Enter your name.'
  if (!d.company?.trim()) e.company = 'Enter your company name.'
  if (!d.email?.trim()) e.email = 'Enter your business email address.'
  else if (!EMAIL.test(d.email.trim())) e.email = 'Enter an email address in the format name@company.com.'
  if (!countries.some(([code]) => code === d.country)) e.country = 'Choose your country.'
  if (!d.message?.trim()) e.message = 'Enter your message.'
  else if (d.message.trim().length < MESSAGE_MIN) e.message = `Write at least ${MESSAGE_MIN} characters, so we can help.`
  if (!d.consent) e.consent = 'Tick the box to agree that we may contact you about this enquiry.'
  return e
}

/** The enquiry as plain text (the email body or WhatsApp message). */
export function formatEnquiry(d) {
  const country = countries.find(([code]) => code === d.country)?.[1] ?? ''
  return [
    `Name: ${d.name.trim()}`,
    `Company: ${d.company.trim()}`,
    `Email: ${d.email.trim()}`,
    `Country: ${country}`,
    d.role ? `I am a: ${d.role}` : null,
    d.interest ? `Interest: ${interestLabel(d.interest)}` : null,
    d.quantity?.trim() ? `Estimated quantity: ${d.quantity.trim()}` : null,
    d.requestCatalogue ? 'Please send the full catalogue.' : null,
    '',
    d.message.trim(),
  ]
    .filter((l) => l !== null)
    .join('\n')
}

/** 'email' mode: sends the enquiry by email and resolves { status: 'email' | 'email-failed' | 'ignored' }. */
export async function sendEnquiry(d) {
  if (d.website) return { status: 'ignored' } // honeypot
  const ok = await sendEnquiryEmail({
    subject: `Website enquiry from ${d.company.trim()}${d.interest ? `: ${interestLabel(d.interest)}` : ''}`,
    body: formatEnquiry(d),
    name: d.name.trim(),
    email: d.email.trim(),
    source: 'Enquire page form',
  })
  return { status: ok ? 'email' : 'email-failed' }
}

/**
 * Sends (or, in 'closed' mode, deliberately does not send) a validated enquiry.
 * Returns { status: 'closed' | 'mailto' | 'whatsapp' | 'ignored' }.
 */
export function submitEnquiry(d) {
  if (d.website) return { status: 'ignored' } // honeypot filled: a bot. Pretend nothing happened.
  if (enquiryMode === 'whatsapp') {
    const href = whatsappHref(`Hello Optenza Global, I'd like to make an enquiry.\n\n${formatEnquiry(d)}`)
    // Called from the submit handler (a user action), so browsers allow the new tab. Not opened with the 'noopener'
    // feature: with it window.open always returns null, so the fallback would also navigate this page away.
    // The opener link is cut by hand instead. Only if the tab really is blocked does this page go to WhatsApp.
    const w = window.open(href, '_blank')
    if (w) w.opener = null
    else window.location.href = href
    return { status: 'whatsapp' }
  }
  if (enquiryMode !== 'mailto') return { status: 'closed' }
  const subject = `Enquiry from ${d.company.trim()}${d.interest ? `: ${interestLabel(d.interest)}` : ''}`
  const href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatEnquiry(d))}`
  window.location.href = href
  return { status: 'mailto' }
}
