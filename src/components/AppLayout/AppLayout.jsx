import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './AppLayout.css'

/* The frame around every page: Navbar on top, page content, Footer at the bottom.
   width: "narrow" (mobile column, default) | "wide" (desktop up to 1120px). */
export default function AppLayout({ children, tabs, back, context, navEnd, width = 'narrow', hideNavbar = false }) {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])

  return (
    <div className={`layout ${tabs ? 'layout--tabs' : ''}`}>
      <div className="layout__main">
        {!hideNavbar && <Navbar back={back} context={context} end={navEnd} />}
        <main className={`layout__content layout__content--${width}`}>{children}</main>
      </div>
      <Footer tabs={tabs} />
    </div>
  )
}
