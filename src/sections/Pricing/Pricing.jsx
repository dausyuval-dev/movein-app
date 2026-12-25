import { Check } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import PriceSteps from '../../components/PriceSteps/PriceSteps'
import Button from '../../components/Button/Button'
import Num from '../../components/Num/Num'
import { REPORT_PRICE, comingSoon, renterFeatures, reportIncludes } from '../../data/pricing'
import './Pricing.css'

/* One price: free until there is a renter, then a single payment for the signed report */
export function Pricing() {
  return (
    <section className="lp-section" id="pricing">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="מחיר"
          title={<>חינם עד שיש שוכר.<br /><Num>{REPORT_PRICE} ₪</Num> על כניסה מתועדת</>}
          side="בלי אחוזים משכר הדירה, בלי מנוי ובלי תשלום על מודעה שלא הצליחה."
        />
        <div className="plans">
          <Reveal className="plan featured">
            <p className="plan-name">בעלי דירות</p>
            <PriceSteps />
            <p className="plan-sub">מה כלול ב-<Num>{REPORT_PRICE} ₪</Num></p>
            <ul className="plan-list plan-list--two">
              {reportIncludes.map((f) => <li key={f}><Check size={15} /> {f}</li>)}
            </ul>
            <Button to="/listings/new/details" full>פרסום דירה בחינם</Button>
            <p className="plan-foot">יש לך עוד דירה? מוסיפים אותה מהלוח, באותם תנאים.</p>
          </Reveal>
          <Reveal className="plan" delay={80}>
            <p className="plan-name">שוכרים</p>
            <p className="plan-price"><Num>0 ₪</Num> <span>תמיד</span></p>
            <p className="plan-note">בלי דמי תיווך ובלי תשלום על הדוח</p>
            <ul className="plan-list">
              {renterFeatures.map((f) => <li key={f}><Check size={15} /> {f}</li>)}
            </ul>
            <Button to="/search" variant="secondary" full>חיפוש דירה</Button>
          </Reveal>
        </div>
        <p className="plan-soon">
          <span className="tag tag--tint">בקרוב</span> {comingSoon.join(' · ')}
        </p>
      </div>
    </section>
  )
}
