# Website blueprint: Optenza Global

**Phase 0 deliverable: research and planning only.** Written 23 Dec 2026. Awaiting Sagar's approval before Phase 1.

| Document | Contents |
|---|---|
| **WEBSITE-BLUEPRINT.md** (this file) | Strategy, structure, design, architecture, phases, decisions |
| CATALOGUE-ANALYSIS.md | Every product, spec, claim and data conflict in the Zerocircle catalogue |
| MARKET-RESEARCH.md | Reference and competitor analysis, buyer expectations, sources |
| CONTENT-STRATEGY.md | Messaging, draft copy for every page, SEO keywords and metadata |

> **Project folder.** The brief names `E:\CODES\websites\obtenza-grobal`, which doesn't exist. The catalogue PDF is in **`E:\CODES\websites\optenza-global`**, so all documents are saved there. `projects.md` also referred to `optenza-grobal` and to a `PLAN.md`, but no such file exists on disk. The decisions it recorded on 23 Dec are carried into this blueprint. If the folder should be renamed, do it before Phase 1, when the git repo is created.

---

## 1. Business understanding

- **Optenza Global** is an export house rooted in India. It connects international businesses with sustainable, high-performance materials and packaging that replace synthetic plastics and chemical additives.
- **Brand promise:** "Optenza Global: Where Optimum Sustainability Meets Natural Potency." (Optimum + Potenza)
- **First offering:** seaweed-powered food packaging made by **Zerocircle**. Optenza is an **Authorized Channel Partner of Zerocircle**. It is not the manufacturer and doesn't own the technology, certifications or IP.
- **Business model, as far as we know:** B2B supply through enquiries. No online sales. More partner catalogues are expected later.
- **Unknown (see §15):** legal entity, contact details, territory, services (samples, MOQ, lead time, shipping terms), markets, logo, domain.

## 2. Positioning

Optenza sits between the material innovator and the international buyer. Its value is **access, clarity and trust**.

The site must therefore do three things that neither Zerocircle's site nor typical exporter sites do well:
1. explain the partnership plainly;
2. show the range clearly;
3. scope every claim.

The site must look like **Optenza's own house**, not a Zerocircle reseller page and not a generic green eco template.

## 3. Target audience

| Audience | What they need | Primary path |
|---|---|---|
| Importers and distributors of foodservice packaging | Range, finishes, carton quantities, certifications, terms, a credible partner | Home → Catalogue 01 → Certifications → Enquire |
| Foodservice brands, QSR chains and café groups | "Will this work for my food?", plastic and PFAS compliance, branding | Home → Applications → Category → Enquire |
| Hospitality and catering groups | Same as above, with a focus on volume | Applications → Category → Enquire |
| Packaging converters | Coated board in white and kraft, roll widths, runs on existing lines | Catalogue 01 → Coated Paperboards → Enquire |
| Sustainability and procurement reviewers | Evidence, scope, documents | Certifications, Sustainability |

## 4. Website objectives

1. Establish Optenza Global as a credible international B2B export house.
2. Make the Zerocircle partnership visible and meaningful.
3. Present Catalogue 01 so a buyer can find the right product in under a minute.
4. Explain the material and its benefits without jargon or unsupported claims.
5. Turn interest into **qualified enquiries**.
6. Make adding the next catalogue a data task, not a redesign.
7. Load fast on ordinary mobile connections.

**Measures (once live):** enquiries per month; enquiry-to-catalogue-request ratio; Lighthouse mobile ≥ 90 on inner pages and ≥ 85 on home; LCP < 2.5 s and CLS < 0.05 on a mid-range phone.

## 5. Sitemap

```
/                                         Home
/about                                    About (name, philosophy, partnership)
/catalogues                               Catalogues index (Catalogue 01 only, for now)
/catalogues/zerocircle                    Catalogue 01: Seaweed-Powered Packaging (overview)
/catalogues/zerocircle/coated-food-boxes  Category
/catalogues/zerocircle/hamburger-boxes    Category
/catalogues/zerocircle/coated-trays       Category
/catalogues/zerocircle/coated-trays-plus  Category
/catalogues/zerocircle/coated-wrap        Category
/catalogues/zerocircle/coated-paperboards Category
/sustainability                           Material innovation and end of life
/certifications                           Certifications and verification
/applications                             Applications (sections, each linking to categories)
/contact                                  Enquiry
/privacy                                  Privacy notice (needed because the form collects data)
/404                                      Not found
```

**Product detail:** an expandable panel inside the category page, with a deep link such as `/catalogues/zerocircle/coated-trays#tray-series-9`. Products don't get separate URLs.
- **Why:** each product has only a name, size, carton quantity and two codes. Twenty-seven near-identical pages would be thin content for search and slow to browse. A buyer comparing trays wants them side by side.
- The data model supports per-product pages later (`productPages: true` on a catalogue) if a future catalogue has rich product data.

**Changes from the proposed architecture:**
- Product detail is a panel, not a page (reason above).
- Sustainability and Certifications are separate pages that link to each other.
- A Privacy page is added.
- Applications is one page with anchors, not one page per sector. That would be thin.

## 6. Page-by-page structure

Draft copy for every section is in CONTENT-STRATEGY §4–§9.

### 6.1 Home
1. Hero: brand line, sub, two CTAs, cover image.
2. **Partner band**: "Authorized Channel Partner of Zerocircle". Full width, directly under the hero.
3. The name: Optimum + Potenza.
4. The problem: plastic linings and PFAS, with three sourced regulation cards.
5. Material innovation: layer diagram and four property chips.
6. Catalogue 01 feature with the six category tiles.
7. Applications: six tiles.
8. Certifications summary: five text rows, each with "Applies to".
9. Why Optenza: four true-now points.
10. Rooted in India, built for global trade: supplied text, no country claims.
11. Enquiry CTA.
12. Footer.

This merges the brief's 14 sections into 12. "Nature-powered alternatives" and "material benefits" become one section, because they told the same story twice.

### 6.2 About
H1 brand line → the name → belief → who we are → what we do → how we work with partners → **partnership panel** (who does what) → approach (three principles) → CTA. No team, founders, dates or offices.

### 6.3 Catalogues index
An intro and one large card per catalogue: number, title, partner, cover, category count, CTA. Designed to look complete with one card.

### 6.4 Catalogue overview (`/catalogues/zerocircle`)
- Header: Catalogue 01, title, partner line, the definition (word for word).
- "At a glance" strip, computed from data.
- Six category cards.
- Material note linking to Sustainability.
- Certifications that apply.
- "Request the full catalogue".
- Enquiry CTA.

