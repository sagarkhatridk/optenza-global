// Business facts. Rule: only facts supplied by Sagar or confirmed public information.
// Anything unconfirmed is null, and components show neutral text instead (never "TODO").
// Open questions are listed in WEBSITE-BLUEPRINT.md §15 (decision ids in comments).

export const site = {
  name: 'Optenza Global',
  // Fixed brand elements: exact wording, do not edit (CONTENT-STRATEGY §1).
  brandLine: 'Optenza Global: Where Optimum Sustainability Meets Natural Potency.',
  promise: 'Where Optimum Sustainability Meets Natural Potency.',
  partnerStatement: 'Authorized Channel Partner of Zerocircle',
  // Linked from the partner name in the footer (Sagar, 2 Jan 2027).
  partner: { name: 'Zerocircle', url: 'https://zerocircle.in/' },

  shortDescription:
    'An export house rooted in India, connecting international businesses with materials and packaging made by nature, not by plastic.',

  // Final domain (D10), decided 2 Jan 2027. Canonicals, sitemap, share tags and schema are built from this one value.
  url: 'https://www.optenzaglobal.com', // Vercel, main address (apex forwards to www), set 2 Jan 2027
  // Logo supplied by Optenza (23 Dec 2026, D3). Master: brand/optenza-logo.png; web files: npm run logo.
  logo: '/brand/logo.png',
  // false = every page carries noindex. Switch only on Sagar's approval (Phase 9).
  indexable: false,
  // Google Search Console HTML-tag verification code (the content="…" value). null until Sagar adds the property;
  // not needed if the domain is verified by DNS instead.
  googleVerification: null,

  // Web3Forms access key: every enquiry is also emailed to Optenza (lib/notify.js). null = no email copy.
  forms: { web3formsKey: '45207efb-cdac-47fd-8614-c19b81ec4b61' }, // form registered to the sales recipient (public by design)

  contact: {
    email: 'sales@optenzaglobal.com', // alias set up by Sagar, 2 Jan 2027 (D6, partly)
    phone: null, // D6
    whatsapp: '+91 95109 27921', // supplied by Sagar 30 Dec 2026 for enquiries (D6, partly)
    address: null, // D6
  },
  legal: {
    entityName: null, // D6
    iec: null, // D6
    gstin: null, // D6
  },
}
