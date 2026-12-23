import { Link } from 'react-router'
import Icon from './Icon'

const base =
  'group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-medium leading-none transition-colors duration-200 ease-soft'

const variants = {
  primary: 'bg-forest text-ivory hover:bg-forest-hover',
  secondary: 'border border-forest/40 text-forest hover:border-forest hover:bg-forest/5',
  light: 'bg-ivory text-forest hover:bg-paper',
  ghostLight: 'border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10',
}

/**
 * Internal links use the router; `href` with a scheme (mailto:, https:) renders a plain <a>.
 * `arrow` adds a right arrow that nudges on hover.
 */
export default function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <Icon name="arrowRight" size={18} className="transition-transform duration-200 ease-soft group-hover:translate-x-1" />
      ) : null}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
