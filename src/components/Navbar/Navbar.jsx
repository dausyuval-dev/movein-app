import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Logo from '../Logo/Logo'
import './Navbar.css'

/* Top bar on every page: back arrow (right), screen context (center), logo (left).
   back: true = browser back, string = go to that URL, false = no arrow. */
export default function Navbar({ back = false, context, end }) {
  const navigate = useNavigate()
  const goBack = () => (typeof back === 'string' ? navigate(back) : navigate(-1))

  return (
    <header className="navbar">
      <div className="navbar__start">
        {back && (
          <button type="button" className="navbar__back" onClick={goBack} aria-label="חזרה">
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>
      <div className="navbar__context">{context}</div>
      <div className="navbar__end">
        {end}
        <Logo />
      </div>
    </header>
  )
}
