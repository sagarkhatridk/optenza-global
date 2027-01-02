# SEO status and launch plan

Last checked 30 Dec 2026 on the `navy-gold` build. Measured with our own page audit, Lighthouse (mobile, Edge) and axe.

## Status, item by item

| Item | Status |
|---|---|
| sitemap.xml | Built on every build: 15 pages, final URLs with trailing slash. robots.txt names it only once the site is indexable. |
| robots.txt | Built. Allows everything, so crawlers can read the `noindex` tag while the site is a preview. |
| Canonical tags | On every page. Fixed 30 Dec: they now end in `/` (GitHub Pages redirects `/about` to `/about/`, and a canonical must not point at a redirect). Same fix for `og:url`, the sitemap and the schema URLs. |
| Meta titles | Unique on all 15 pages, 24–63 characters. Certifications and Enquire titles rewritten 30 Dec to name what buyers search for. |
| Meta descriptions | Unique on all 15 pages, 73–151 characters. Enquire description rewritten 30 Dec. |
| One H1 per page | Yes, on all 15 pages (the build fails if a page has no H1). |
| Heading hierarchy | No skipped levels on any page. |
| Image alt text | Every content image has alt text; decorative images have empty alt on purpose. |
| Schema markup | Organization on every page; WebSite on home; BreadcrumbList and ItemList on catalogue and category pages. No contact or address fields until supplied (D6). |
| Internal links | 10–17 internal links per page (nav, footer, cross-links between catalogue, categories, applications and sustainability). |
| Image compression | AVIF and WebP in five widths, lazy-loaded below the fold; the largest file a browser picks is about 140 KB. Two unused cover images retired 30 Dec. Hero film 1.7 MB desktop, 0.8 MB phone. |
| Core Web Vitals (lab) | Home: LCP 2.0 s (was 4.2 s before the 30 Dec poster preload), CLS 0. Inner pages: performance 96–100, LCP 0.8–1.3 s, CLS 0. Home blocking time varies 0.3–2 s between runs on this PC, mostly browser work outside our scripts. Real-user data appears in Search Console only after launch. |
| Mobile | No sideways overflow at 320, 360, 390, 768 or 1024 px on any page (a 320 px header overflow was fixed 30 Dec). Accessibility 100. |
| HTTPS | Enforced on GitHub Pages for both domains; http redirects to https. |
| URL slugs | Short, lowercase, hyphenated (`/products/seaweed-packaging/coated-trays/`). Since 2 Jan 2027 products live under `/products/`; `/products/`, `/catalogues/` and every old `/catalogues/...` address forward to the new page (redirect pages with noindex and a canonical). The Catalogues overview page was removed. |
| og:image | A 1200×630 share image per page (`npm run og`). |
| Search Console | Not done: needs the final domain, launch approval and Sagar's Google account (steps below). |
| Backlinks | Plan below; nothing can be done in code. |

## Target keywords (supplied by Sagar, 2 Jan 2027)

Placed in titles, descriptions, headings and body text only where the catalogue supports them. A dedicated page, `/canada/`, covers the Canada searches; category pages carry the product terms.

