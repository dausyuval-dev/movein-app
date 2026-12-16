import { Link } from 'react-router-dom'
import './Button.css'

/* variant: primary | secondary | ghost | danger. size: default | small.
   Pass `to` for navigation (renders a Link). */
export default function Button({
  children,
  variant = 'primary',
  size = 'default',
  icon: Icon,
  to,
  full = false,
  className = '',
  ...rest
}) {
  const cls = `btn btn--${variant} btn--${size} ${full ? 'btn--full' : ''} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={18} strokeWidth={1.5} aria-hidden="true" />}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
