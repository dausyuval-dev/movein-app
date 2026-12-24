import { Link, useLocation, useNavigate } from 'react-router-dom'

/* Link to a section on the landing page (works from any page) */
export function ScrollLink({ to, className = '', children, onNavigate, ...rest }) {
  const location = useLocation()
  const navigate = useNavigate()
  const onClick = (e) => {
    e.preventDefault()
    onNavigate?.()
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: to } })
      return
    }
    document.getElementById(to)?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <a href={`/#${to}`} onClick={onClick} className={className} {...rest}>
      {children}
    </a>
  )
}

/* Footer links: '#id' → home page section, '/path' → page */
export function SmartLink({ href, children, className = '' }) {
  if (href.startsWith('#')) return <ScrollLink to={href.slice(1)} className={className}>{children}</ScrollLink>
  return <Link to={href} className={className}>{children}</Link>
}
