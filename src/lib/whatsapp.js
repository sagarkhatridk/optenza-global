// wa.me link for the business WhatsApp number (site.contact.whatsapp), optionally with a ready message.
// Kept apart from lib/enquiry.js so the footer can use it without pulling the catalogue data into every page.
import { site } from '../data/site'

export const whatsappHref = (text) => {
  const digits = (site.contact.whatsapp ?? '').replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
