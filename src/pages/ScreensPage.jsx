import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import Num from '../components/Num/Num'
import { SCREENS } from '../data/screens'
import './ScreensPage.css'

/* Index of all 26 designed screens – handy for review and for the lecturer. */
export default function ScreensPage() {
  return (
    <>
      <div className="page-title">
        <h1>כל המסכים</h1>
        <p className="muted">
          <Num>26</Num> המסכים מהעיצוב בשיעור 5, כל אחד בכתובת משלו. דף הבית הוא תוספת חדשה, והוא נמצא <Link to="/">בכתובת הראשית</Link>
        </p>
      </div>
      <div className="screens">
      {SCREENS.map((g) => (
        <section key={g.group} className="section">
          <h2>{g.group}</h2>
          <ul className="screens__list">
            {g.items.map(([n, name, url]) => (
              <li key={n}>
                <Link to={url} className="screens__row">
                  <span className="screens__num">
                    <Num>{n}</Num>
                  </span>
                  <span className="screens__name">{name}</span>
                  <bdi dir="ltr" className="screens__url">
                    {url}
                  </bdi>
                  <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      </div>
    </>
  )
}
