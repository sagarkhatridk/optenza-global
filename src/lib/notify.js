// Enquiries by email, sent through Web3Forms (no backend of our own). The Enquire form sends by email (and waits for
// the answer); the quick panel sends a copy while it opens WhatsApp. Set up by Sagar on 2 Jan 2027: the
// access key belongs to a Web3Forms form registered to the recipient's mailbox, so the recipient's address never
// appears in this code. The key is public by design: it can only send to that mailbox.
// Fire-and-forget: it runs alongside the WhatsApp hand-off and never blocks or breaks it. keepalive lets the request
// finish even if the visitor switches to the WhatsApp tab straight away.
import { site } from '../data/site'

const ENDPOINT = 'https://api.web3forms.com/submit'

/**
 * @param {object} p
 * @param {string} p.subject  email subject
 * @param {string} p.body     the enquiry as plain text
 * @param {string} [p.name]   sender's name
 * @param {string} [p.email]  sender's email (becomes Reply-To)
 * @param {string} [p.source] which form sent it
 */
function payload({ subject, body, name, email, source }) {
  return {
    access_key: site.forms?.web3formsKey,
    subject,
    from_name: 'Optenza Global website',
    ...(email ? { replyto: email, email } : {}),
    name: name || '',
    form: source || 'Enquiry form',
    page: typeof location !== 'undefined' ? location.href : '',
    message: body,
  }
}

const post = (p, extra = {}) =>
  fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload(p)),
    ...extra,
  })

/** Fire-and-forget copy (quick panel, alongside WhatsApp). */
export function notifyEnquiry(p) {
  if (!site.forms?.web3formsKey || typeof fetch === 'undefined') return
  try {
    post(p, { keepalive: true }).catch(() => {})
  } catch {
    /* never let the email copy break the enquiry */
  }
}

/** The Enquire form's own send. Resolves true only when Web3Forms confirms it accepted the email. */
export async function sendEnquiryEmail(p) {
  try {
    const res = await post(p)
    const json = await res.json().catch(() => ({}))
    return res.ok && json.success !== false
  } catch {
    return false
  }
}
