# Copy register: home page

Every line of visible copy on the home page, with its origin and status. Update it whenever copy changes.

**Status key**
- **Supplied**: Optenza Global's own text from the brief, used word for word. No approval needed; do not edit.
- **Catalogue**: wording or data from the Zerocircle 2026 catalogue (page given). Computed values are marked.
- **Sourced**: a factual statement checked against the primary source on 23 Dec 2026 (see `src/data/regulations.js`).
- **Draft**: our wording from CONTENT-STRATEGY §4. **Needs Sagar's approval** before the site goes live.

| # | Section | Line | Origin | Status |
|---|---|---|---|---|
| 1 | Hero | "Optenza Global · Export house · India" | CONTENT-STRATEGY §4 | Draft |
| 2 | Hero | H1 "Where Optimum Sustainability Meets Natural Potency." | Brand line | Supplied |
| 3 | Hero | "We connect international businesses with high-performance materials and packaging made by nature, not by plastic." | Paraphrase of the supplied philosophy | Draft |
| 4 | Hero | Buttons "Explore Catalogue 01" · "Send an enquiry" | | Draft |
| 5 | Partner band | "Authorized Channel Partner of Zerocircle" | Fixed statement | Supplied |
| 6 | Partner band | "Zerocircle develops plastic-free materials from seaweed and other natural polymers. We bring their food packaging range to international buyers." | Describes Zerocircle and the partnership scope; depends on **D1** (partner proof and territory) | Draft |
| 7 | The name | "Two ideals, one name." | | Draft |
| 8 | The name | "The name Optenza is born from two powerful ideals:" · "Optimum — the highest standard of ecological balance." · "Potenza — the innate strength of nature." | Brief | Supplied |
| 9 | The name | "At Optenza Global, we believe businesses shouldn't have to choose between high-performance materials and a healthy planet." | Brief | Supplied |
| 10 | Problem | "The plastic you don't see." | | Draft |
| 11 | Problem | "Paper food packaging often gets its grease and moisture resistance from a thin plastic layer or from PFAS chemistry. Rules on PFAS in food packaging are tightening." | General statement. The CONTENT-STRATEGY draft said "Most…" and "both are now restricted by regulation"; both were cut because no source supports them. | Draft |
| 12 | Problem | EU card: PPWR restricts PFAS in food-contact packaging since 12 Aug 2026 | European Commission | Sourced |
| 13 | Problem | US card: FDA reports PFAS grease-proofing substances no longer sold, after a voluntary phase-out | FDA. Not a ban; don't reword it as one. | Sourced |
| 14 | Problem | US states card: California (AB 1200, 2023, plant-fibre packaging) and Colorado (HB22-1345, 2024) | State legislatures | Sourced |
| 15 | Problem | "Summaries for orientation, not legal advice. Check the rules that apply in your market." | | Draft |
| 16 | Problem | "How a seaweed-based coating changes this" | | Draft |
| 17 | Material | "Nature's own engineering." | Phrase from the supplied text | Draft (heading) |
| 18 | Material | "Zerocircle replaces plastic linings with a coating made from seaweed and other natural polymers…" | Catalogue material description, also used on the catalogue page | Catalogue |
| 19 | Material | Chips: Oil & grease resistance · Moisture resistance · Heat resistance · PFAS-free | Line 18; no numbers until Zerocircle confirms specs (D13) | Catalogue |
| 20 | Material | Legend "Seaweed-based coating: … in place of a plastic lining." · "Paper or paperboard: the base the coating is applied to." · "Illustration, not to scale." | Restates line 18 | Draft |
| 21 | Catalogue | "Catalogue 01 · Zerocircle" · "Seaweed-Powered Packaging" | Catalogue | Catalogue |
| 22 | Catalogue | The first-offering definition ("As an Authorized Channel Partner for Zerocircle, we bring 100% plastic-free…") | Brief. Kept at Sagar's choice. CONTENT-STRATEGY §1.4 notes that "PFAS-free", "ocean-safe" and "match the durability" have no third-party evidence in the catalogue. | Supplied |
| 23 | Catalogue | "6 categories · 27 products · White & kraft", category names, leads and counts | Catalogue pp.5–11; counts computed | Catalogue |
| 24 | Applications | "Made for the pace of foodservice." | | Draft |
| 25 | Applications | Six application names and their "From the range" category links | Catalogue wording (evidence in `applications.js`); links computed from each category's "Made for" | Catalogue |
| 26 | Certifications | "Claims you can check." · "Zerocircle's materials carry third-party certifications. Each one covers a specific material or product, and we show you which." | | Draft |
| 27 | Certifications | Five rows: claim, issuer, "Applies to", meaning | Catalogue p.4; certificates not yet seen (**D9**) | Catalogue |
| 28 | Why Optenza | "Why source through Optenza Global." | | Draft |
| 29 | Why Optenza | "An authorized channel: Optenza Global is an Authorized Channel Partner of Zerocircle." | Fixed statement; depends on **D1**. Spelt with z to match the fixed statement beneath it (Phase 8 spelling check: "authorised" directly above "Authorized" read as a typo) | Supplied (statement) |
| 30 | Why Optenza | "One point of contact: For questions on the range, finishes and customisation." | A service promise; **confirm it is true** | Draft |
| 31 | Why Optenza | "White and kraft: All 6 categories in the catalogue come in both finishes." | Computed from the data. The line disappears if any category loses a finish. | Catalogue |
| 32 | Why Optenza | "Customisable: Customisable for your needs, as the catalogue puts it. Tell us what you need." | Catalogue wording; scope unconfirmed (D8) | Catalogue + Draft |
| 33 | Global | "Rooted in India. Built for global trade." | | Draft |
| 34 | Global | "Rooted in India's rich coastal and botanical ecosystem, we are a global export house…" | Brief | Supplied |
| 35 | Enquiry | "Tell us what you pack." · "Share your product, quantities and destination. We'll come back with options from the range." · buttons | Implies a reply process; depends on **D5/D6** | Draft |

