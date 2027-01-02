// Catalogue 01: seaweed-powered packaging, made by Zerocircle. On the site the manufacturer is named only in the
// footer (Sagar, 29 Dec 2026); keep the name out of every text field below.
// Source: "Zerocircle Catalogue New.pdf" (Product Catalogue 2026). Every product records its page (`source`).
// Data conflicts are listed in CATALOGUE-ANALYSIS.md §6. A product's `dataFlags` names the conflicts that
// affect it; the flagged values are stored as null here, and the site shows "On request" for them (decision D7,
// 23 Dec 2026: keep all 27 products, hide only the flagged numbers). Never re-enter a flagged value without
// the manufacturer's confirmation.
//
// Fields: dimensions are outer L × W × H in cm as printed; unitsPerCarton as printed; skus { white, kraft }
// (null = not shown: the board codes appear to name supplier mills, C7). `shape` picks our own line drawing.

const WK = ['white', 'kraft']

// Technical specifications from the manufacturer's public product pages (read 29 Dec 2026), word for word except
// that the white and kraft paperboard pages are merged into one list (values per finish):
//   trays: zerocircle.in/products/coated-food-tray · trays+: …/snack-n-dip · burger boxes: …/coated-clamshell
//   paperboards: …/grease-resistant-paperboard-kraft and …-white · wrap: …/grease-resistant-paper-(low-gsm)
// The low-GSM paper page shows the same photo as the catalogue's Coated Wrap and the same formats (white and kraft,
// sheets and reels), so it is taken as the same product. Food boxes have no product page, so no specifications.
// Left out on purpose: "SUPD exempt" (no evidence of what it rests on, CLAIMS-AUDIT) and the feature bullets
// ("100% bio-degradable" etc.), which are not technical data. Items are [term, value] or plain text.
// Shown on the category page as "as stated by the manufacturer"; the manufacturer is not named there.
const formedSpecs = [
  {
    group: 'General',
    items: [
      ['Base material', 'White or kraft paper'],
      ['Coating', 'Bio-based polymer derived from seaweed'],
      ['Basis weight', '200–300 gsm'],
      ['Thickness', '350–400 µm'],
    ],
  },
  { group: 'Performance', items: ['Excellent barrier against oils and fats', 'Passes minimum KIT 10 on the plain surface'] },
  { group: 'Printability', items: ['Compatible with digital printing for high-resolution branding'] },
  { group: 'Recyclability', items: ['Recyclable within standard paper recycling streams', 'Meets industry compliance thresholds'] },
  { group: 'Food contact', items: ['Complies with FDA & EU 10/2011 regulations for food contact'] },
  { group: 'Compostability', items: ['Certified home compostable by TÜV Austria'] },
]
const sheetTail = [
  { group: 'Printability', items: ['Compatible with offset, flexo and digital printing for high-resolution branding'] },
  {
    group: 'Recyclability',
    items: ['Recyclable in standard paper recycling streams', 'Meets industry thresholds for repulpability and fibre recovery'],
  },
  { group: 'Food contact', items: ['Complies with FDA & EU 10/2011 regulations for food contact'] },
]
const paperboardSpecs = [
  {
    group: 'General',
    items: [
      ['Base substrate', 'White or kraft paperboard'],
      ['Coating', 'Bio-based polymer derived from seaweed'],
      ['Basis weight', 'Kraft 200–300 gsm, white 250–400 gsm (varies by substrate)'],
      ['Thickness', 'Kraft 350–400 µm (varies by substrate); white on request'],
    ],
  },
  { group: 'Performance', items: ['Excellent barrier against oils, fats and light moisture', 'Passes minimum KIT 10 on coated surface'] },
  ...sheetTail,
]
const wrapSpecs = [
  {
    group: 'General',
    items: [
      ['Base substrate', 'White & kraft paper'],
      ['Coating', 'Bio-based polymer derived from seaweed'],
      ['Basis weight', '40–200 gsm (varies by substrate)'],
    ],
  },
  { group: 'Performance', items: ['Excellent barrier against oils, fats and light moisture'] },
  ...sheetTail,
]

