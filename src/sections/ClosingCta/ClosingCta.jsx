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
          <h2>מפרסמים היום.<br />משלמים רק כשיש שוכר</h2>
          <p>פרסום, סינון וצפיות בחינם. ולמי שמחפש דירה, הכול חינם.</p>
          <div className="btn-row center">
            <Button to="/listings/new/details">פרסום דירה בחינם</Button>
            <Button to="/search" variant="secondary">מחפשים דירה</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
