// Certification and material claims, worded with the exact scope the source gives (CATALOGUE-ANALYSIS §5).
// All are held by the manufacturer (Zerocircle), not Optenza. Text only: no logos (decided 23 Dec 2026).
// `quote` is the catalogue's own sentence (p.4, word for word); `notStated` lists what the catalogue does not say,
// so buyers see the real scope. `verified` turns true only when the certificate itself has been seen (D9); until
// then the page says the details are being confirmed.

export const certifications = [
  {
    id: 'tuv-home',
    claim: 'Home compostability',
    issuer: 'TÜV Austria',
    issuerNote: 'The catalogue shows the OK compost HOME mark, licence S2968.',
    appliesTo: 'Coated products, including the seaweed-based coating',
    quote:
      'After use, the material can return to natural degrading cycles through a home compost setup, without needing industrial processing or leaving long-term residues behind.',
    caveat: 'Composting conditions vary. Check local guidance.',
    notStated: ['which products are covered', 'who holds licence S2968', 'the expiry date'],
    page: 4,
    verified: false,
  },
  {
    id: 'wur-plastic-free',
    claim: 'Plastic-free',
    issuer: 'Wageningen University & Research (WUR)',
    appliesTo: 'The coated material',
    quote:
      'Developed without conventional plastics or synthetic polymer additives, the material supports packaging choices that move fully beyond plastic-lined formats.',
    notStated: ['whether this is a certificate, a test report or an assessment', 'the date and scope'],
    page: 4,
    verified: false,
  },
  {
    id: 'intertek-food',
    claim: 'Food contact safety',
    issuer: 'Intertek',
    appliesTo: 'The coated material',
    quote:
      'Suitable for direct contact with food, the material performs safely across everyday serving conditions in takeaway, delivery, and food service environments.',
    notStated: ['which standard it was tested against', 'which products', 'which conditions (for example hot or fatty food)'],
    page: 4,
    verified: false,
  },
  {
    id: 'intertek-recycle',
    claim: 'Recyclability assessment',
    issuer: 'Intertek',
    appliesTo: 'The coated material',
    quote:
      'Designed to work within existing paper recycling systems, the material supports disposal through familiar recovery streams already in place.',
    caveat: 'Acceptance depends on local collection.',
    notStated: ['which protocol was used'],
    page: 4,
    verified: false,
  },
  {
    id: 'fsc',
    claim: 'FSC certification',
    issuer: 'FSC (Forest Stewardship Council)',
    issuerNote: 'The catalogue names no certificate holder, certification body or licence code.',
    appliesTo: 'The fibre used in the paperboard',
    quote:
      'Sourced from responsibly managed forests, the fibre used in the paperboard remains traceable across the supply chain from origin to finished packaging.',
    notStated: ['the licence code', 'which products carry an FSC claim'],
    page: 4,
    verified: false,
  },
]

// Claims the manufacturer makes in its own name, with no certifier named in the catalogue.
export const ownClaims = [
  {
    id: 'pfas-free',
    claim: 'PFAS-free',
    quote: 'Keep your business future ready for ever-changing regulations with our 100% PFAS-free range.',
    page: 3,
    note: 'The manufacturer’s own statement. The catalogue names no test report.',
  },
]

export const certificationById = Object.fromEntries(certifications.map((c) => [c.id, c]))
