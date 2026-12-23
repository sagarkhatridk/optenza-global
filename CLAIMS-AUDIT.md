# Claims audit (Phase 8)

Audited 23 December 2026 against the built site (16 pages), the Zerocircle *Product Catalogue 2026* PDF and CATALOGUE-ANALYSIS.md. **This needs Sagar's sign-off before launch** (WEBSITE-BLUEPRINT Phase 8 acceptance). Tick the last column, or write what should change.

## How it was checked
- **Catalogue values:** every product value on the site was compared with the PDF text by script. All 27 products match. The values flagged in CATALOGUE-ANALYSIS §6 are shown as "On request".
- **Quotes:** every quotation attributed to the catalogue (applications, certifications, PFAS) was checked word for word against its stated page. All of them match.
- **Rendered text:** the text of every page was scanned for risky terms (CO2, ocean, biodegrade, same performance, award, prize, SUPD, official, leading, first, guarantee, founded, clients, prices, MOQ, lead time). The results are listed below.
- **Regulation cards:** checked against primary sources in Phase 3, and the links were rechecked now. California's site returns 403 to automated checks; it opens in a browser.

## 1. Claims on the site, and their basis

| # | Claim (as shown) | Where | Basis | Status | Sign-off |
|---|---|---|---|---|---|
| 1 | "Optenza Global: Where Optimum Sustainability Meets Natural Potency." and "Authorized Channel Partner of Zerocircle" | Every page | Supplied by Optenza, word for word | OK. The partnership itself awaits written confirmation (D1) | ☐ |
| 2 | "As an Authorized Channel Partner for Zerocircle, we bring 100% plastic-free, PFAS-free, and home-compostable food packaging to international foodservice brands—proving that ocean-safe materials can match the durability of conventional packaging." | Home, Catalogue 01 | Supplied definition, kept word for word by decision (D15) | **Risk.** "ocean-safe" and "match the durability" have no support in the catalogue. "100% plastic-free" and "home-compostable" are stated without the scope the certificates give (home compostability is certified for "coated products, including seaweed-based coating"). This sentence makes the broadest claims on the site. | ☐ keep / ☐ shorten |
| 3 | "Rooted in India's rich coastal and botanical ecosystem, we are a global export house dedicated to replacing synthetic plastics and chemical additives…", the philosophy lines, "The name Optenza…" | Home, About | Supplied by Optenza, word for word | OK as Optenza's own statements | ☐ |
| 4 | Five certifications: TÜV Austria home compostability, WUR plastic-free, Intertek food contact, Intertek recyclability, FSC | Home, Catalogue 01, Certifications, Sustainability | Catalogue p.4, quoted word for word, with issuer, scope, caveat and what the catalogue does not state | OK. Each says "held by Zerocircle" and "details being confirmed". The evidence itself is still open (D9). | ☐ |
| 5 | "The catalogue shows the OK compost HOME mark, licence S2968." | Certifications | Catalogue p.4 (the mark printed in the PDF) | OK. The holder of S2968 is not stated, and the page says so. | ☐ |
| 6 | PFAS-free: "100% PFAS-free range" | Certifications, Sustainability | Catalogue p.3, quoted and attributed ("in Zerocircle's words") | OK as an attributed claim. No test report is named, and the page says so. | ☐ |
| 7 | Regulation cards: EU PPWR restricting PFAS in food-contact packaging from 12 August 2026; FDA: voluntary phase-out of grease-proofing PFAS; California AB 1200 (2023) and Colorado HB22-1345 | Home, Sustainability | Primary sources, linked on each card | OK, with "Summaries for orientation, not legal advice" | ☐ |
| 8 | Product names, sizes, units per carton, codes, finishes | Category pages | Catalogue pp.5–11, checked by script | OK. Board codes are hidden (C7); flagged sizes and units show "On request" | ☐ |
| 9 | Application quotes (cafés, bakeries, quick-service, delivery, snacks, converters) | Applications | Catalogue, quoted with page numbers | OK | ☐ |
| 10 | "Customisable for your needs" | Catalogue and category pages | Catalogue wording | OK. No customisation details beyond this. | ☐ |
| 11 | Privacy: no cookies, no trackers, no third-party requests; GitHub Pages logs IP addresses | Privacy | Tested in QA; GitHub's documentation (linked) | OK. Needs a legal review before launch. | ☐ |
| 12 | Photos | Site-wide | Zerocircle catalogue and website photos, credited | Allowed as authorised partner (Sagar, 23 Dec). Written confirmation still advised (D2). | ☐ |

## 2. Left out on purpose (confirmed absent from every page)

- **Said or shown:**
  - CO2 or carbon figures;
  - degradation times;
  - marine or "ocean" claims (other than claim 2 above);
  - "same performance" or any comparison with data we don't have.
- **Logos and recognitions:**
  - "SUPD Exempt" (no evidence of what it rests on);
  - certification logos and marks;
  - Zerocircle's recognition logos (UNIDO, the TOM FORD prize, MoEFCC).
- **Zerocircle's details:** its emails and social handles.
- **Data and range:**
  - "flexible packaging" (not in this catalogue's range);
  - board codes;
  - flagged dimensions.
- **Facts we don't have:**
  - prices, MOQs and lead times;
  - client names, numbers of countries and founding years;
  - contact details (D6).
- **Ownership:** no statement that Optenza makes, owns or certifies Zerocircle products. The Certifications page says the opposite: "Certifications are held by Zerocircle. Optenza Global is an Authorized Channel Partner of Zerocircle and does not manufacture these products."

## 3. Decisions for Sagar
1. **Claim 2 (the supplied definition).** Keep it word for word as decided, or shorten it to the sentences the catalogue supports. One option is to end after "international foodservice brands." That drops "ocean-safe" and "match the durability". *Recommendation:* shorten. This is the one place where the site claims more than its sources do, and it appears on the homepage.
2. **Sign off rows 1–12**, or note any changes.