**Not on the page, by design:** no countries, markets, MOQ, lead times, samples, prices, founders, dates or numbers that aren't in the catalogue (CONTENT-STRATEGY §4, item 9).

---

# Copy register: About page (`/about`)

Supplied sentences were diff-checked against the brief on 23 Dec 2026: all 7 appear word for word.

| # | Section | Line | Origin | Status |
|---|---|---|---|---|
| A1 | Opening | H1 "Optenza Global: Where Optimum Sustainability Meets Natural Potency." | Brand line, full form | Supplied |
| A2 | The name | "The name Optenza is born from two powerful ideals:" · Optimum — … · Potenza — … | Brief | Supplied |
| A3 | Belief | "At Optenza Global, we believe businesses shouldn't have to choose…" | Brief | Supplied |
| A4 | Who we are | Heading "An export house rooted in India." | Restates A5 | Draft |
| A5 | Who we are | "Rooted in India's rich coastal and botanical ecosystem, we are a global export house…" | Brief | Supplied |
| A6 | What we do | Heading "Better alternatives, derived from nature." | Phrase from A7 | Draft |
| A7 | What we do | "Optenza Global connects businesses with sustainable, high-performance materials and packaging solutions." · "Our focus is on helping international businesses move away from…" | Brief ("Core business philosophy") | Supplied |
| A8 | How we work | "With the partners who make the materials." · "We work with partners who develop the materials and make the products. Our role is to bring their ranges to international buyers and to answer your questions about them." | CONTENT-STRATEGY §5.6, with "coordinating supply" removed because it is unconfirmed (D11) | Draft, **confirm** |
| A9 | Partnership | "Our first partner" · H2 "Authorized Channel Partner of Zerocircle" | Fixed statement; "first" implies more partners may follow (D17) | Supplied + Draft |
| A10 | Partnership | "Zerocircle develops plastic-free materials from seaweed and other natural polymers, and coated paper packaging made with them. Optenza Global brings Zerocircle's food packaging range to international buyers." | Catalogue pp.2–3; the scope of the partnership depends on **D1** | Draft |
| A11 | Partnership | Zerocircle column: develops the materials and coating · offers the ZC Nativ range in white and kraft · holds the certifications for its materials | Catalogue pp.2–5, 4 | Catalogue |
| A12 | Partnership | Optenza column: introduces the range to international buyers · answers enquiries about products, finishes and customisation · shows which certification covers what, on this site | Service statements; **confirm** (D1, D11) | Draft |
| A13 | Partnership | "Zerocircle's website ↗" · "The materials, products and certifications described here are Zerocircle's. Zerocircle and ZC Nativ product names are trademarks of their owner." | Ownership wording per CONTENT-STRATEGY §2 | Draft |
| A14 | Approach | "Three principles." · Nature first · Performance without compromise · Claims with evidence, each with one line | CONTENT-STRATEGY §5.8 | Draft |
| A15 | CTA | "Work with us" · "Tell us what you pack." · "Browse Catalogue 01" | | Draft |

## Applications (/applications) and product panels (Phase 5)

| # | Where | Text | Basis | Status |
|---|---|---|---|---|
| P1 | Applications intro | Label "Applications" · H1 "Made for the pace of foodservice." · "Where each part of Catalogue 01 fits, in the words of the Zerocircle catalogue." | Same heading as home line for the Applications section | Draft |
| P2 | Six sections | Names: Cafés & bakeries · Quick-service restaurants · Delivery & takeaway · Snacks, sides & dips · Wraps & handhelds · Packaging converters | Our grouping of the catalogue's own uses (`applications.js`) | Draft |
| P3 | Six sections | Two quotes each, with "Zerocircle catalogue, page N" | Catalogue pp.5–12, word for word (12 quotes, checked) | Catalogue |
| P4 | Six sections | "From the range" · category links with product counts · "Enquire for {application}" | Computed from data | Draft |
| P5 | Closing CTA | "Not sure what fits?" · "Tell us what you serve and how it travels. We'll suggest options from the range." | Implies a reply process; depends on **D5/D6** | Draft |
| P6 | Product panel | "Details" / "Hide" · "Show finish" White/Kraft · "Line drawing, not a photo. Proportions follow the listed size where known." · "Size (outer)", "Code, white/kraft", "Source: Zerocircle catalogue 2026, page N" | Data labels | Draft |
| P7 | Product panel | "Some details for this product are being confirmed with Zerocircle. Ask us for the current specification." (only on products with held-back values) | Data flags; depends on **D8** | Draft, **confirm** |
| P8 | Product panel | "Enquire about this product" · "Link to this product" | | Draft |

