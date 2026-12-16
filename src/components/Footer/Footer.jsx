import { NavLink } from 'react-router-dom'
import { Home, Heart, CalendarDays, User, Building2, MessageCircle, CircleUser } from 'lucide-react'
import Logo from '../Logo/Logo'
import './Footer.css'

const TABS = {
  renter: [
    { to: '/search', label: 'בית', icon: Home },
    { to: '/me/saved', label: 'שמורים', icon: Heart },
    { to: '/me/viewings', label: 'הצפיות שלי', icon: CalendarDays, dot: true },
    { to: '/me/profile', label: 'פרופיל', icon: User },
  ],
  landlord: [
    { to: '/dashboard', label: 'הדירות שלי', icon: Building2, end: true },
    { to: '/dashboard/questions', label: 'שאלות', icon: MessageCircle, dot: true },
    { to: '/settings', label: 'פרופיל', icon: CircleUser },
  ],
}

/* Shared footer on every page.
   tabs="renter" | "landlord": bottom tab bar (mobile) that becomes a right sidebar on desktop.
   No tabs: a small site footer line under the content. */
export default function Footer({ tabs }) {
  if (!tabs) {
    return (
      <footer className="site-footer">
        <span>MoveIn · שכירות בלי מתווך</span>
        <nav className="site-footer__links" aria-label="קישורים">
          <NavLink to="/screens">כל המסכים</NavLink>
          <NavLink to="/settings">פרטיות</NavLink>
        </nav>
      </footer>
    )
  }

  return (
    <footer className="tabbar">
      <div className="tabbar__logo">
        <Logo />
      </div>
      <nav aria-label="ניווט ראשי">
        <ul className="tabbar__list">
          {TABS[tabs].map(({ to, label, icon: Icon, dot, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={({ isActive }) => `tabbar__tab ${isActive ? 'tabbar__tab--active' : ''}`}>
                <span className="tabbar__icon">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  {dot && <span className="tabbar__dot" aria-label="חדש" />}
                </span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <NavLink to="/screens" className="tabbar__all">
        כל המסכים
      </NavLink>
    </footer>
  )
}
