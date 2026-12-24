import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './AppLayout.css'

/* The frame around every page: skip link, Navbar, page content, Footer.
   site: home page and text pages (full width, home page links)
   width: "narrow" (one mobile column) | "wide" (uses the full desktop width)
   aside: panel shown next to a narrow page on desktop */
export default function AppLayout({ children, site = false, tabs, back, context, aside, width = 'narrow' }) {
  const { pathname, state } = useLocation()

  useEffect(() => {
    if (!state?.scrollTo) window.scrollTo({ top: 0, behavior: 'instant' })
    const title = document.querySelector('main h1')?.textContent
    document.title = title && pathname !== '/' ? `${title} · MoveIn` : 'MoveIn – שכירות בלי מתווך'
  }, [pathname, state])

  const skip = (e) => {
    e.preventDefault()
    document.getElementById('main')?.focus()
  }

  return (
    <div className={`layout ${tabs ? 'layout--tabs' : ''} ${site ? 'site-page' : ''}`}>
      <a href="#main" className="skip-link" onClick={skip}>
        דילוג לתוכן הראשי
      </a>
      <Navbar site={site} tabs={tabs} back={back} context={context} />
      {site ? (
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      ) : (
        <div className={`wrap layout__body ${aside ? 'layout__body--split' : ''}`}>
          <main id="main" tabIndex={-1} className={`layout__content layout__content--${width}`}>
            {children}
          </main>
          {aside}
        </div>
      )}
      <Footer site={site} tabs={tabs} />
    </div>
  )
}
