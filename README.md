# Optenza Global website

Corporate and product-discovery website for **Optenza Global**, an export house rooted in India and Authorized Channel Partner of Zerocircle.

**Status:** Phase 1 (foundation and design system) built 23 Dec 2026. The plan is in `WEBSITE-BLUEPRINT.md`. The site is not committed or deployed; that happens only when Sagar asks.

## Planning documents

| File | Contents |
|---|---|
| `WEBSITE-BLUEPRINT.md` | Strategy, sitemap, architecture, phases, open decisions (§15) |
| `CATALOGUE-ANALYSIS.md` | Zerocircle catalogue: products, specs, claims, data conflicts |
| `MARKET-RESEARCH.md` | Reference and competitor research, sources |
| `CONTENT-STRATEGY.md` | Messaging, draft copy, SEO metadata |
| `DESIGN.md` | Design tokens, type, measured contrast, component notes |
| `CREDITS.md` | Fonts and (later) image sources and permissions |
| `CLAIMS-AUDIT.md` | Every claim on the site with its source and status, for Sagar's sign-off |

## Stack

React 19 · Vite 7 · React Router 7 · Tailwind CSS 4 (`@tailwindcss/vite`), in JavaScript/JSX.

- **Runtime dependencies:** `react`, `react-dom` and `react-router` only.
- **Fonts:** self-hosted in `public/fonts/` and declared in `index.html`.
- **Why not Vite 8 / React Router 8:** they are newer majors with breaking changes and nothing here needs them. Upgrade deliberately, not by accident.

## Commands

```bash
npm install
npm run dev        # dev server; the design-system page is at /_styleguide (dev only)
npm run build      # client build + SSR build + pre-render of every route into dist/
npm run logo       # regenerate logo files and favicons from brand/optenza-logo.png
npm run og         # regenerate share images (public/og) from page data and photos
npm run preview    # serve dist/ like GitHub Pages (per-route index.html, real 404) at http://localhost:4318
npm run images     # assets-src/images/* → public/images/*.avif|webp + src/assets/images/manifest.json
npm run contrast   # print WCAG contrast for every palette pair; fails if one is below its minimum
npm run check:data # validate catalogue data and print every value with its PDF page; fails on a broken rule
```

Use `npm run preview`, not `vite preview`. Vite's preview answers every unknown URL with the home page, which causes false hydration errors on every other route.

## How it is built

- **Pages are data.** `src/data/pages.js` lists every route with its title and description. The router, the pre-renderer and the client-side `<head>` updater (`RouteEffects`) all read it.
- **Lazy pages.** Each route record in `pages.js` names its `component` (a file in `src/pages`). In the browser, `App.jsx` loads each page as its own chunk. The server renderer (`entry-server.jsx`) imports the pages eagerly instead: a lazy page would suspend and come out as a hidden segment, empty without JavaScript, and `prerender.mjs` fails the build if that happens. Each page gets a `modulepreload` link for its chunk, read from Vite's manifest, which is then deleted from `dist`. The Suspense boundary in `Layout` keeps the pre-rendered HTML during hydration.
- **Copy.** Supplied brand texts live in `src/data/brand.js` (word for word), and regulation lines with their sources in `src/data/regulations.js`. The status of every home-page line is in `COPY-REGISTER.md`.
- **Pre-rendering.** `scripts/prerender.mjs` renders each route with `src/entry-server.jsx` and writes `dist/<route>/index.html`, plus `dist/404.html` and `robots.txt`. Each page gets its own title, description, canonical and Open Graph tags. `src/main.jsx` hydrates that HTML. Content is readable with JavaScript off.
- **Preview vs. live.** `src/data/site.js` → `indexable: false` adds `noindex, nofollow` to every page and leaves out the sitemap. Set it to `true` only when Sagar approves going live (Phase 9). `site.url` drives the canonical URLs.
- **Facts.** Business facts live in `src/data/site.js`. Unconfirmed values are `null`, and components show neutral text in their place (never "TODO").
- **Enquiries.** The form (`components/enquiry/EnquiryForm.jsx`) only talks to `src/lib/enquiry.js`. With `site.contact.email` null the form validates but sends nothing and says so ("closed" mode; without JavaScript the submit button stays disabled so nothing can leave the page). Setting `site.contact.email` switches it to "mailto" mode: the visitor's email app opens with the enquiry filled in, and Contact and Privacy update their wording to match. A form service or serverless endpoint needs decision D5 and a Privacy update first. Links into the form use `enquiryHref()` (`?interest=<catalogue>/<category>/<product>`), which pre-selects the product.
- **Base path.** Never hard-code it. Use `import.meta.env.BASE_URL` in code and `%BASE_URL%` in `index.html` (playbook rule).
- **Images.** Put source photos in `assets-src/images/` (git-ignored), run `npm run images`, then use `<Picture image={image('name')} />` (`src/lib/images.js`). Category photos are found by name: `cat-<category id>`. Record every source in `CREDITS.md`. The current photos are Zerocircle's catalogue photos, used as Optenza is an authorised partner (see CREDITS.md).
- **Water effects.** `components/effects/WaterCaustics.jsx` (WebGL, home hero) and `WaterSurface.jsx` (Canvas 2D, footer). Both pause off screen, respect reduced motion and degrade to CSS. The hero shader starts only after `load` and an idle callback, and compiles without blocking the main thread (`KHR_parallel_shader_compile`).
- **Motion.** CSS only, in the motion block of `src/index.css`. It uses scroll-driven animations (`animation-timeline: view()`) and sits inside `prefers-reduced-motion: no-preference` and `@supports`, so reduced motion and older browsers get a static, fully visible page. Mark elements with these attributes and classes:
  - `data-reveal`: a short rise. It is transform only and never fades, so text is never partly transparent (colour contrast).
  - `data-reveal="image"`: a clip and scale reveal.
  - `data-rule`: a line drawn along a section's top edge.
  - `data-parallax`: on a figure, a small image drift.
  - `.layer-*`: classes on the layer diagram.
  - `.hero-word` and `.hero-media`: the home hero.
  - `Layout` fades the page in after client-side navigation, never on first load (`.page-enter`).
  - `Header` sets `data-overlay` (transparent over the home hero), `data-scrolled` and `data-hidden`. The header hides on scroll down and returns on scroll up or when anything inside it takes focus.
