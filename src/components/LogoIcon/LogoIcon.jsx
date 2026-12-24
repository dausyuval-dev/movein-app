import logoIcon from '../../assets/img/logo-icon.svg'
import './LogoIcon.css'

/* The icon alone, for small product drawings on the home page. */
export default function LogoIcon({ size = 40, className = '' }) {
  return <img src={logoIcon} width={size} height={size} alt="" className={`logo-icon ${className}`} />
}
