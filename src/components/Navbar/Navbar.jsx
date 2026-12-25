import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from '../Logo/Logo'
import Button from '../Button/Button'
import { ScrollLink } from '../ScrollLink/ScrollLink'
import { SITE_NAV, TABS } from '../../data/nav'
import './Navbar.css'

/* The one top bar of the whole product. Links on the right, logo on the left.
   site: home page sections (menu button on mobile)
   tabs="renter" | "landlord": the same links as the mobile tab bar, shown on desktop
   back: true = browser back, string = go to that URL. context: short screen name. */
export default function Navbar({ site = false, tabs, back = false, context }) {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const goBack = () => (typeof back === 'string' ? navigate(back) : navigate(-1))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--scrolled' : ''} ${tabs ? 'navbar--tabs' : ''}`}>
      <div className="wrap navbar__row">
        {site && (
          <button type="button" className="navbar__icon navbar__burger" aria-label={open ? 'סגירת תפריט' : 'פתיחת תפריט'} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        )}
        {back && (
          <button type="button" className="navbar__icon" onClick={goBack} aria-label="חזרה">
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        )}

        {site && (
          <nav className={`navbar__links navbar__links--site ${open ? 'navbar__links--open' : ''}`} aria-label="ניווט ראשי">
            {SITE_NAV.map((n) => (
              <ScrollLink key={n.id} to={n.id} className="navbar__link" onNavigate={() => setOpen(false)}>
                {n.label}
              </ScrollLink>
            ))}
          </nav>
        )}
        {tabs && (
          <nav className="navbar__links" aria-label="ניווט ראשי">
            {TABS[tabs].map(({ to, wide, end, dot }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}>
                {wide}
                {dot && <span className="navbar__dot" aria-label="חדש" />}
              </NavLink>
            ))}
          </nav>
        )}
        {context && <span className="navbar__context">{context}</span>}

        <div className="navbar__end">
          {site && (
            <>
              <Button to="/welcome" variant="ghost" size="small" className="navbar__login">
                כניסה
              </Button>
              <Button to="/listings/new/details" size="small">
                פרסום דירה
              </Button>
            </>
          )}
          {tabs === 'landlord' && (
            <Button to="/listings/new/details" size="small" className="navbar__wide-only">
              הוספת דירה
            </Button>
          )}
          <Logo />
        </div>
      </div>
    </header>
  )
}