### 6.5 Category page
- Breadcrumb.
- Photo and lead.
- "Made for" chips.
- Finishes (White / Kraft swatches).
- "Customisable for your needs".
- **Product list:** rows on desktop, cards on mobile. Columns: drawing, name, option, size (cm, or "On request"), units/carton. Each row opens a detail panel.
- Applicable certifications.
- Related applications.
- Enquiry CTA with the category pre-selected.
- Previous/next category.

### 6.6 Product detail panel
Name · line drawing with a White/Kraft toggle (recolours **our own** drawing) · finishes · dimensions · units per carton · SKU codes (W/K; hidden for boards) · status (Available / On request) · "Enquire about this product", which pre-fills the form.

### 6.7 Sustainability
Problem → natural polymers → seaweed-based coating (layer diagram) → PFAS-free → end of life (two scoped cards) → link to Certifications → CTA.

### 6.8 Certifications
Intro → five claim cards (claim, issuer, applies to, what it means, evidence status) → footnote on ownership → CTA "Request certification details". Text only, no logos.

### 6.9 Applications
Six anchored sections. Each has an image (catalogue photo or placeholder), two lines of copy from the catalogue, the linked categories and a CTA.

### 6.10 Contact / Enquiry
A short intro, then the form (§7), then "What happens next" (neutral until confirmed). Contact details appear once confirmed, never invented.

## 7. Enquiry experience

**Fields:**

| Field | Type | Required | Notes |
|---|---|---|---|
| Name | text | yes | |
| Company | text | yes | |
| Business email | email | yes | Format check only; no blocking of free email domains |
| Country | select (ISO list) + search | yes | Destination market |
| I am a… | select: Importer / Distributor / Foodservice brand / Hospitality group / Packaging converter / Other | no | Helps qualify the lead |
| Catalogue / product of interest | select, pre-filled from the page | no | Options built from catalogue data |
| Estimated quantity | free text | no | e.g. "50,000 units/month" |
| Message | textarea | yes | min 20 chars |
| Request the full catalogue | checkbox | no | |
| Consent | checkbox + link to Privacy | yes | "I agree that Optenza Global may contact me about this enquiry." |
| Honeypot | hidden field | — | Spam protection without a captcha |

**Not collected:** phone (optional later, if Sagar wants WhatsApp follow-up), address, job title, budget, or anything sensitive.

**Submission (v1, no backend):**
- The form component calls `submitEnquiry(data)` from `src/lib/enquiry.js`. This is an adapter, so the delivery method can change without touching the UI.
- v1 adapter, **if Sagar provides a business email:** open the visitor's mail app with a pre-filled email (mailto) and show a confirmation. Limits: it depends on the visitor having a mail app, and Optenza gets no record of failed attempts. This is a stopgap.
- **If no email is provided:** the form validates and shows "Enquiries open soon". Nothing is sent.

**Future integration (needs approval: D5):** a form endpoint such as Formspree, Web3Forms or Basin, or a serverless function on Netlify/Cloudflare/Vercel that emails the enquiry and optionally stores it in a CRM. Each sends visitor data to a third party, so the privacy notice must name it. Spam protection (honeypot, rate limit, optional Turnstile) and an auto-reply also come with this step.

## 8. Visual identity

**Direction: "Natural material, scientific precision."** Think of a well-made material sample book: warm uncoated paper, precise rules and labels, product photography in daylight. It must not use Zerocircle's teal-and-light-serif look, and it must avoid the usual leaf icons and bright green.

**Changed 23 Dec 2026 (Sagar):** the house palette now follows the supplied logo: navy #0B2545 and gold #D9A43A on the same sand backgrounds, with kraft unchanged. Each catalogue has its own accent colour (Catalogue 01: sea-glass), and the water stays blue. Current values and contrast are in DESIGN.md. Earlier on 23 Dec Sagar had kept green after previewing ocean blue, before the logo arrived. The table below is the original proposal.

**Palette (proposal; contrast to be measured in Phase 1):**

| Token | Hex | Role | Text use |
|---|---|---|---|
| `ivory` | #F4F0E6 | Page background | — |
| `paper` | #FBF9F4 | Cards, panels | — |
| `graphite` | #1C211F | Body text, dark sections | Yes (≈ 15:1 on ivory) |
| `forest` | #1E3A2F | Headings, primary buttons, dark bands | Yes (≈ 11:1 on ivory) |
| `seaglass` | #8DB3A8 | Accents, diagram coating layer, focus ring on dark | **No body text** (≈ 2:1) |
| `seaglass-deep` | #2F5E57 | Links, small accent text | Yes (≈ 6:1, to verify) |
| `kraft` | #BF9A68 | Kraft swatch, warm accents, rules | **No body text** |

The contrast ratios are estimates. Phase 1 measures each one and adjusts colours to meet WCAG AA.

**Typography (proposal):**
- **Display:** *Newsreader* (variable, optical sizes; editorial serif; OFL). Used for H1/H2 and the catalogue numerals ("01").
- **Text and UI:** *Hanken Grotesk* (variable; clear at small sizes; OFL).
- Both self-hosted as Latin-subset woff2, two files in total, with `font-display: swap` and a preload for the display face. There are no Google Fonts requests, which helps both privacy and speed.
- Alternatives if Sagar prefers: Fraunces + Inter Tight, or Gloock + Manrope.

**Layout:** a 12-column grid with generous margins. Large display type set against small uppercase labels and catalogue numbers; hairline rules (1 px kraft or graphite at 20%); spec-sheet tables. Photos are full-bleed or framed with a fine border, like specimen plates.

**Signature elements:**
1. **The coating line.** A thin sea-glass line that "coats" across section dividers as the page scrolls, echoing the brush-coating photo. It doubles as a scroll-progress cue.
2. **Layer diagram.** Paperboard plus a seaweed-based coating, drawn as an SVG cross-section that assembles in view. It explains the product in one image.
3. **White / Kraft toggle.** On product drawings, swaps the fill between paper white and kraft. These are our own simple SVG outlines, not Zerocircle's artwork.
4. **Numbered catalogues.** "Catalogue 01" set large in display serif, like a volume in a series. This frames Optenza as a house with more to come.

**Imagery:**
- Use Zerocircle catalogue photos **only with written permission (D2)**. Until then, use labelled placeholders (Unsplash/Pexels, logo-checked, credited in `CREDITS.md`) showing seaweed, coastline, natural textures and food in plain packaging.
- **Never show other brands' packaging as Zerocircle products.**
- Any placeholder that shows packaging is captioned "Illustrative".
- Product drawings are ours.

