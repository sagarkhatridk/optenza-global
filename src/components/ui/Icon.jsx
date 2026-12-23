// A few inline icons (no icon library). Decorative by default: pass a `title` to make one meaningful.
const paths = {
  arrowRight: 'M4 12h15M13 6l6 6-6 6',
  arrowUpRight: 'M7 17 17 7M8 7h9v9',
  menu: 'M3 7h18M3 12h18M3 17h18',
  close: 'M6 6l12 12M18 6 6 18',
}

export default function Icon({ name, size = 20, title, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d={paths[name]} />
    </svg>
  )
}
