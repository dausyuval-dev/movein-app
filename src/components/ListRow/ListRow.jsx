import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import './ListRow.css'

/* Row with leading icon, title, optional subtitle, and chevron (settings, menus). */
export default function ListRow({ icon: Icon, title, subtitle, to = '#', end }) {
  return (
    <Link to={to} className="list-row">
      {Icon && <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="list-row__icon" />}
      <span className="list-row__text">
        <span>{title}</span>
        {subtitle && <span className="muted">{subtitle}</span>}
      </span>
      {end ?? <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" className="list-row__chevron" />}
    </Link>
  )
}
