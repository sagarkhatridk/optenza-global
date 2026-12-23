import { useEffect, useId, useState } from 'react'
import { useLocation } from 'react-router'
import { Swatch } from '../ui/primitives'
import Button from '../ui/Button'
import ProductDrawing from './ProductDrawing'
import { formatDimensions, formatUnits, enquiryHref, ON_REQUEST } from '../../lib/format'

// Products of one category, one responsive list for every screen size (a table-like grid from md up, stacked
// cards below), so each product has exactly one id and deep links work everywhere:
//   /catalogues/zerocircle/coated-trays#tray-series-9  → opens that product's panel and moves focus to it.
// Each row shows the catalogue data; "Details" opens a panel with a larger drawing, a white/kraft toggle, the size
// order, the code per finish (values already in the row are not repeated), the
// source page and an enquiry button. Without JavaScript the rows still show every value; panels stay closed.

function Skus({ skus }) {
  if (!skus) return <span className="text-muted">{ON_REQUEST}</span>
  return (
    <span className="font-mono text-[0.8rem] leading-relaxed text-graphite">
      {skus.white ? <span className="block">{skus.white}</span> : null}
      {skus.kraft ? <span className="block">{skus.kraft}</span> : null}
    </span>
  )
}

function Size({ p }) {
  if (p.format) return <span>{p.format}</span>
  return <span className={p.dimensions ? '' : 'text-muted'}>{formatDimensions(p.dimensions)}</span>
}

const Finishes = ({ p }) => (
  <span className="flex flex-wrap gap-x-4 gap-y-1">
    {p.finishes.map((f) => (
      <Swatch key={f} finish={f} />
    ))}
  </span>
)

/** A row cell: its label is visible on small screens and read by screen readers everywhere. */
function Cell({ label, className = '', children }) {
  return (
    <div className={`grid grid-cols-[7.5rem_1fr] gap-x-4 md:block ${className}`}>
      <dt className="text-sm text-muted md:sr-only">{label}</dt>
      <dd className="text-sm md:text-base">{children}</dd>
    </div>
  )
}