| Keyword | Where | How |
|---|---|---|
| seaweed coated food packaging Canada; seaweed packaging supplier Canada | `/canada/` title, H1, lead; home description | "for Canada" and "in Canada": positioning, not a claim of a Canadian base |
| algae based food packaging; seaweed barrier coating packaging | catalogue and Sustainability descriptions, `/canada/` material section | as stated: bio-based polymer derived from seaweed |
| bio based coated paperboard Canada | Coated Paperboards title and description, `/canada/` | stated spec |
| plastic free greaseproof paper Canada | Coated Wrap description, `/canada/` FAQ | "a plastic-free alternative to greaseproof paper": grease-resistant, not claimed as greaseproof-grade |
| compostable burger boxes wholesale Canada | Hamburger Boxes title ("Home-compostable") and description | TÜV Austria OK compost HOME only |
| PFAS free snack clamshells Canada | Trays+ title ("PFAS-free snack trays") | Trays+ are trays, not clamshells; PFAS-free is the manufacturer's own statement |
| eco friendly takeaway clamshell containers | Hamburger Boxes description | |
| biodegradable food boxes B2B Canada | `/canada/` FAQ only | not claimed: "biodegradable" is vague, the catalogue's claims are home compostable and recyclable |
| sustainable QSR packaging suppliers Canada | Applications title, `/canada/` | |
| fiber food trays grease resistant | Coated Trays title and description | spelt "fibre" (site is en-GB; Google matches both) |
| B2B sustainable packaging exporters; wholesale eco packaging distributors Canada | `/canada/` "Who we work with" | |
| CFIA compliant food packaging | `/canada/` FAQ only | not claimed: the catalogue states FDA and EU 10/2011; Canadian documents "to be confirmed" |
| BPI certified compostable packaging Canada | `/canada/` FAQ only | not claimed: no BPI certification stated |
| private label biodegradable packaging | `/canada/` FAQ ("private label") | printing compatibility as stated; terms per order |
| sustainable food packaging Toronto; eco friendly packaging suppliers Vancouver; wholesale compostable packaging Montreal | `/canada/` FAQ, once | no city pages: without an office or stock there they would be doorway pages, which Google penalises |

To turn a "not claimed" row into a claim, Optenza must supply the evidence first (BPI certificate, Canadian food-contact documents, a Canadian warehouse or partner). Keywords only help once the site is indexable (launch step 2).

## Launch steps (Phase 9, on Sagar's go-ahead)

1. Decide the final domain (D10) and set `site.url` in `src/data/site.js`. Canonicals, the sitemap, share images and schema all follow from it.
2. Set `site.indexable: true`. That removes `noindex` from every page and adds the sitemap line to robots.txt.
3. Merge `navy-gold` into `master` and push (deploys the live site). Delete the preview repo afterwards so the two copies don't compete.
4. Search Console: add a **Domain property** for the final domain and verify it with the DNS TXT record Google gives you (in Hostinger's DNS panel). That covers every subdomain and both http and https. If you prefer the HTML-tag method, put the code in `site.googleVerification` and rebuild.
5. In Search Console, submit `https://<domain>/sitemap.xml` and request indexing for the home page and the products page.
6. After two to four weeks, check the Pages report (indexed or not, and why) and Core Web Vitals (real-user data).

## Backlink strategy

Aim: a small number of relevant, genuine links from where packaging buyers and partners already look. No paid link schemes, link swaps or private blog networks: they break Google's spam policies and can get the site demoted.

**1. Partner and supplier links (highest value, easiest).**
- Ask Zerocircle to list Optenza Global, with a link, on their website as an authorised channel partner. It's relevant, from a strong site in the same niche, and true.
- Ask the same of any future catalogue partners (spirulina, natural preservatives) as they are added.

**2. Business and export directories (one-off setup).** Check eligibility and cost before signing up for any of them; only list facts that are confirmed (D6).
- Google Business Profile, if Optenza has a registered business address it is happy to show.
- Indian export bodies Optenza is a member of, or can join (for example FIEO or a relevant export promotion council), which usually list members with a website link.
- B2B marketplaces buyers search, such as IndiaMART, TradeIndia or Alibaba, with a link back to the matching catalogue page.
- Directories in target markets, such as Europages (Europe) or Thomasnet (USA), for the packaging category.

**3. Content others want to cite.**
- The Sustainability page already explains PFAS rules in the EU and US with primary sources. Keep it current (new rules, dates); up-to-date regulatory summaries are what trade blogs and buyers link to.
- Possible later additions: a plain guide to choosing plastic-free food packaging by use (cafés, delivery, bakery), and a page for each new catalogue.

**4. Industry presence.**
- Trade fairs Optenza exhibits at or visits list exhibitors with links; packaging and food-service trade press cover new suppliers and new materials. A press note when the site launches, and when each new catalogue arrives, gives them a reason to write.
- A LinkedIn company page and posts that link to the catalogue pages. Social links don't pass ranking value directly, but they bring buyers who may link later.

**5. Track it.** Search Console's Links report shows who links to the site. Review it every quarter, and ask any site that mentions Optenza without linking to add the link.
