import { Check } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import Button from '../../components/Button/Button'
import Num from '../../components/Num/Num'
import { plans } from '../../data/site'
import './Pricing.css'

export function Pricing() {
  return (
    <section className="lp-section" id="pricing">
      <div className="wrap">
        <SectionHead center eyebrow="מחירים" title={<>חינם לשוכרים.<br />תשלום אחד למודעה</>} side="בלי דמי תיווך, בלי מנוי ובלי התחייבות. משלמים רק כשמפרסמים דירה." />
        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className={`plan ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="plan-badge">מומלץ להתחלה</span>}
              <p className="plan-name">{p.name}</p>
              <p className="plan-price"><Num>{p.price} ₪</Num> <span>{p.unit}</span></p>
              <p className="plan-note">{p.note}</p>
              <ul>{p.features.map((f) => <li key={f}><Check size={15} /> {f}</li>)}</ul>
              <Button to={p.to} variant={p.featured ? 'primary' : 'secondary'} full>{p.cta}</Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