**Not added:** a "Hospitality & catering" section (D16: kept within the catalogue's "busy service environments" wording).

## Sustainability, Certifications, Contact, Privacy (Phase 6)

| # | Where | Text | Basis | Status |
|---|---|---|---|---|
| S1 | Sustainability intro | H1 "Nature's own engineering." · "Why plastic linings and PFAS are being replaced in food packaging, how a seaweed-based coating does the same job, and what happens after use." | CONTENT-STRATEGY §9 | Draft |
| S2 | Problem | "The plastic you don't see." (as on Home) · catalogue p.2 quote · "Rules on PFAS in food packaging are tightening in major markets:" + regulation cards | Catalogue + sourced | Catalogue / Sourced |
| S3 | Natural polymers | "Materials made by living things." · "Polymers are long chains of repeating molecules. Plastics are polymers made from fossil fuels. Natural polymers are made by plants, algae and other living things: cellulose in wood fibre and starch in plants are familiar examples, and seaweed is another rich source." · p.2 quote | General definition (ours) | Draft |
| S4 | The coating | "A seaweed-based layer, in place of plastic." · catalogue material text · chips · layer diagram caption | Catalogue | Catalogue |
| S5 | PFAS | "PFAS-free, in Zerocircle's words." · two p.3 quotes · "Zerocircle's own statement. The catalogue names no test report." | Catalogue | Catalogue |
| S6 | After use | "Two ways back, each with its scope." · TÜV and Intertek cards with "Composting conditions vary. Check local guidance." / "Acceptance depends on local collection." | Catalogue p.4 + CONTENT-STRATEGY §9 | Catalogue |
| S7 | CTA | "Ask about the material." · "Questions about coatings, finishes or end of life for your market? Tell us what you pack." | | Draft |
| C1 | Certifications intro | H1 "Certifications and verification." · "Zerocircle's materials carry third-party certifications. Each card shows who issued it, what it applies to, and what the catalogue does not say, so you know exactly what is covered." | CONTENT-STRATEGY §9 | Draft |
| C2 | Cards | Issued by · Applies to · In the catalogue (p.4 sentence) · Good to know · Not stated · Evidence: "Certificate details are being confirmed with Zerocircle." | CATALOGUE-ANALYSIS §5; depends on **D9** | Catalogue + Draft, **confirm** |
| C3 | Own claims | "Claims without a named certifier." · PFAS-free (p.3) | Catalogue | Catalogue |
| C4 | Footnote | "Certifications are held by Zerocircle. Optenza Global is an Authorized Channel Partner of Zerocircle and does not manufacture these products. Certification marks are not shown on this site." (Phase 8: now uses the fixed statement word for word) | CONTENT-STRATEGY §9 | Draft |
| C5 | CTA | "Need the certificate details?" · "Tell us which certification and market you need it for." | Implies Optenza can supply details; depends on **D9** | Draft, **confirm** |
| E1 | Contact intro | "Tell us what you pack." · "Share your product, quantities and destination, and we'll come back with options from the range." | As home line 35; depends on **D5/D6** | Draft |
| E2 | Form | Labels, hints, error messages, "Enquiries through this form open soon. Until then, nothing you enter here is sent." · result messages | §7 | Draft |
| E3 | What happens next | "1. We read your enquiry and the products you picked." · "2. We reply by email with options from the range, and the questions we need answered." | Implies a process; no response time promised | Draft, **confirm** |
| E4 | Direct contact | "Direct contact details will be published here." | D6 | Draft |
| E5 | Consent | "I agree that Optenza Global may contact me about this enquiry. See the privacy notice." | §7 | Draft |
| PR1 | Privacy | Who we are · When you visit (no cookies, no trackers, GitHub Pages IP logging) · When you send an enquiry (per mode) · Your choices · "Last updated 23 December 2026" | Site behaviour, tested; GitHub docs | Draft, **needs legal review** |

**Left out on purpose:** team, founders, dates, offices, facilities (decided 23 Dec 2026); the 2023 TOM FORD Plastic Innovation Prize (D14, needs your approval); Zerocircle's published specs such as gsm, KIT and FDA/EU 10/2011 (D13, unclear which products they cover); a catalogue PDF download (D4; "Request the full catalogue" is an enquiry instead).
