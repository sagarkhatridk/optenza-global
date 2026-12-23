import Icon from './Icon'

/** Link to another website: new tab, announced to screen readers. */
export default function ExternalLink({ href, className = 'text-sm', children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link inline-flex items-center gap-1 ${className}`}>
      {children}
      <Icon name="arrowUpRight" size={14} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
