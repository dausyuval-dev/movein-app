import { BadgeCheck, ClipboardCheck, Eye, Link2, Lock, Users } from 'lucide-react'
import { Reveal } from '../../components/Reveal/Reveal'
import './TrustStrip.css'

const items = [
  [BadgeCheck, 'תמונות מאומתות', 'צולמו באפליקציה, עם חותמת זמן'],
  [Lock, 'כתובת מוגנת', 'נחשפת רק אחרי קביעת צפייה'],
  [Link2, 'לינק אחד לכל ערוץ', 'כל מודעה מובילה לאותו עמוד'],
  [Eye, 'צפייה קבוצתית', 'עד 10 מתעניינים, בלי תיאומים'],
  [ClipboardCheck, 'דוח מצב חתום', 'מצב הדירה נשמר וננעל'],
  [Users, 'בלי מתווך', 'חוזה ישיר מול בעל הדירה'],
]

export function TrustStrip() {
  return (
    <section className="trust" aria-label="למה MoveIn">
      <div className="wrap trust-row">
        <Reveal className="trust-head">
          <h2 className="trust-title"><span className="blue">0 ₪</span> דמי תיווך,<br />שקיפות מלאה לשני הצדדים</h2>
        </Reveal>
        <div className="trust-grid">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} className="trust-item" delay={i * 60}>
              <Icon size={20} strokeWidth={1.6} />
              <div><b>{t}</b><span>{d}</span></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
