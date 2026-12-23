import { Link } from 'react-router'

/** items: [{ label, to? }]; the last item is the current page. */
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => {
          const last = i === items.length - 1
          return (
            <li key={it.label} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-graphite">
                  {it.label}
                </span>
              ) : (
                <>
                  <Link to={it.to} className="underline-offset-4 hover:text-forest hover:underline">
                    {it.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
