// Small presentational building blocks shared across pages.

export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`page-x mx-auto w-full max-w-page ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

/** Small uppercase label above headings ("Catalogue 01", "Export house · India"). */
export function Label({ as: Tag = 'p', tone = 'accent', className = '', children }) {
  const colour = { accent: 'text-seaglass-deep', forest: 'text-forest', kraft: 'text-kraft-deep', muted: 'text-muted', light: 'text-seaglass' }[tone]
  return <Tag className={`label ${colour} ${className}`}>{children}</Tag>
}

/** Hairline rule. */
export function Rule({ tone = 'line', className = '' }) {
  const colour = { line: 'border-line', strong: 'border-line-strong', kraft: 'border-kraft', light: 'border-ivory/20' }[tone]
  return <hr className={`border-0 border-t ${colour} ${className}`} />
}

/** Rounded tag, e.g. application chips on category pages. */
export function Chip({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full border border-line-strong px-3 py-1 text-sm text-graphite ${className}`}>
      {children}
    </span>
  )
}

/** Finish swatch: white or kraft, always with its text label (never colour alone). */
export function Swatch({ finish, className = '' }) {
  const fill = finish === 'kraft' ? 'bg-kraft' : 'bg-white'
  const name = finish === 'kraft' ? 'Kraft' : 'White'
  return (
    <span className={`inline-flex items-center gap-2 text-sm text-graphite ${className}`}>
      <span aria-hidden="true" className={`size-4 rounded-full border border-line-strong ${fill}`} />
      {name}
    </span>
  )
}

/** Standard page opening: label, H1 (focus target after navigation) and lead paragraph. */
export function PageIntro({ label, title, lead, children }) {
  return (
    <Container className="pt-14 pb-12 md:pt-24 md:pb-16">
      {label ? <Label className="mb-5">{label}</Label> : null}
      <h1 tabIndex={-1} data-route-focus className="max-w-4xl text-display-l">
        {title}
      </h1>
      {lead ? <p className="mt-6 max-w-prose text-lead text-muted">{lead}</p> : null}
      {children}
    </Container>
  )
}
