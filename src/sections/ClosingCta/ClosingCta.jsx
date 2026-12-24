import LogoIcon from '../../components/LogoIcon/LogoIcon'
import { Reveal } from '../../components/Reveal/Reveal'
import Button from '../../components/Button/Button'
import './ClosingCta.css'

export function ClosingCta() {
  return (
    <section className="closing" id="cta">
      <div className="wrap">
        <Reveal className="closing-card">
          <span className="closing-ring s" aria-hidden="true" />
          <span className="closing-ring e" aria-hidden="true" />
          <span className="closing-logo"><LogoIcon size={64} /></span>
          <h2>הדירה הבאה שלכם,<br />בלי מתווך ובלי ניחושים</h2>
          <p>מודעות מאומתות, צפייה בקליק ודוח מצב שאף אחד לא יכול לשנות.</p>
          <div className="btn-row center">
            <Button to="/search">לדירות המאומתות</Button>
            <Button to="/listings/new/details" variant="secondary">פרסום דירה</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
