import { Link } from 'react-router-dom'
import logoIcon from '../../assets/img/logo-icon.svg'
import './Logo.css'

/* "MoveIn" Latin wordmark, always LTR: "Move" navy + "In" primary, with the icon. */
export default function Logo({ size = 'default', to = '/' }) {
  return (
    <Link to={to} className={`logo logo--${size}`} dir="ltr" aria-label="MoveIn – דף הבית">
      <span className="logo__word">
        Move<span className="logo__in">In</span>
      </span>
      <img src={logoIcon} alt="" className="logo__icon" />
    </Link>
  )
}
