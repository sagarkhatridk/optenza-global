// Applications shown on the site. Only those supported by the catalogue text (CONTENT-STRATEGY §8).
// `quotes` are the catalogue's own sentences, word for word, with their page (checked against the PDF text).
// `evidence` is an internal note on what each application rests on; it is not displayed.
// Linked categories are not listed here: they are computed from each category's `madeFor`.
// Held back (decision D16): "Hospitality & catering", which the catalogue only implies ("busy service environments").

export const applications = [
  {
    id: 'cafes-bakeries',
    name: 'Cafés & bakeries',
    image: 'cat-coated-food-boxes',
    quotes: [
      { text: 'A reliable choice for cafés, delivery, and busy service environments.', page: 5 },
      { text: 'Strong yet easy to handle, they work across snacks, desserts, and full meals with equal ease.', page: 5 },
    ],
    evidence: 'p.5 "cafés"; product names PastryBox / DessertPack; p.6 photo of pastries',
  },
  {
    id: 'quick-service',
    name: 'Quick-service restaurants',
    image: 'cat-hamburger-boxes',
    quotes: [
      { text: 'Ideal for takeaway, delivery, and quick-service formats.', page: 7 },
      { text: 'Made for quick servings and easy handling, these trays keep food neat from counter to customer.', page: 8 },
    ],
    evidence: 'p.7 "quick-service formats"; p.8 "quick servings"',
  },
  {
    id: 'delivery-takeaway',
    name: 'Delivery & takeaway',
    image: 'zc-box-stack',
    quotes: [
      { text: 'Smartly designed for everyday food on the move, these boxes protect shape, freshness, and presentation from kitchen to customer.', page: 5 },
      { text: 'Built for hot, saucy, and loaded burgers, these boxes keep everything secure and easy to carry.', page: 7 },
    ],
    evidence: 'p.5 "delivery"; p.7 "takeaway, delivery"',
  },
  {
    id: 'snacks-sides-dips',
    name: 'Snacks, sides & dips',
    image: 'cat-coated-trays-plus',
    quotes: [
      { text: 'Compact yet versatile, they suit snacks, sides, and single meals while offering a clean and dependable presentation for everyday service.', page: 8 },
      { text: 'Perfect for snacks that need a little extra on the side, these trays include a built-in space for dips and sauces.', page: 9 },
    ],
    evidence: 'p.8 "snacks, sides, and single meals"; p.9 "dips and sauces"',
  },
  {
    id: 'wraps-handhelds',
    name: 'Wraps & handhelds',
    image: 'cat-coated-wrap',
    quotes: [
      { text: 'Lightweight yet strong, this wrapping paper keeps food fresh and easy to handle without added plastic layers.', page: 10 },
      { text: 'Its grease-resistant surface makes it ideal for wraps, rolls, and handheld bites while maintaining a clean presentation.', page: 10 },
    ],
    evidence: 'p.10 "wraps, rolls, and handheld bites"',
  },
  {
    id: 'converters',
    name: 'Packaging converters',
    image: 'cat-coated-paperboards',
    quotes: [
      { text: 'Strong, adaptable, and built for many formats, this paperboard supports a wide range of food packaging needs.', page: 11 },
      { text: 'That means creating solutions that manufacturers can run on existing lines, converters can integrate seamlessly, and brands can adopt with confidence.', page: 12 },
    ],
    evidence: 'p.12 "brands, converters, and manufacturers"; p.11 board supplied in rolls',
  },
]

export const applicationById = Object.fromEntries(applications.map((a) => [a.id, a]))