/** White/kraft toggle: a labelled radio group that recolours our own drawing. */
function FinishToggle({ name, value, onChange, finishes }) {
  return (
    <fieldset>
      <legend className="label mb-3 text-muted">Show finish</legend>
      <div className="inline-flex rounded-full border border-line-strong p-1">
        {finishes.map((f) => (
          <label
            key={f}
            className="cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors has-[:checked]:bg-forest has-[:checked]:text-ivory has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest"
          >
            <input type="radio" name={name} value={f} checked={value === f} onChange={() => onChange(f)} className="sr-only" />
            {f === 'kraft' ? 'Kraft' : 'White'}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Panel({ p, catalogueId, categoryId, catalogueName, id }) {
  const [finish, setFinish] = useState(p.finishes[0])
  const pending = (p.dataFlags ?? []).some((f) => ['C1', 'C2', 'C4', 'C5', 'C6', 'C7'].includes(f)) || !p.dimensions
  return (
    <div className="grid gap-8 border-t border-line bg-paper px-5 py-8 md:grid-cols-12 md:px-8">
      <div className="md:col-span-5">
        <div className="flex h-48 items-center justify-center rounded-lg bg-ivory p-6">
          <ProductDrawing shape={p.shape} dimensions={p.dimensions} finish={finish} className="h-full max-w-full" />
        </div>
        {p.finishes.length > 1 ? (
          <div className="mt-4">
            <FinishToggle name={`${id}-finish`} value={finish} onChange={setFinish} finishes={p.finishes} />
          </div>
        ) : null}
        <p className="mt-3 text-xs text-muted">Line drawing, not a photo. Proportions follow the listed size where known.</p>
      </div>
      <div className="md:col-span-7">
        <dl className="grid grid-cols-[9rem_1fr] gap-x-4 gap-y-3 text-sm">
          <dt className="text-muted">Size (outer)</dt>
          <dd>{p.format ? p.format : p.dimensions ? `${formatDimensions(p.dimensions)} (L × W × H)` : ON_REQUEST}</dd>
          {p.skus?.white ? (
            <>
              <dt className="text-muted">Code, white</dt>
              <dd className="font-mono text-[0.85rem]">{p.skus.white}</dd>
            </>
          ) : null}
          {p.skus?.kraft ? (
            <>
              <dt className="text-muted">Code, kraft</dt>
              <dd className="font-mono text-[0.85rem]">{p.skus.kraft}</dd>
            </>
          ) : null}
          {!p.skus ? (
            <>
              <dt className="text-muted">Codes</dt>
              <dd>{ON_REQUEST}</dd>
            </>
          ) : null}
          <dt className="text-muted">Source</dt>
          <dd>
            {catalogueName}, page {p.source}
          </dd>
        </dl>
        {pending ? (
          <p className="mt-5 max-w-prose text-sm text-muted">
            Some details for this product are being confirmed with Zerocircle. Ask us for the current specification.
          </p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button to={enquiryHref(catalogueId, categoryId, p.id)} arrow>
            Enquire about this product
          </Button>
          <a href={`#${p.id}`} className="link text-sm">
            Link to this product
          </a>
        </div>
      </div>
    </div>
  )
}

export default function ProductTable({ category, catalogue }) {
  const { products } = category
  const { hash } = useLocation()
  const uid = useId()
  const [open, setOpen] = useState(() => new Set())
  const [focusId, setFocusId] = useState(null)

  // Deep link: #<product id> opens that product's panel and moves focus to it (on load and on hash changes).
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (!products.some((p) => p.id === id)) return
    setOpen((s) => new Set(s).add(id))
    setFocusId(id)
  }, [hash, products])

  useEffect(() => {
    if (!focusId) return
    const el = document.getElementById(focusId)
    el?.scrollIntoView({ block: 'start' })
    el?.focus({ preventScroll: true })
    setFocusId(null)
  }, [focusId])

  const toggle = (id) =>
    setOpen((s) => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const cols = 'md:grid md:grid-cols-[6rem_minmax(0,2.2fr)_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1.3fr)_7.5rem] md:items-center md:gap-x-4'

  return (
    <div>
      {/* Column headings for the grid (md and up). Each cell also carries its own label for screen readers. */}
      <div aria-hidden="true" className={`label hidden border-b border-line-strong pb-3 text-muted ${cols}`}>
        <span />
        <span>Product</span>
        <span>Size (L × W × H)</span>
        <span>Units / carton</span>
        <span>Finishes</span>
        <span>Codes (white / kraft)</span>
        <span />
      </div>
      <ul className="grid gap-4 md:gap-0">
        {products.map((p) => {
          const isOpen = open.has(p.id)
          const panelId = `${uid}-${p.id}-panel`
          const nameId = `${uid}-${p.id}-name`
          return (
            <li
              key={p.id}
              id={p.id}
              tabIndex={-1}
              className="overflow-hidden rounded-lg border border-line bg-paper outline-none focus-visible:ring-2 focus-visible:ring-forest md:rounded-none md:border-0 md:border-b md:bg-transparent"
            >
              <div className={`p-5 md:px-0 md:py-4 ${cols}`}>
                <div className="flex items-start justify-between gap-4 md:contents">
                  <ProductDrawing shape={p.shape} dimensions={p.dimensions} finish={p.finishes[0]} className="order-2 h-14 w-20 shrink-0 md:order-none md:h-16 md:w-24" />
                  <h3 id={nameId} className="font-sans text-base font-medium text-forest">
                    {p.name}
                    {p.option ? <span className="block text-sm font-normal text-muted">{p.option}</span> : null}
                  </h3>
                </div>
                <dl className="mt-4 grid gap-y-2 md:contents">
                  <Cell label="Size">
                    <Size p={p} />
                  </Cell>
                  <Cell label="Units / carton">
                    <span className={p.unitsPerCarton == null ? 'text-muted' : ''}>{formatUnits(p.unitsPerCarton)}</span>
                  </Cell>
                  <Cell label="Finishes">
                    <Finishes p={p} />
                  </Cell>
                  <Cell label="Codes">
                    <Skus skus={p.skus} />
                  </Cell>
                </dl>
                <div className="mt-4 md:mt-0 md:text-right">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(p.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-forest transition-colors hover:border-forest"
                  >
                    {isOpen ? 'Hide' : 'Details'}
                    <span className="sr-only"> for {p.name}{p.option ? ` ${p.option}` : ''}</span>
                    <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </div>
              <div id={panelId} role="region" aria-labelledby={nameId} hidden={!isOpen}>
                {isOpen ? (
                  <Panel p={p} id={`${uid}-${p.id}`} catalogueId={catalogue.id} categoryId={category.id} catalogueName={`${catalogue.partner.name} catalogue 2026`} />
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
