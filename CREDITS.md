# Credits and permissions

## Fonts

| Font | Licence | Source |
|---|---|---|
| Newsreader (Production Type) | SIL Open Font License 1.1 (`public/fonts/OFL-newsreader.txt`) | `@fontsource-variable/newsreader` 5.3.1 |
| Hanken Grotesk (Hanken Design Co.) | SIL Open Font License 1.1 (`public/fonts/OFL-hanken-grotesk.txt`) | `@fontsource-variable/hanken-grotesk` 5.3.1 |

## Images

Product and material photos are **Zerocircle's**: most from its *Product Catalogue 2026* PDF, which Optenza Global received as a partner, and three from zerocircle.in (chosen by Sagar, 23 Dec 2026). They are used because Optenza is an Authorized Channel Partner of Zerocircle (Sagar's instruction, 23 Dec 2026). **Before launch:** get written confirmation that the partnership covers these photos on Optenza's website (WEBSITE-BLUEPRINT §15, D2). The site no longer credits them on the page: Sagar removed the per-photo captions and the footer credit on 29 Dec 2026, so the footer's partner statement is the only mention. This file stays the record of where each photo came from. No images are taken from any Instagram account. Website photos showing other companies' brands (case studies, co-branded packaging, event signage) are not used, so the site implies no relationship with them.

| File (`public/images/`) | Source | Shows | Used on |
|---|---|---|---|
| `zc-cover-*` | p.1 (cover) | Kraft tray with berries, outdoors | Home hero, catalogue card |
| `public/og/*.jpg` | the photos above | Share images we composed (our layout and text beside one of the photos above, no credit line since 29 Dec 2026) | Link previews |
| `zc-cover-wide-*` | p.1 (cover), 4:3 centre crop | Same photo, cropped by us for phones | Home hero on phones |
| `zc-box-stack-*` | zerocircle.in (home page) | White and kraft takeaway boxes stacked outdoors | Applications: Delivery & takeaway |
| `zc-polymer-pour-*` | zerocircle.in (home page) | Gloved hand pouring polymer granules | Home: material section |
| `zc-seaweed-polymer-*` | zerocircle.in (blog) | Dried seaweed beside polymer granules | About: partnership |
| `zc-coating-brush-*` | p.5 | Brush applying coating to a box blank | Catalogue page, material section |
| `cat-coated-food-boxes-*` | p.6 | Kraft food boxes with pastries | Category card and page |
| `cat-hamburger-boxes-*` | p.7 | White clamshell with burger | Category card and page |
| `cat-coated-trays-*` | p.8 | White trays with tacos | Category card and page |
| `cat-coated-trays-plus-*` | p.9 | White tray with dip compartment | Category card and page |
| `cat-coated-wrap-*` | p.10 | Kraft and white wrap rolled into cones | Category card and page |
| `cat-coated-paperboards-*` | p.11 | White and kraft board sheets | Category card and page |
| `gal-<category>-NN-*` | zerocircle.in product pages (read 29 Dec 2026) | 25 photos of trays, trays+, clamshells, paperboard and wrap | Category page gallery |
| `spec-<category>-*` | zerocircle.in product pages (read 29 Dec 2026) | One photo per category behind the specifications card | Category page, technical specifications |

**Branding removed (Sagar's instruction, 29 Dec 2026).** The packs in these photos carry the manufacturer's logo ("innovated by zerocircle", or the logo under "coated with seaweed"). We removed the logo and wordmark by retouching (inpainting the printed ink and restoring the paper grain); "coated with seaweed", "Plastic-Free" and the FSC and food-safe symbols were kept. Retouched: `cat-coated-food-boxes` (logo and slogan), `cat-coated-trays`, `cat-coated-trays-plus`, `zc-box-stack` (four marks), `zc-cover`, `zc-cover-wide`, and 15 of the gallery and spec photos. The unedited originals are kept locally in `assets-src/images/originals-branded/`. The written confirmation from the manufacturer (D2) should also cover editing its photos and showing them uncredited.

Not used: p.2 (granules) and p.3 (a bowl, which is not in the catalogue range and could imply it is offered). Source files are in `assets-src/images/` (git-ignored); alt text is in `assets-src/images/alt.json`.

**Our own artwork:** product line drawings (`ProductDrawing`), the layer diagram, the hero water-light shader (`WaterCaustics`) and the footer water surface (`WaterSurface`).

## Brand marks

- **Logo and favicon:** Optenza Global's own logo, supplied by Sagar on 23 Dec 2026 (`brand/optenza-logo.png`). The light version for dark backgrounds and the emblem favicons are made from it by `scripts/logo.mjs`, without redrawing.
- **Certification logos:** not used (decided 23 Dec 2026).