**Logo:** supplied 23 Dec 2026 (D3 resolved): a navy G-and-ring emblem with a gold ring, "Optenza" in navy and "Global" in gold. Master in `brand/`, web files from `npm run logo`; a light version (navy → ivory) is used on dark bands. *Before that:* if none existed, Phase 1 uses a typographic wordmark ("OPTENZA" in display caps + "GLOBAL" in spaced small caps) as a **placeholder**, clearly not a final logo.

## 9. Catalogue architecture

**Principle:** pages are templates, and catalogues are data. Adding Catalogue 02 means adding a data folder and its images, with no new page code.

```
src/data/
  site.js                 business facts (name, tagline, partner line, contacts: null until confirmed)
  navigation.js           header/footer links (catalogue links generated from the registry)
  applications.js         application definitions (id, name, copy, evidence)
  certifications.js       claim definitions (id, claim, issuer, scope, appliesTo, evidence status)
  catalogues/
    index.js              registry: export const catalogues = [zerocircle]
    zerocircle/
      catalogue.js        catalogue + categories + products
      images.js           image references (generated by the image script)
```

**Schema** (plain JS objects documented with JSDoc. TypeScript isn't needed):

```js
// catalogue
{
  id: 'zerocircle',               // also the URL slug
  number: '01',
  title: 'Seaweed-Powered Packaging',
  partner: { name: 'Zerocircle', relationship: 'Authorized Channel Partner of Zerocircle', url: 'https://zerocircle.in/' },
  definition: '…word-for-word first-offering text…',
  summary: '…',
  cover: 'zc-cover',              // image key
  certifications: ['tuv-home', 'wur-plastic-free', 'intertek-food', 'intertek-recycle', 'fsc'],
  download: null,                 // { file, sizeMB } once permitted (D4)
  productPages: false,            // per-product URLs off for this catalogue
  categories: [ /* category */ ],
}

// category
{
  id: 'coated-trays', name: 'Coated Trays', order: 3,
  lead: '…', madeFor: ['snacks-sides', 'quick-service'],      // application ids
  finishes: ['white', 'kraft'], customisable: true,
  image: 'zc-trays', drawing: 'tray',
  certifications: ['tuv-home', 'wur-plastic-free', 'intertek-food', 'intertek-recycle'], // only where the catalogue supports it
  products: [ /* product */ ],
}

// product
{
  id: 'tray-series-9', name: 'ZC Nativ Tray', option: 'Series 9',
  dimensions: { l: 8.5, w: 13.5, h: 3.5, unit: 'cm' },   // null → "On request"
  unitsPerCarton: 3000,
  skus: { white: 'ZC-A9-W', kraft: 'ZC-A9-K' },          // null → hidden (boards)
  status: 'available',                                    // 'available' | 'on-request' | 'launching-soon'
  dataFlags: [],                                          // e.g. ['C4'] → numbers hidden, reason in CATALOGUE-ANALYSIS
  source: 'catalogue-2026-p8',
}
```

**Rules built into the components:**
- A product with `dataFlags` never shows the flagged values.
- Counts ("6 categories", "27 products") are always **computed**, never typed into copy.
- A certification appears on a category only if it is in that category's `certifications` list. There is no global "applies to everything".
- Routes, the sitemap, the enquiry form's product options and the prerender list are all generated from the registry.

**Adding a catalogue:** create `catalogues/<id>/catalogue.js`, add its images to `src/assets/catalogues/<id>/`, register it, run the build. New certifications or applications go in the shared files.

## 10. Technical architecture

**Stack** (per the brief and the ActoElevate playbook): React 19 · Vite (current stable) · JavaScript/JSX · Tailwind CSS v4 (`@tailwindcss/vite`) · React Router 7.

**Pre-rendering:** every route is rendered to static HTML at build time, then hydrated. This reuses the ELEVEN22 approach (`src/entry-server.jsx` + `scripts/prerender.mjs`), extended to loop over all routes from the data registry.
- Text, headings and numbers are in the HTML before any JS runs. That is good for SEO and LCP, and avoids the "0+ counter" problem seen on competitor sites.
- On GitHub Pages, every route has its own `index.html`, so deep links and refreshes work.

**Folder structure:**

```
optenza-global/
  index.html
  vite.config.js           (from playbook template)
  .github/workflows/deploy.yml (from playbook template)
  scripts/
    prerender.mjs          render every route to dist/<route>/index.html, plus 404.html, robots.txt and (when indexable) sitemap.xml
    images.mjs             sharp: source photos → AVIF/WebP at 480/800/1200/1600 + width/height map
    serve.mjs              local preview that behaves like GitHub Pages (added in Phase 1)
    contrast.mjs           WCAG contrast check of the palette (added in Phase 1)
  src/
    main.jsx  entry-server.jsx  App.jsx  routes.jsx
    styles/index.css       Tailwind v4 @theme tokens (colours, type scale, spacing, easing)
    data/                  (see §9)
    lib/enquiry.js  seo.js  reveal.js (IntersectionObserver hook)
    components/
      layout/   Header, MobileMenu, Footer, SkipLink, Breadcrumbs, Seo
      ui/       Button, Label, Rule, Picture, Swatch, Chip, Disclosure
      sections/ Hero, PartnerBand, NameStory, ProblemCards, LayerDiagram, CategoryGrid,
                ApplicationTiles, CertificationList, WhyOptenza, EnquiryCta
      catalogue/ CatalogueCard, CategoryHeader, ProductTable, ProductPanel, ProductDrawing, FinishToggle
      forms/    EnquiryForm, Field, CountrySelect
    pages/      Home, About, Catalogues, Catalogue, Category, Sustainability, Certifications,
                Applications, Contact, Privacy, NotFound
    assets/     fonts/, images/ (generated), drawings/ (SVG)
  public/       favicon, og images, robots.txt (generated), 404.html (generated)
  README.md  DESIGN.md  CREDITS.md
```

**Dependencies (runtime):** `react`, `react-dom`, `react-router`. That's all.
- Icons: a handful of inline SVGs. Lucide isn't needed.
- **Dev:** `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `sharp`, and optionally `playwright` for QA.

**State:** local component state only. The form state lives in the form. No global store.

**Code splitting:** the catalogue, sustainability and contact pages are lazy route chunks. Pre-rendered HTML means no blank screen while they load. Preload the chunk when a user hovers or focuses its link.

**Deployment:** the playbook's GitHub Pages workflow. Planned preview URL: `https://optenza-global.actoelevate.com`, set to **`noindex`** until approval and until the final domain is decided (D10). Canonical URLs are set from a single `SITE_URL` setting so switching domains is one change. **No commits, pushes or deploys until Sagar asks.**

## 11. Motion direction

**Purpose:** guide attention down the story; never delay content.

| Element | Motion | Implementation |
|---|---|---|
| Section entry | Fade + 16 px rise; staggered children (60 ms) | IntersectionObserver adds a class; CSS transitions. Content stays **visible** without JS, and is never `visibility:hidden` (the AERFORM keyboard lesson) |
| Images | Clip-path reveal from bottom (700 ms), slight scale 1.04 → 1 | CSS, triggered by the same observer |
| Hero | Headline words rise in sequence on load (≤ 900 ms total); image has a gentle 1.06 → 1 settle | CSS keyframes; the LCP element is visible at first paint (animate transform only, never opacity from 0, on the LCP image) |
| Coating line | A line draws across section dividers as they enter | SVG `stroke-dashoffset`; CSS scroll-driven animation where supported, IntersectionObserver fallback |
| Layer diagram | Board, coating and food layers assemble; labels fade in | SVG + CSS, on entry |
| Parallax | Only on 2–3 full-bleed images, max 6% translate | CSS `animation-timeline: view()` as progressive enhancement; static elsewhere |
| Category tiles | Image scale 1.03, caption underline draws, arrow shifts 4 px | CSS hover/focus-visible; touch devices get no hover-only information |
| Header | Transparent over the hero → solid with a hairline after 80 px; hides on scroll down, shows on scroll up | A passive scroll listener (rAF-throttled) |
| Mobile menu | Full-screen panel; links stagger in | CSS; focus trapped; Esc closes |
| Route change | Cross-fade via the View Transitions API | React Router `viewTransition`; no-op where unsupported |
| White/Kraft toggle | Fill colour cross-fade (250 ms) | CSS |

- **Easing:** `cubic-bezier(.2,.7,.1,1)`. **Durations:** 200–700 ms.
- **Reduced motion:** all of the above becomes instant. Parallax and the coating line become static.
- **Not used:** smooth-scroll hijacking (Lenis), 3D scenes, video backgrounds, scroll-jacked pinned sequences, cursor followers, counter animations.
- **Changed 23 Dec (Sagar's request, after comparing with Zerocircle's site):** a WebGL water-light effect behind the home hero (`WaterCaustics`, our own ~2 KB shader, pointer ripple) and a moving water surface at the top of the footer on every page (`WaterSurface`, Canvas 2D, stirred by scrolling). Both pause off screen and in background tabs, draw a single still frame under reduced motion, and fall back to a CSS gradient or nothing without WebGL or JS. JS budget raised from 100 KB to **110 KB gzip** per page; the home page is 104.7 KB.

## 12. Performance strategy

**Budgets (enforced in Phase 7 QA):**

| Metric | Budget |
|---|---|
| JS, initial route (gzip) | ≤ 100 KB. *Revised in Phase 1: the framework alone (react-dom 64.8 + react-router 13.8 + react 4.6) is about 83 KB, so 90 KB left too little room. Our own code must stay within the remaining ~17 KB; later pages are split into lazy chunks.* |
| CSS (gzip) | ≤ 25 KB |
| Fonts | 2 woff2 files, ≤ 120 KB total |
| Hero image (mobile AVIF) | ≤ 120 KB |
| Home page total transfer, first load | ≤ 900 KB |
| LCP (Lighthouse mobile, simulated slow 4G) | < 2.5 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Lighthouse mobile performance | ≥ 85 home, ≥ 90 inner pages |

**Techniques:**
- Pre-rendered HTML.
- `<picture>` with AVIF/WebP and `srcset`/`sizes`, explicit `width`/`height`, `fetchpriority="high"` on the hero only, `loading="lazy"` and `decoding="async"` elsewhere.
- Self-hosted subset fonts with preload.
- No third-party scripts, analytics, chat or embeds in v1.
- Route-level code splitting.
- SVG drawings inlined or sprited.
- The 14 MB catalogue PDF is **not** served (CATALOGUE-ANALYSIS §10).

## 13. SEO strategy (technical)

Keywords, titles and descriptions are in CONTENT-STRATEGY §12.

- **URLs:** lowercase, hyphenated, hierarchical (§5). There are no query-string pages.
- **Per page:** a unique `<title>`, meta description, canonical, Open Graph and Twitter tags, and an OG image (a branded 1200×630 per catalogue and page type). Set at prerender by a `Seo` component.
- **Language:** `lang="en-GB"`. No hreflang until other languages exist.
- **Structured data (JSON-LD):**
  - `Organization` on every page (name, URL, logo once supplied; address and contact only when confirmed).
  - `WebSite`.
  - `BreadcrumbList` on catalogue pages.
  - `ItemList` of categories on the catalogue page and of products on category pages.
  - No `Product` with offers or reviews (none exist).
  - No `FAQPage` expecting rich results: since 2023 Google shows FAQ rich results only for authoritative government and health sites.
- **Sitemap and robots:** generated from the registry. While on the actoelevate.com preview, both the meta tag and robots are `noindex`. The switch is part of Phase 9.
- **Images:** descriptive file names (`coated-tray-white-grain-bowl.avif`) and alt text (CONTENT-STRATEGY §12).
- **Internal linking:** described in CONTENT-STRATEGY §12.
- **Name collision:** always use "Optenza Global" in titles. Organization `sameAs` links go to Optenza's own profiles once known.
- **No geographic claims** in metadata until markets are confirmed.

## 14. Accessibility

Target **WCAG 2.2 AA**.
- Skip link; landmark regions; one H1 per page; logical heading order.
- Measured colour contrast. Sea-glass and kraft are never used as text colours.
- Visible focus rings (2 px, forest on light and sea-glass on dark); focus moves to the H1 on route change.
- Every control can be operated by keyboard: menu, product panels (`<details>` or a button with `aria-expanded`), the finish toggle (radio group) and the country select.
- Product tables: real `<table>` with `<th scope>` on desktop; labelled card lists on small screens. The same data appears in both.
- Form: `<label>` for every field; errors in text linked with `aria-describedby`; an error summary on submit; no placeholder-only labels; correct `autocomplete` values.
- Alt text for informative images; `alt=""` for decorative ones. The layer diagram has a text equivalent.
- Reduced-motion support. No information is conveyed by motion or colour alone. White/Kraft is labelled with text.
- Targets at least 24×24 px (44 px for main controls).
- Content is reachable without JS, because it is pre-rendered. The reveal script never hides content from assistive technology.

## 15. Business decisions requiring confirmation

Nothing below is invented on the site. Until confirmed, each shows neutral text or is left out.

| ID | Decision / fact needed | Why it matters | Blocks |
|---|---|---|---|
| **D1** | **Written confirmation of the channel-partner status:** exact wording, territory (which countries or regions?), exclusive or not, and how Optenza relates to existing Zerocircle distributors (e.g. Eco-Dispo, Netherlands) | It is the site's central trust claim | Phase 3 (launch copy) |
| **D2** | **Permission from Zerocircle** to use its name and wordmark, product names, catalogue photos and the catalogue PDF. *23 Dec: Sagar confirmed Optenza may use Zerocircle's photos as an authorised partner; the catalogue photos and three photos from zerocircle.in are now on the site, credited (the written confirmation should cover both sources). Still recommended: written confirmation before launch. The wordmark and PDF download are still not used.* | Photos in use | Launch |
| **D3** | ~~Optenza logo / wordmark files~~ **Resolved 23 Dec:** logo supplied (PNG). Still open: a vector (SVG/AI/PDF) master, and whether navy + gold are official brand colours | Identity | Phase 1 |
| **D4** | A downloadable catalogue: may Optenza share the Zerocircle PDF (which lists Zerocircle's own sales emails), or will a partner version or Optenza spec sheet be made? | Channel conflict, file size | Phase 4 |
| **D5** | **How enquiries should arrive:** business email for v1 mailto; later a form service or serverless function (which one, and who owns the account) | The site's main conversion | Phase 6 |
| **D6** | **Public contact details:** business email (on Optenza's domain), phone/WhatsApp (if wanted), legal entity name, registered address, IEC/GSTIN (if they want to publish) | Buyer trust (MARKET-RESEARCH §5) | Phase 6 / 9 |
| **D7** | **Products with suspect data.** On 23 Dec: leave out 9 products. Now recommended: keep all 27, hide only the flagged numbers (the Hamburger Box category would otherwise be empty). Sagar to choose. | Range completeness vs accuracy | Phase 2 |
| **D8** | **Catalogue data corrections from Zerocircle:** clamshell sizes; MealPack names and ZC-DB size; Tray Series 16 (and 7) size; Lock vs Flex; Wrap 40 specs; board finishes and units; customisation scope; branded vs unbranded stock | Accuracy | Phase 2 (can ship with "On request") |
| **D9** | **Certification evidence:** TÜV certificate for S2968 (holder, scope, expiry); WUR document; Intertek food-contact report (which standard); Intertek recyclability protocol; FSC licence code; PFAS test report; what "SUPD Exempt" rests on; and whether Optenza may share them on request | Claim accuracy, evidence links | Phase 6 |
| **D10** | **Domain:** final domain (e.g. optenzaglobal.com?), DNS owner. Is optenza.pro related? | Canonicals, email domain, SEO | Phase 9 |
| **D11** | **Services Optenza offers:** samples, MOQ, lead times, Incoterms, shipping, documentation, custom printing coordination | "Why Optenza" and the FAQ | Phase 3 / 6 |
| **D12** | **Target markets** to mention (if any) | Copy, SEO, keyword check | Phase 8 |
| **D13** | Zerocircle technical specs from its website (200–300 gsm, KIT 10, FDA & EU 10/2011): do they apply to the whole catalogue range? | Better buyer data | Phase 4 |
| **D14** | Mention Zerocircle's 2023 TOM FORD Plastic Innovation Prize? (sourced; it was for thin-film) | Optional trust line | Phase 3 |
| **D15** | Wording risk: the definition's "ocean-safe" and "match the durability" stay word for word (decided 23 Dec). Reconfirm after reading CATALOGUE-ANALYSIS §5. | Claim exposure in EU/UK/US markets | Phase 3 |
| **D16** | Applications "Hospitality & catering": add it as an inferred tile, or keep it within "busy service environments"? | Copy | Phase 5 |
| **D17** | Will more catalogues follow? If none are planned, is the "Catalogue 01" numbering still wanted? | Framing | Phase 2 |
| **D18** | Analytics: none in v1 (recommended), or a cookieless option (e.g. Plausible, Cloudflare Web Analytics)? | Privacy notice | Phase 9 |
| **D19** | Fonts and palette approval (proposal in §8) | Design system | Phase 1 |

**Already decided (23 Dec, from projects.md):**
- No certification logos (text only).
- Catalogue definition used word for word.
- No team on the About page.
- No commits or pushes until asked.

## 16. Privacy and sensitive information

- The site holds only business information supplied in the brief, public Zerocircle information (attributed), and facts Sagar confirms.
- No personal addresses, private numbers, personal emails, bank details, commercial terms, supplier names or internal documents.
- Board SKU codes are withheld because they look like they name supplier mills (CATALOGUE-ANALYSIS C7).
- Zerocircle's own contact emails (from the catalogue) are **not** shown. Visitors enquire through Optenza.
- Contact data is a `null` field in `site.js` until supplied. Components render neutral text and never "TODO".
- No cookies, trackers or third-party requests in v1. The Privacy page describes the enquiry form only.

## 17. Implementation phases

The order differs from the brief in one way: **catalogue data and architecture move to Phase 2**, ahead of the homepage, because the home page's category grid, application tiles, certifications and counts all read from that data. Building the home page first would mean hard-coding and then reworking it.

### Phase 0: Research and blueprint ✅ (this delivery)
- **Deliverables:** four documents.
- **Acceptance:** Sagar approves the direction and answers the blocking decisions, or accepts the defaults.

### Phase 1: Foundation and design system ✅ (built 23 Dec 2026; see README.md and DESIGN.md)
- **Objective:** a running, deployable skeleton with the design tokens and base components.
- **Work:**
  - Vite + React + Tailwind v4 + Router setup from the playbook templates.
  - Prerender pipeline (adapted from ELEVEN22).
  - Image script.
  - Self-hosted fonts.
  - `@theme` tokens (colour, type scale, spacing, easing).
  - Layout components (Header, Footer, MobileMenu, SkipLink, Seo).
  - UI primitives.
  - A placeholder wordmark.
  - `README.md`, `DESIGN.md`, `CREDITS.md`.
  - A `/_styleguide` route (dev only, not built).
- **Dependencies:** D19 (fonts/palette) or acceptance of the proposal; D3 optional.
- **Deliverables:** the project scaffold; a design-system page; a build that produces pre-rendered HTML.
- **Acceptance:**
  - `npm run build` passes, and every route's HTML contains its text.
  - Measured contrast ratios are recorded in `DESIGN.md`, all AA.
  - No console errors.
  - Header and footer work at 360–1440 px.
  - ~~JS ≤ 60 KB gzip at this stage.~~ Not achievable with React: react-dom alone is 64.8 KB gzip. Measured: 87.9 KB total, of which our own code is 5.4 KB (see §12).

### Phase 2: Catalogue data model and the Zerocircle catalogue ✅ (built 23 Dec 2026)
> **Result.** D7 taken as the default (keep all 27, hide flagged numbers). `npm run check:data` validates the rules and lists every value with its page; a one-off comparison with the PDF text matched all 27 products (names, options, sizes, units, both codes), with exactly the flagged values held back. A dummy second catalogue produced its index card, overview and category pages and computed counts with no component changes, and was removed. QA: 9 routes × 7 widths, no overflow, console errors, hydration or dev warnings; no-JS render complete. JS is 95.7 KB gzip (catalogue data and drawings added ~8 KB), leaving ~4 KB under the 100 KB budget: Phase 3 should code-split the catalogue routes. Known gaps: product-row anchors exist only on the desktop table (mobile cards use `-card` ids), to fix with the Phase 5 panel work; five products share the name "ZC Nativ MealPack" exactly as printed (C2, needs D8).
- **Objective:** all catalogue content as structured data, with the catalogue index, overview and category pages working.
- **Work:**
  - `src/data` per §9, with all 27 products entered from the PDF (each value traced to its page).
  - Data flags applied.
  - Certification and application data.
  - CataloguesIndex, Catalogue and Category templates; ProductTable (table and card modes).
  - Our own SVG product drawings (one per shape family, about 8).
  - Routes, sitemap and prerender list generated from data.
- **Dependencies:** D7 (exclusion choice; the default is "keep all, hide flagged numbers"), D17. D2 decides real photos vs placeholders.
- **Deliverables:** 8 catalogue routes; a data-check script listing every value with its source page.
- **Acceptance:**
  - Every displayed number matches the PDF, or is "On request" where flagged.
  - Board SKUs are not shown.
  - Counts are computed.
  - Adding a dummy second catalogue in a test branch creates its pages with no component changes. The test catalogue is then removed.

### Phase 3: Homepage and brand storytelling ✅ (built 23 Dec 2026; copy pending approval in COPY-REGISTER.md)
> **Result.** 11 sections plus the footer, as in §6.1. Supplied texts come from `src/data/brand.js`, word for word. The three regulation cards were checked against primary sources (`src/data/regulations.js`). That check changed the draft: the FDA position is a voluntary phase-out, not a ban, and the unsourced "both are restricted" and "most packaging" lines were cut. The hero still-life and the layer diagram are our own SVGs; there are no photos (D2). On phones the category cards become compact rows, which cut the page from about 12,400 px to 10,400 px. Pages are now lazy chunks with modulepreload links, pre-rendered with `react-dom/static`. JS per page: home 99.4 KB gzip, catalogue pages 95.2 KB. That is at the 100 KB budget, so Phase 7 motion must stay CSS-first or the budget must be revisited. QA: every route at 7 widths, menu, navigation focus (including lazy back-navigation to home), anchors, no-JS and dev mode, all clean. Partner statement visible on the first mobile screen.
- **Objective:** the full home scroll story.
- **Work:** the 12 sections (§6.1); the partner band; sourced problem cards; the layer diagram; a category grid fed by data; static versions of the signature elements (motion comes in Phase 7).
- **Dependencies:** Phase 2; draft copy approval (CONTENT-STRATEGY §4); D1, D14, D15 for final wording.
- **Deliverables:** the home page at all widths; a copy register (approved / pending per line).
- **Acceptance:**
  - "Authorized Channel Partner of Zerocircle" is visible without scrolling past the second screen on mobile.
  - The brand line is in the H1.
  - Every factual line has a source or an approval.
  - No invented numbers.

### Phase 4: About and partnership pages ✅ (built 23 Dec 2026; copy pending approval in COPY-REGISTER.md)
> **Result.** `/about` follows §6.2. The partnership panel is at `/about#partnership`, the target of the home page's "About the partnership" link. Focus and scroll land on it after client navigation. All 7 supplied sentences were diff-checked word for word against the brief. Defaults for open decisions: no PDF download (D4), no Zerocircle spec block (D13), no award line (D14), and Optenza's service lines marked "confirm" (D1, D11). **Fix to Phase 3:** the lazy-page split had made the server emit each page's content as a hidden segment moved in by an inline script, so pages were empty without JavaScript (the earlier no-JS test read the H1 text but didn't check it was visible). The server now renders pages eagerly; `prerender.mjs` fails the build if a page has a hidden segment or no `<h1>` in `<main>`; and a stricter no-JS test checks visibility on all 16 routes.
- **Objective:** the business story and the partnership explained.
- **Work:** the About page (word-for-word supplied text); the partnership panel; the catalogue download or "request" flow per D4; Zerocircle spec block per D13.
- **Dependencies:** D1, D4, D11, D13.
- **Acceptance:**
  - The supplied texts are reproduced exactly (diff-checked).
  - No founders, dates, offices or team.
  - Ownership wording follows CONTENT-STRATEGY §2.

### Phase 5: Product detail and applications ✅
- **Objective:** the product panels and the Applications page.
- **Work:** ProductPanel with deep links (`#id` opens and focuses the panel); FinishToggle; "Enquire about this product" pre-fill; the Applications page with six sections linked to categories; previous/next category navigation.
- **Dependencies:** Phase 2; D16.
- **Acceptance:**
  - Each product panel opens by click, keyboard and URL hash.
  - The finish toggle is a labelled radio group.
  - Every application links to at least one category, with evidence recorded in `applications.js`.

> **Result (23 Dec).** Product rows are now one responsive list (grid from `md`, stacked cards below), so each product has a single id and the Phase 2 gap (anchors only on desktop) is closed. "Details" opens a panel: larger drawing, White/Kraft radio group that recolours it, size order, code per finish, catalogue page, pending note where a value is held back, "Enquire about this product" (`/contact?interest=zerocircle/<category>/<product>`) and a "Link to this product" anchor. Values already in the row are not repeated in the panel. `#<product id>` opens and focuses the panel on load and on in-page hash changes. Applications page: six anchored sections, each with a Zerocircle photo, two quotes from the catalogue with their page (12 quotes, checked word for word against the PDF text), linked categories computed from `madeFor`, and an enquiry link; home tiles link to `/applications#<id>`. D16 taken as the default: no Hospitality tile. Previous/next category links already existed from Phase 2. QA: click, Enter/Space, arrow keys in the radio group, deep link on load (row lands 88 px from the top, under the header), unknown hash ignored, all panels open on every category with no overflow or bad text at 390 and 1440, Applications at 5 widths, no-JS (rows show every value, panels closed, 12 quotes), dev warnings; Phases 1–4 regression clean. JS gzip: home 103.4 KB, category 97.8 KB, Applications 93.9 KB, About 92.7 KB (budget 110 KB). Weak spot: the Delivery & takeaway photo is the catalogue cover (coffee cherries in a tray); no unused PDF photo fits better without showing a product that isn't linked there.

### Phase 6: Sustainability, certifications and enquiry ✅
- **Objective:** the trust pages and the conversion path.
- **Work:**
  - The Sustainability page with sourced regulation cards (with a final wording check).
  - The Certifications page from `certifications.js`, with exact scopes.
  - The enquiry form (§7) with validation, pre-fill and the `submitEnquiry` adapter (mailto or "opening soon" per D5).
  - The Contact and Privacy pages.
- **Dependencies:** D5, D6, D9.
- **Acceptance:**
  - Every claim card states its issuer and what it applies to.
  - No logos.
  - The form passes keyboard and screen-reader checks, shows errors in text, and works without JS where possible (the mailto fallback).
  - No data is sent anywhere not approved.

> **Result (23 Dec).** Four pages replace the holding pages (the Holding component is removed).
> - **Sustainability:** problem (catalogue p.2 quote + the sourced regulation cards, now a shared `RegulationList`), natural polymers (one general definition of ours + p.2 quote, seaweed photo), the coating (material text, layer diagram, coating photo), PFAS (both p.3 sentences quoted and attributed: "PFAS-free, in Zerocircle's words", noting that no test report is named), and after use (TÜV home-compostable and Intertek recyclability cards with their caveats). None of the excluded claims (CO2, "ocean-safe", degradation times).
> - **Certifications:** five cards (issued by, applies to, the catalogue's sentence with its page, caveat, what the catalogue does not state, evidence status "being confirmed with Zerocircle"), a separate "claims without a named certifier" section for PFAS-free, the ownership footnote, no marks or logos. "SUPD Exempt" left out (no evidence of what it rests on). Fixed in the data: FSC is no longer called the issuer of a certificate the catalogue gives no holder for; the old paraphrased "meaning" lines were replaced by the catalogue's own sentences (all checked word for word).
> - **Contact:** the §7 form with a `submitEnquiry` adapter. D5 is open, so it runs in "closed" mode: it validates and tells the visitor nothing was sent; without JS the submit button is disabled so data cannot leak into a URL. Setting `site.contact.email` switches to mailto. Error summary with links, text errors under each field, `aria-invalid`/`aria-describedby`, focus management, honeypot, ISO country list (static, 250 entries), product list built from the catalogue data, pre-fill from all 43 enquiry links on the site. Deviation: the country field is a native select (keyboard type-ahead) rather than a custom searchable combobox, which is more robust for keyboard and screen-reader users. "Direct contact" shows neutral text until D6.
> - **Privacy:** describes only what the site does (no cookies, no trackers, no third-party requests: tested), GitHub Pages IP logging (from GitHub's documentation), and the form per mode. Needs a legal review before launch.
> - **QA:** 4 pages × 5 widths (overflow, headings, alt, duplicate ids, console, third-party requests), form flows at 390/1440 (empty submit → 6 errors and focus on the summary, summary links focus fields, corrected submit → status, nothing sent), Tab order, honeypot, no-JS, Sustainability anchors; full regression of Phases 1–5, hero contrast and dev mode clean. JS gzip: home 105.1 KB, Sustainability 97.1, Contact 96.6, Certifications 92.9, Privacy 92.3 (budget 110). Not tested: the mailto mode end to end (no address yet).


### Phase 7: Motion, responsiveness and performance ✅
- **Objective:** add the motion system and meet the budgets.
- **Work:**
  - Reveal hook; image reveals; the coating line; layer-diagram animation; limited parallax; header behaviour; mobile menu; View Transitions.
  - Reduced-motion paths.
  - Image optimisation pass; font subsetting; chunk preloads.
  - Responsive checks at 360, 390, 414, 768, 1024, 1280 and 1440 px.
- **Acceptance:**
  - Budgets in §12 are met: Lighthouse mobile ≥ 85 home and ≥ 90 inner, and CLS < 0.05.
  - No horizontal overflow at any width.
  - Reduced motion removes all non-essential motion.
  - Content is fully visible with JS disabled.

> **Result (23 Dec).**
> - **Motion** is all CSS (no new JavaScript), using scroll-driven animations (`animation-timeline: view()`). It applies only under `prefers-reduced-motion: no-preference` and where the browser supports it; otherwise the page is static and fully visible. It covers:
>   - rising section heads and list items;
>   - clip reveals on images;
>   - a line drawn along each section's top edge;
>   - small parallax on three photos;
>   - the layer diagram assembling;
>   - the hero words rising and the hero photo settling;
>   - the White/Kraft drawing cross-fading.
> - **Header:** transparent over the home hero, then solid; it hides on scroll down and returns on scroll up or keyboard focus.
> - **Deviations:**
>   - **Reveals:** a CSS scroll timeline instead of a JS reveal hook.
>   - **Route change:** a short CSS fade instead of View Transitions (the router setup does not offer them). It runs only after in-site navigation.
>   - **No fading:** reveals move but never fade. Fading made Lighthouse flag half-faded text for contrast.
>   - **Anchors:** an anchor target is never mid-reveal, because the jump otherwise left headings 24 px under the header. QA caught this.
> - **Performance:**
>   - The hero shader now waits for page load and idle time, and compiles without blocking: home TBT went from 2,030 ms to 220–260 ms.
>   - Phones get their own hero crop (48 KB → 18 KB AVIF), preloaded from the pre-rendered HTML.
>   - A 640 px image width was added.
>   - The preview server gzips like GitHub Pages.
> - **Fonts:** not subset further. The Latin subsets are already small, and only 2 files load (90.6 KB); the declared italic is never requested.
> - **Lighthouse mobile, cold, home ×4:**
>   - performance 90/91/90/90, accessibility 100;
>   - FCP 2.0 s, LCP 2.6 s, TBT 220–260 ms, CLS 0.
> - **Inner pages:** performance 96–98, accessibility 100 after fixing a nested `dl` on category pages.
> - **Budgets:**
>   - JS gzip: home 105.9 KB, About 94.7, category 98.5, Contact 96.6, Sustainability 97.5 (budget 110).
>   - CSS gzip: 8.8 KB (budget 25).
>   - Home first load: 228 KB on mobile, 259 KB on desktop (budget 900).
> - **Not met:** simulated home LCP is 2.6 s against < 2.5 s. Without the water shader it is still 2.7 s, so this comes from the throttled first paint (FCP 2.0 s), not the effect. The score targets are met.
> - **Not measured:** INP in the field (only lab TBT).
> - **QA:**
>   - 16 routes × 7 widths with no horizontal overflow and no page errors;
>   - header states and focus reveal;
>   - reduced motion: 0 animations and 0 transformed elements; the water draws one still frame;
>   - route fade only after navigation;
>   - no-JS on every route;
>   - hero text and header link contrast over the moving water (all AA);
>   - full regression of Phases 1–6 and the quote check, all clean.

### Phase 8: SEO, accessibility and final QA ✅ (claims sign-off pending)
- **Objective:** search-ready and accessible.
- **Work:**
  - Metadata and JSON-LD; OG images; sitemap and robots; the optional keyword check (D12).
  - An accessibility audit: axe on every route, keyboard walk-through, screen-reader spot check (NVDA).
  - Playwright screenshots of every route at the 7 widths.
  - Link check; spelling (en-GB, with the "Authorized" exception); final claims audit against CATALOGUE-ANALYSIS.
- **Acceptance:**
  - axe shows 0 serious or critical issues.
  - Every page has a unique title and description.
  - JSON-LD validates.
  - No broken links.
  - The claims audit is signed off by Sagar.

> **Result (23 Dec).**
> - **Metadata:**
>   - Every page has a unique title and description, a canonical URL, `og:locale en_GB`, Twitter tags, and its own 1200×630 share image (`npm run og`; 15 JPEGs of 36–91 KB, photos credited on the image).
>   - JSON-LD is pre-rendered from `src/lib/structuredData.js`: `Organization` on every page (name, URL, description, slogan, and the logo since 23 Dec; no address or contact until D6), `WebSite` on home, `BreadcrumbList` and `ItemList` on the catalogue and category pages.
> - **JSON-LD checks:** checked by script (it parses, positions are in order, every URL resolves, every product anchor exists). It has *not* been run through Google's Rich Results Test, which needs the site online. Do this after the first deploy.
> - **Sitemap:** still generated only when `site.indexable` is true (Phase 9).
> - **Keyword check (D12):** skipped, because target markets are not decided.
> - **Accessibility:**
>   - axe (WCAG 2.0/2.1/2.2 A/AA and best practice) ran on all 16 routes at 390 and 1280 px, in normal and reduced motion, plus with a product panel open, the form showing errors and the mobile menu open. The result is **0 findings of any impact**. It first found one serious issue on every page: the header logo's accessible name ("Optenza Global, home") didn't contain its visible text, which read "OPTENZAGLOBAL". Fixed by giving the wordmark real words in CSS capitals and dropping the `aria-label`.
>   - Keyboard walk-through of every route: the skip link comes first, every stop has a visible focus ring and is on screen, none is hidden under the header (Tab or Shift+Tab), and focus reaches the footer.
>   - **Not done:** a screen-reader pass with NVDA. That needs a person listening; recommended before launch.
> - **Links:** 483 links, 37 distinct internal targets, all 200, and every `#anchor` exists. The 6 external links work; California's legislature site returns 403 to scripts but opens in a browser.
> - **Screenshots:** every route at the 7 widths, reviewed as contact sheets.
> - **Spelling:**
>   - Checked with cspell (en-GB): only names, country names and trade terms were flagged.
>   - A separate scan for American spellings found only "Authorized", the agreed exception.
>   - Fixed: "An authorised channel" sat directly above "an Authorized Channel Partner" on home and read as a typo. Both that line and the Certifications footnote now use the fixed statement's spelling.
> - **Claims audit:** in `CLAIMS-AUDIT.md`, awaiting Sagar's sign-off. One recommendation: the supplied definition ("…ocean-safe materials can match the durability…") is the only text that claims more than the sources support.
> - **Full regression** of Phases 1–7: clean.

### Phase 9: Production readiness and handover
- **Objective:** go live properly.
- **Work:**
  - Final domain and DNS (D10).
  - Switch from `noindex` to indexable only when approved.
  - Search Console setup (D18 if analytics).
  - 404 page; favicon set; README run/build/deploy steps; a "how to add a catalogue" guide; update `projects.md`.
  - **Commit and deploy only when Sagar asks.**
- **Acceptance:** a live site on the confirmed domain; the handover docs let someone add Catalogue 02 without help; all D-items are resolved or knowingly deferred.

**Effort estimate (rough, for planning):** Phases 1–9 take about 9–13 working sessions. Phases 2, 3 and 7 are the largest. Most of the uncertainty is in waiting for D-items, not in the build.

## 18. Overall acceptance criteria

The site is done when:
1. The brand line and "Authorized Channel Partner of Zerocircle" are prominent and exactly worded.
2. Nowhere does it state or imply that Optenza makes Zerocircle products or owns their technology or certifications.
3. Every product fact traces to the catalogue or to a confirmed source. Flagged data is hidden.
4. Every certification shows its issuer and scope. No logos appear unless permitted.
5. No invented facts appear: contacts, numbers, markets, clients or dates.
6. A buyer can go from the home page to a specific product's details and a pre-filled enquiry in three clicks or fewer.
7. Catalogue 02 can be added through data and images alone.
8. The performance budgets and WCAG 2.2 AA targets are met and measured.
9. Every route is pre-rendered, indexable when approved, and has correct metadata.
10. Sagar has approved the copy register.

---

## 19. Proposed direction, in brief

> **A calm, editorial "material sample book" for an export house.** The look is warm ivory paper, deep forest and graphite type, with sea-glass and kraft as accents. An editorial serif sits beside a precise sans, and spec-sheet tables and numbered catalogues give it a library feel. The story runs from the brand promise, through the plastic you don't see and nature's own engineering, to the Zerocircle partnership. It then covers the range, its uses, claims you can check, and an enquiry.
>
> The motion is quiet and purposeful: a coating line drawn across sections, a layer diagram that assembles, image reveals, and a white/kraft toggle. Every page is pre-rendered and static, with three runtime dependencies and no trackers. Catalogues are data, so the house can grow.
