// Regulation cards for the home page "problem" section. Each line was checked against its primary source on
// 23 Dec 2026 (quotes below). These are orientation summaries, not legal advice; the page says so.
// Before going live (Phase 6/8), re-check each source and have the wording reviewed.

export const regulations = [
  {
    id: 'eu-ppwr',
    region: 'European Union',
    text: 'Since 12 August 2026, the Packaging and Packaging Waste Regulation restricts PFAS in food-contact packaging placed on the EU market.',
    // "From 12 August, the Packaging and Packaging Waste Regulation (PPWR) applies across the EU. … food-contact
    // packaging containing PFAS above strict limits can no longer be placed on the EU market."
    sources: [
      {
        name: 'European Commission',
        url: 'https://environment.ec.europa.eu/news/new-eu-rules-packaging-enter-application-2026-08-11_en',
      },
    ],
  },
  {
    id: 'us-fda',
    region: 'United States',
    text: 'After a voluntary market phase-out, the FDA reports that PFAS-containing substances are no longer sold for use as grease-proof coatings on paper food packaging.',
    // "As a result, PFAS containing substances are no longer sold for use as grease-proof coatings on paper food
    // packaging." The phase-out was voluntary: do not call it a ban.
    sources: [
      {
        name: 'US Food and Drug Administration',
        url: 'https://www.fda.gov/food/process-contaminants-food/authorized-uses-pfas-food-contact-applications',
      },
    ],
  },
  {
    id: 'us-states',
    region: 'US states',
    text: 'California has prohibited plant-fibre food packaging containing regulated PFAS since 2023, and Colorado has prohibited food packaging with intentionally added PFAS since 2024.',
    // CA AB 1200: "prohibit, beginning January 1, 2023, any person from distributing, selling, or offering for sale
    // in the state any food packaging that contains regulated … PFAS" (food packaging = plant-fibre based).
    // CO HB22-1345: "On and after January 1, 2024, a person shall not sell or distribute in the state any products
    // in the following product categories if the products contain intentionally added PFAS chemicals: … Food packaging".
    sources: [
      { name: 'California AB 1200', url: 'https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220AB1200' },
      { name: 'Colorado HB22-1345', url: 'https://leg.colorado.gov/bills/hb22-1345' },
    ],
  },
]
