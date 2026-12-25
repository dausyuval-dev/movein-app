import { ChevronLeft, Sparkles } from 'lucide-react'
import LogoIcon from '../../components/LogoIcon/LogoIcon'
import { Reveal } from '../../components/Reveal/Reveal'
import Button from '../../components/Button/Button'
import Num from '../../components/Num/Num'
import { REPORT_PRICE } from '../../data/pricing'
import { ScrollLink } from '../../components/ScrollLink/ScrollLink'
import { ProductWindow } from './ProductWindow'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-top">
        <div>
          <ScrollLink to="report" className="pill-new">
            <span className="pill-tag">חדש</span> דוח יציאה שמשווה לדוח הכניסה <ChevronLeft size={14} />
          </ScrollLink>
          <h1 className="hero-title">
            משכירים לבד,
            <br />
            עם <span className="hero-chip"><LogoIcon size={56} /></span> <span className="blue">אמון מובנה</span>
          </h1>
        </div>
        <div className="hero-side">
          <p>
            מפרסמים דירה, מסננים פניות ומרכזים את הצפיות בערב אחד, בחינם. רק כשמצאתם שוכר, דוח
            כניסה חתום ב-<Num>{REPORT_PRICE} ₪</Num>. לשוכרים הכול חינם.
          </p>
          <div className="btn-row">
            <Button to="/listings/new/details">פרסום דירה בחינם</Button>
            <Button to="/search" variant="secondary">מחפשים דירה</Button>
          </div>
        </div>
      </div>
      <div className="hero-band">
        <div className="band-notch"><Sparkles size={16} /> נבנה לבעלי דירות פרטיים ולמי ששוכר מהם</div>
        <div className="band-pixels" aria-hidden="true" />
        <Reveal className="wrap">
          <ProductWindow />
        </Reveal>
      </div>
    </section>
  )
}