export const seaweedPackaging = {
  id: 'seaweed-packaging',
  number: '01',
  title: 'Seaweed-Powered Packaging',
  partner: {
    name: 'Zerocircle',
    relationship: 'Authorized Channel Partner of Zerocircle',
    url: 'https://zerocircle.in/',
  },
  // First-offering definition (CONTENT-STRATEGY §1.4), supplied text with its opening clause "As an Authorized
  // Channel Partner for Zerocircle," removed, as the partner statement now sits in the footer only (29 Dec 2026).
  definition:
    'We bring 100% plastic-free, PFAS-free, and home-compostable food packaging to international foodservice brands—proving that ocean-safe materials can match the durability of conventional packaging.',
  summary:
    'Food boxes, burger boxes, trays, wrap and paperboard coated with a seaweed-based coating instead of plastic. Every product comes in white and kraft.',
  material:
    'The manufacturer replaces plastic linings with a coating made from seaweed and other natural polymers. Applied to paper and paperboard, it resists oil, grease, moisture and heat, without PFAS, and runs on existing converting lines.',
  customisation: 'Customisable for your needs',
  // Highlights strip on the catalogue page (replaced the counts, Sagar 29 Dec 2026). Each line restates a claim the
  // site already makes with its source: coating and barrier (material, above; catalogue p.4), food contact (the
  // manufacturer's product pages, see specs), after use (TÜV home compostability and Intertek recyclability, p.4).
  highlights: [
    ['Coating', 'Seaweed-based, in place of plastic'],
    ['Barrier', 'Oil, grease and moisture'],
    ['Food contact', 'FDA & EU 10/2011'],
    ['After use', 'Home compostable and recyclable'],
  ],
  // This catalogue's accent (labels, section lines, card details on its own pages and cards). The house colours
  // (navy, gold, sand) never change per catalogue. `deep` is for small text on ivory/paper (≥ 4.5:1) and `color` for
  // labels on the navy band (≥ 4.5:1); npm run check:data measures both. Sea-glass: seaweed.
  accent: { color: '#8db3a8', deep: '#2f5e57' },
  // Photos from the catalogue PDF, used as Optenza is an authorised partner (Sagar, 23 Dec 2026; CREDITS.md).
  // Names refer to src/assets/images/manifest.json. Category photos are found by convention: cat-<category id>.
  images: { cover: 'cover-seaweed-packaging', material: 'zc-coating-brush' },
  // Material-level claims from catalogue p.4. Shown on the catalogue page with their scope; not on category
  // pages, because the catalogue does not say which products each one covers (CATALOGUE-ANALYSIS §5, D9).
  certifications: ['tuv-home', 'wur-plastic-free', 'intertek-food', 'intertek-recycle', 'fsc'],
  download: null, // D4
  productPages: false,
  seo: {
    title: 'Seaweed-coated food packaging, B2B · Optenza Global',
    description:
      'Algae-based, plastic-free and PFAS-free food packaging: burger clamshells, takeaway boxes, fibre trays, wrap and coated paperboard, wholesale for foodservice and distributors.',
  },

  // Order as Sagar set it (2 Jan 2027): Trays+ first, Food Boxes fourth.
  categories: [
    {
      id: 'coated-trays-plus',
      name: 'Coated Trays+',
      lead: 'Trays with a built-in compartment for dips and sauces, keeping flavours separate and servings tidy.',
      madeFor: ['snacks-sides-dips', 'quick-service'],
      shape: 'tray-plus',
      seo: {
        title: 'PFAS-free snack trays with dip compartment · Optenza Global',
        description:
          'Seaweed-coated, PFAS-free paper snack trays with a built-in space for dips and sauces, in white and kraft, for quick-service and takeaway.',
      },
      specs: formedSpecs,
      products: [
        { id: 'tray-plus-series-7', name: 'ZC Nativ Tray+', option: 'Series 7', dimensions: [9.2, 16, 4.8], unitsPerCarton: 2600, skus: { white: 'ZC-A7+1-W', kraft: 'ZC-A7+1-K' }, finishes: WK, shape: 'tray-plus', source: 9, dataFlags: [] },
        { id: 'tray-plus-series-9', name: 'ZC Nativ Tray+', option: 'Series 9', dimensions: [10, 19, 4.8], unitsPerCarton: 2500, skus: { white: 'ZC-A9+1-W', kraft: 'ZC-A9+1-K' }, finishes: WK, shape: 'tray-plus', source: 9, dataFlags: [] },
        { id: 'tray-plus-series-14', name: 'ZC Nativ Tray+', option: 'Series 14', dimensions: [12, 19, 4.8], unitsPerCarton: 2100, skus: { white: 'ZC-A14+1-W', kraft: 'ZC-A14+1-K' }, finishes: WK, shape: 'tray-plus', source: 9, dataFlags: [] },
      ],
    },
    {
      id: 'hamburger-boxes',
      name: 'Hamburger Boxes',
      lead: 'Clamshells for hot, saucy, loaded burgers, made for takeaway, delivery and quick service.',
      madeFor: ['quick-service', 'delivery-takeaway'],
      shape: 'clamshell',
      seo: {
        title: 'Home-compostable burger boxes, PFAS-free · Optenza Global',
        description:
          'Seaweed-coated, plastic-free burger clamshell containers in three sizes, white and kraft, wholesale for takeaway, delivery and quick-service (QSR) brands.',
      },
      specs: formedSpecs,
      products: [
        // C1: all three sizes are printed as 9.8 × 9.8 × 7.1 cm; sizes held back until confirmed.
        { id: 'clamshell-s', name: 'ZC Nativ Clamshell', option: 'S', dimensions: null, unitsPerCarton: 500, skus: { white: 'ZC-HBB-S-W', kraft: 'ZC-HBB-S-K' }, finishes: WK, shape: 'clamshell', source: 7, dataFlags: ['C1'] },
        { id: 'clamshell-m', name: 'ZC Nativ Clamshell', option: 'M', dimensions: null, unitsPerCarton: 500, skus: { white: 'ZC-HBB-M-W', kraft: 'ZC-HBB-M-K' }, finishes: WK, shape: 'clamshell', source: 7, dataFlags: ['C1'] },
        { id: 'clamshell-l', name: 'ZC Nativ Clamshell', option: 'L', dimensions: null, unitsPerCarton: 500, skus: { white: 'ZC-HBB-L-W', kraft: 'ZC-HBB-L-K' }, finishes: WK, shape: 'clamshell', source: 7, dataFlags: ['C1'] },
      ],
    },
    {
      id: 'coated-trays',
      name: 'Coated Trays',
      lead: 'Open trays for snacks, sides and single meals, from counter to customer.',
      madeFor: ['snacks-sides-dips', 'quick-service'],
      shape: 'tray',
      seo: {
        title: 'Grease-resistant fibre food trays · Optenza Global',
        description:
          'Seaweed-coated paper food trays with a grease-resistant, plastic-free barrier, for snacks, sides and single meals, in white and kraft.',
      },
      specs: formedSpecs,
      products: [
        { id: 'tray-series-5', name: 'ZC Nativ Tray', option: 'Series 5', dimensions: [8.5, 10.5, 3.5], unitsPerCarton: 8000, skus: { white: 'ZC-A5-W', kraft: 'ZC-A5-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: [] },
        { id: 'tray-series-7', name: 'ZC Nativ Tray', option: 'Series 7', dimensions: [5, 13, 3.5], unitsPerCarton: 4100, skus: { white: 'ZC-A7-W', kraft: 'ZC-A7-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: [] },
        { id: 'tray-series-9', name: 'ZC Nativ Tray', option: 'Series 9', dimensions: [8.5, 13.5, 3.5], unitsPerCarton: 3000, skus: { white: 'ZC-A9-W', kraft: 'ZC-A9-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: [] },
        { id: 'tray-series-14', name: 'ZC Nativ Tray', option: 'Series 14', dimensions: [10.5, 17, 3.5], unitsPerCarton: 2100, skus: { white: 'ZC-A14-W', kraft: 'ZC-A14-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: [] },
        // C4: printed as 18.5 × 3.3 × 3 cm (3.3 cm wide is implausible); held back until confirmed.
        { id: 'tray-series-16', name: 'ZC Nativ Tray', option: 'Series 16', dimensions: null, unitsPerCarton: 4000, skus: { white: 'ZC-A16-W', kraft: 'ZC-A16-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: ['C4'] },
        { id: 'tray-series-50', name: 'ZC Nativ Tray', option: 'Series 50', dimensions: [13, 18, 4], unitsPerCarton: 1700, skus: { white: 'ZC-A50-W', kraft: 'ZC-A50-K' }, finishes: WK, shape: 'tray', source: 8, dataFlags: [] },
      ],
    },
    {
      id: 'coated-food-boxes',
      name: 'Coated Food Boxes',
      lead: 'Boxes for food on the move, from pastries and desserts to full meals. Built to hold shape and presentation from kitchen to customer.',
      madeFor: ['cafes-bakeries', 'delivery-takeaway'],
      shape: 'tuck-box',
      seo: {
        title: 'Plastic-free takeaway food boxes, B2B · Optenza Global',
        description:
          'Seaweed-coated, PFAS-free paper food boxes for pastries, desserts and takeaway meals, in white and kraft, for foodservice brands and distributors.',
      },
      products: [
        { id: 'pastrybox-lock', name: 'ZC Nativ PastryBox', option: 'Lock', dimensions: [9, 12.3, 9.85], unitsPerCarton: 500, skus: { white: 'ZC-PB-SL-W', kraft: 'ZC-PB-SL-K' }, finishes: WK, shape: 'tuck-box', source: 5, dataFlags: ['C9'] },
        { id: 'pastrybox-flex', name: 'ZC Nativ PastryBox', option: 'Flex', dimensions: [9, 12.3, 9.85], unitsPerCarton: 500, skus: { white: 'ZC-PB-CL-W', kraft: 'ZC-PB-CL-K' }, finishes: WK, shape: 'tuck-box', source: 5, dataFlags: ['C9'] },
        { id: 'dessertpack-lock', name: 'ZC Nativ DessertPack', option: 'Lock', dimensions: [9, 12.3, 9.85], unitsPerCarton: 500, skus: { white: 'ZC-DR-SL-W', kraft: 'ZC-DR-SL-K' }, finishes: WK, shape: 'tuck-box', source: 5, dataFlags: ['C3', 'C9'] },
        { id: 'dessertpack-flex', name: 'ZC Nativ DessertPack', option: 'Flex', dimensions: [9, 12.3, 9.85], unitsPerCarton: 500, skus: { white: 'ZC-DR-CL-W', kraft: 'ZC-DR-CL-K' }, finishes: WK, shape: 'tuck-box', source: 5, dataFlags: ['C3', 'C9'] },
        // C2: printed as 9 × 28 × 6.5 cm, identical to the WrapPack; held back until confirmed.
        { id: 'mealpack-db', name: 'ZC Nativ MealPack', option: null, dimensions: null, unitsPerCarton: 500, skus: { white: 'ZC-DB-W', kraft: 'ZC-DB-K' }, finishes: WK, shape: 'long-box', source: 5, dataFlags: ['C2'] },
        { id: 'wrappack', name: 'ZC Nativ WrapPack', option: null, dimensions: [9, 28, 6.5], unitsPerCarton: 500, skus: { white: 'ZC-RB-W', kraft: 'ZC-RB-K' }, finishes: WK, shape: 'long-box', source: 5, dataFlags: [] },
        { id: 'mealpack-pt', name: 'ZC Nativ MealPack', option: null, dimensions: [14, 17, 6], unitsPerCarton: 500, skus: { white: 'ZC-PT-W', kraft: 'ZC-PT-K' }, finishes: WK, shape: 'tray', source: 6, dataFlags: ['C2'] },
        { id: 'mealpack-cb', name: 'ZC Nativ MealPack', option: null, dimensions: [10.5, 16, 7.3], unitsPerCarton: 500, skus: { white: 'ZC-CB-W', kraft: 'ZC-CB-K' }, finishes: WK, shape: 'tuck-box', source: 6, dataFlags: ['C2'] },
        { id: 'mealpack-mb-s', name: 'ZC Nativ MealPack', option: null, dimensions: [14, 17, 6.5], unitsPerCarton: 300, skus: { white: 'ZC-MB-S-W', kraft: 'ZC-MB-S-K' }, finishes: WK, shape: 'lidded-box', source: 6, dataFlags: ['C2'] },
        { id: 'mealpack-mb-m', name: 'ZC Nativ MealPack', option: null, dimensions: [14, 21, 6], unitsPerCarton: 300, skus: { white: 'ZC-MB-M-W', kraft: 'ZC-MB-M-K' }, finishes: WK, shape: 'lidded-box', source: 6, dataFlags: ['C2'] },
        { id: 'sw-pack', name: 'ZC Nativ SW Pack', option: null, dimensions: [11, 4.5, 12.5], unitsPerCarton: 300, skus: { white: 'ZC-SW-W', kraft: 'ZC-SW-K' }, finishes: WK, shape: 'wedge', source: 6, dataFlags: [] },
      ],
    },
    {
      id: 'coated-wrap',
      name: 'Coated Wrap',
      lead: 'Grease-resistant wrapping paper for wraps, rolls and handheld food, with no added plastic layer.',
      madeFor: ['wraps-handhelds', 'delivery-takeaway'],
      shape: 'sheets',
      seo: {
        title: 'Plastic-free grease-resistant wrap paper · Optenza Global',
        description:
          'Seaweed-coated wrapping paper: a plastic-free, PFAS-free alternative to greaseproof paper, in rolls and sheets, white and kraft, for wraps and handheld food.',
      },
      specs: wrapSpecs,
      products: [
        // C5: the catalogue gives no size, roll width or carton quantity.
        { id: 'wrap-40-rolls', name: 'ZC Nativ Wrap 40', option: 'Rolls', dimensions: null, unitsPerCarton: null, skus: { white: 'ZC-CP-W40-R', kraft: 'ZC-CP-K40-R' }, finishes: WK, shape: 'roll', source: 10, dataFlags: ['C5'] },
        { id: 'wrap-40-sheets', name: 'ZC Nativ Wrap 40', option: 'Sheets', dimensions: null, unitsPerCarton: null, skus: { white: 'ZC-CP-W40-S', kraft: 'ZC-CP-K40-S' }, finishes: WK, shape: 'sheets', source: 10, dataFlags: ['C5'] },
      ],
    },
    {
      id: 'coated-paperboards',
      name: 'Coated Paperboards',
      lead: 'Seaweed-coated board in white and kraft for converters making food packaging. Supplied in rolls up to 108 cm wide.',
      madeFor: ['converters'],
      shape: 'roll',
      seo: {
        title: 'Bio-based coated paperboard for converters · Optenza Global',
        description:
          'Paperboard with a bio-based seaweed barrier coating, oil- and grease-resistant, in white and kraft rolls up to 108 cm wide, for food packaging converters.',
      },
      specs: paperboardSpecs,
      products: [
        // C6: the finish dots on p.11 contradict the codes; the finish here follows the codes (K… / W…).
        // C7: codes not shown. C8: "250–325" has no unit in the catalogue.
        { id: 'board-kraft', name: 'ZC Nativ Board', option: 'Series 250–325, kraft', format: 'Rolls, up to 108 cm wide', dimensions: null, unitsPerCarton: null, skus: null, finishes: ['kraft'], shape: 'roll', source: 11, dataFlags: ['C6', 'C7', 'C8'] },
        { id: 'board-white', name: 'ZC Nativ Board', option: 'Series 250–325, white', format: 'Rolls, up to 108 cm wide', dimensions: null, unitsPerCarton: null, skus: null, finishes: ['white'], shape: 'roll', source: 11, dataFlags: ['C6', 'C7', 'C8'] },
      ],
    },
  ],
}