- **Hero image.** `<Picture small={image('…')} smallSizes="…">` adds a separate crop for phones (`media="(max-width: 767px)"`). `prerender.mjs` turns the `fetchPriority="high"` picture into AVIF `<link rel="preload">` tags, one per media query.
- **SEO.** `prerender.mjs` writes each page's title, description, canonical, Open Graph and Twitter tags, and JSON-LD from `src/lib/structuredData.js`. Share images live in `public/og/`. Run `npm run og` after changing titles, catalogues or photos, then build. It renders with the installed Chrome or Edge through `playwright-core`, and the build fails if a page has no share image.
- **Preview server.** `scripts/serve.mjs` gzips text files the way GitHub Pages does, so Lighthouse runs against it are realistic.

## Deploy (only when asked)

`.github/workflows/deploy.yml` is the playbook workflow without the `cp index.html 404.html` step, because the pre-render writes a real `404.html`. The planned preview URL is `https://optenza-global.actoelevate.com`, served `noindex`. See `actoelevate-playbook/deploy.md`.

## Folder map

```
brand/          optenza-logo.png (master logo supplied by Optenza; keep in git)
scripts/        prerender.mjs, serve.mjs, images.mjs, og.mjs, logo.mjs, contrast.mjs, check-catalogue.mjs
src/data/       site.js (facts), brand.js (supplied texts), regulations.js (sourced), pages.js (routes + metadata), applications.js, certifications.js (quoted, scoped), countries.js (ISO list, generated once),
                catalogues/ (index.js registry + one folder per catalogue, e.g. zerocircle/catalogue.js)
src/lib/        format.js (sizes, units, "On request", enquiry links), images.js (photo lookup), enquiry.js (form options, validation, submit adapter)
src/components/ layout/ (Header, MobileMenu, Footer, Layout, RouteEffects) · ui/ (Button, Icon, Picture, Wordmark, primitives) · effects/ (WaterCaustics, WaterSurface)
                catalogue/ (ProductDrawing, ProductTable, Cards, Breadcrumbs) · sections/ (CertificationList, EnquiryCta, LayerDiagram, NameIdeals, RegulationList) · enquiry/ (EnquiryForm)
src/pages/      Home, About, Applications, Sustainability, Certifications, Contact, Privacy, CataloguesIndex, Catalogue, Category, NotFound, Styleguide (dev only)
src/styles/     index.css: Tailwind v4 @theme tokens
public/fonts/   Newsreader + Hanken Grotesk woff2 (Latin subset) and their OFL licences
```
