import { ChevronLeft, Sparkles } from 'lucide-react'
import LogoIcon from '../../components/LogoIcon/LogoIcon'
import { Reveal } from '../../components/Reveal/Reveal'
import Button from '../../components/Button/Button'
import { ScrollLink } from '../../components/ScrollLink/ScrollLink'
import { ProductWindow } from './ProductWindow'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-top">
        <div>
          <ScrollLink to="report" className="pill-new">
            <span className="pill-tag">חדש</span> דוח מצב דיגיטלי, חתום וננעל <ChevronLeft size={14} />
          </ScrollLink>
          <h1 className="hero-title">
            שכירות ישירה,
            <br />
            עם <span className="hero-chip"><LogoIcon size={56} /></span> <span className="blue">אמון מובנה</span>
          </h1>
        </div>
        <div className="hero-side">
          <p>
            MoveIn מחברת בין שוכרים לבעלי דירות פרטיים: מודעות עם תמונות מאומתות, צפיות קבוצתיות
            שנקבעות אונליין ודוח מצב דיגיטלי חתום בכניסה לדירה. בלי דמי תיווך.
          </p>
          <div className="btn-row">
            <Button to="/search">לדירות המאומתות</Button>
            <Button to="/listings/new/details" variant="secondary">פרסום דירה</Button>
          </div>
        </div>
      </div>
      <div className="hero-band">
        <div className="band-notch"><Sparkles size={16} /> נבנה לשוכרים ולבעלי דירות פרטיים</div>
        <div className="band-pixels" aria-hidden="true" />
        <Reveal className="wrap">
          <ProductWindow />
        </Reveal>
      </div>
    </section>
  )
}
