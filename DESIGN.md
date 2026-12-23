# Design system: Optenza Global

**Direction:** "Natural material, scientific precision", like a well-made material sample book. Warm uncoated-paper backgrounds, precise labels and hairline rules, an editorial serif paired with a clear sans. It is deliberately unlike Zerocircle's look (pale teal, light serif with italics) and unlike generic eco-green sites. Rationale: WEBSITE-BLUEPRINT §8.

Tokens live in `src/styles/index.css` (`@theme`). A live reference is at `/_styleguide` in `npm run dev`.

## Colour

**House palette from the logo (23 Dec 2026, Sagar's request).** Navy and gold are sampled from the supplied logo (about #0A2446 and #C98A10), on the same warm sand backgrounds, with kraft kept for the real paper finish. The token names `forest` and `seaglass` are kept from the first palette, so no component had to change; rename them (`navy`, `gold`) once the palette is final. The previous palette was forest #1E3A2F, graphite #1C211F, muted #4F5853, sea-glass #8DB3A8 / #2F5E57.

**Catalogue accents.** Each catalogue sets `accent: { color, deep }` in its data. `accentStyle()` overrides `seaglass`/`seaglass-deep` on that catalogue's pages and cards, so Catalogue 01 shows sea-glass (seaweed) while house pages show gold. `npm run check:data` requires `deep` ≥ 4.5:1 on ivory and paper, and `color` ≥ 4.5:1 on the navy band. Suggested accents for planned catalogues: spirulina `#7cc0bd` / `#1d5f66`, natural preservatives `#d6a65a` / `#7a5418` (measured against the old palette; re-run `check:data` when added).

**Water.** The hero water and footer waves stay blue whatever the accent: `--water-shallow`, `--water-deep`, `--hero-a/b/c`, `--color-wave-haze`, `--color-wave-mid` in index.css. The effects and line drawings read these and the tokens, never fixed values.

| Token | Hex | Role |
|---|---|---|
| `ivory` | #F4F0E6 | Page background |
| `paper` | #FBF9F4 | Cards, panels |
| `graphite` | #121A26 | Navy-black: body text; footer background |
| `muted` | #4B5566 | Secondary text, leads |
| `forest` | #0B2545 | **Logo navy**: headings, primary buttons, dark bands |
| `forest-hover` | #163A66 | Primary button hover |
| `seaglass` | #D9A43A | **Logo gold**: house accent; text only on navy or graphite |
| `seaglass-deep` | #8A5D0C | Deep gold: accent labels and small accent text on light |
| `kraft` | #BF9A68 | Kraft swatch, rules; never text |
| `kraft-deep` | #7A5A2E | Kraft-toned label text (added in Phase 1) |
| `line` / `line-strong` | graphite at 16% / 32% | Hairlines, borders |

**Measured contrast** (`npm run contrast`, WCAG 2.x formula, 23 Dec 2026):

| Foreground | Background | Use | Ratio | Needed | Result |
|---|---|---|---|---|---|
| graphite | ivory | body text | 15.36:1 | 4.5:1 | pass |
| graphite | paper | body text on cards | 16.61:1 | 4.5:1 | pass |
| muted | ivory | secondary text | 6.61:1 | 4.5:1 | pass |
| muted | paper | secondary text on cards | 7.15:1 | 4.5:1 | pass |
| forest (navy) | ivory | headings, buttons | 13.52:1 | 4.5:1 | pass |
| seaglass-deep (deep gold) | ivory | small accent text | 5.05:1 | 4.5:1 | pass |
| seaglass-deep (deep gold) | paper | accent text on cards | 5.47:1 | 4.5:1 | pass |
| kraft-deep | ivory | kraft label text | 5.54:1 | 4.5:1 | pass |
| ivory | forest (navy) | text on dark bands | 13.52:1 | 4.5:1 | pass |
| ivory | graphite | text on graphite | 15.36:1 | 4.5:1 | pass |
| seaglass (gold) | forest (navy) | labels on dark | 6.83:1 | 4.5:1 | pass |
| seaglass (gold) | graphite | labels / focus on dark | 7.76:1 | 3:1 | pass |
| forest (navy) | paper | focus ring on light | 14.62:1 | 3:1 | pass |
| Catalogue 01 sea-glass | navy band | catalogue labels on dark | 6.70:1 | 4.5:1 | pass |
| seaglass (gold) | ivory | decoration only | 1.98:1 | — | never text |
| kraft | ivory | decoration only | 2.30:1 | — | never text |

Text at reduced opacity on dark backgrounds (e.g. `text-ivory/75` in the footer) is not in this table. Phase 8's axe audit checks it on the rendered pages.

## Type

| Role | Family | File | Size |
|---|---|---|---|
| Display (H1–H3, catalogue numerals) | **Newsreader**, variable weight 200–800, regular + italic | `newsreader-latin-wght-normal.woff2` (+ italic, loaded only when used) | 58 KB (+ 64 KB) |
| Text and UI | **Hanken Grotesk**, variable weight 100–900 | `hanken-grotesk-latin-wght-normal.woff2` | 35 KB |

- Both fonts are SIL OFL, self-hosted and Latin-subset, and declared in `index.html` with `font-display: swap`. The two regular files are preloaded: **93 KB** in total, inside the 120 KB budget.
- **Changed from the plan:** Newsreader's *optical-size* file is 132 KB, so the weight-only file is used instead. Display sizes still look right because the headings use the regular weight at large sizes.
- **Latin subset caveat:** the arrow "→" (U+2192) isn't in the subset. Use the `<Icon name="arrowRight">` SVG instead.

| Token | Size (360 → 1440 px) | Use |
|---|---|---|
| `text-display-xl` | 2.6 → 5.75 rem | Home hero H1 |
| `text-display-l` | 2.1 → 4 rem | Page H1 |
| `text-display-m` | 1.7 → 2.75 rem | Section H2 |
| `text-display-s` | 1.35 → 1.75 rem | H3, footer promise |
| `text-lead` | 1.075 → 1.3 rem | Intro paragraphs |
| `.label` | 0.75 rem, uppercase, tracking 0.14em, weight 600 | Eyebrows, column headings |

## Space, layout, motion

- **Page width:** `max-w-page` (84 rem). Side padding: `.page-x`, fluid from 1.25 rem to 3 rem.
- **Prose width:** `max-w-prose` (40 rem).
- **Easing:** `ease-soft` = `cubic-bezier(.2,.7,.1,1)`. Durations: 200 ms for UI and 300–400 ms for the menu. The scroll-story motion system arrives in Phase 7 (WEBSITE-BLUEPRINT §11).
- **Reduced motion:** a global rule turns every animation and transition into an instant change.

## Components (Phase 1)

| Component | Notes |
|---|---|
| `Header` | Sticky, ivory with a hairline. Desktop nav from 1024 px with an `aria-current` underline. "Enquire" button from 640 px. |
| `MobileMenu` | A native modal `<dialog>`: the browser traps focus, makes the page inert and handles Escape. It closes *before* navigating so focus can move to the new H1. |
| `Footer` | Graphite, so it stays distinct from forest bands. Shows contact details only when `site.contact` has them; otherwise links to the enquiry form. |
| `RouteEffects` | On client navigation: updates title, description, canonical and OG tags, scrolls, and focuses the H1 (`data-route-focus`). |
| `Button` | Variants `primary`, `secondary`, `light`, `ghostLight`; at least 44 px tall; optional arrow. |
| `Wordmark` | Optenza's logo (`brand/optenza-logo.png` → `npm run logo`). `tone="dark"` is the original navy and gold for light backgrounds; `tone="light"` turns the navy ivory for the footer and menu. 36 px tall on phones, 44 px from `md`. The favicon is the G-and-ring emblem. |
| `Picture` | AVIF/WebP `<picture>` from the image manifest, with explicit dimensions; lazy unless `priority`. |
| `primitives` | `Container`, `Label`, `Rule`, `Chip`, `Swatch` (always labelled with text), `PageIntro`. |
