import { BadgeCheck, ClipboardCheck, Eye, Link2, Lock, Users } from 'lucide-react'
import { Reveal } from '../../components/Reveal/Reveal'
import './TrustStrip.css'

const items = [
  [Link2, 'לינק אחד לכל ערוץ', 'כל מודעה מובילה לאותו עמוד'],
  [Users, 'סינון לפני הצפייה', 'רק מי שמתאים מגיע לרשימה'],
  [Eye, 'צפייה קבוצתית', 'עד 10 מתעניינים, בלי תיאומים'],
  [Lock, 'כתובת מוגנת', 'נחשפת רק אחרי קביעת צפייה'],
  [BadgeCheck, 'תמונות מאומתות', 'צולמו במקום, עם חותמת זמן'],
  [ClipboardCheck, 'דוח כניסה ויציאה', 'חתום, נעול, עם השוואה'],
]

export function TrustStrip() {
  return (
    <section className="trust" aria-label="למה MoveIn">
      <div className="wrap trust-row">
        <Reveal className="trust-head">
          <h2 className="trust-title"><span className="blue">0 ₪</span> עד שיש שוכר,<br />ובלי אחוזים משכר הדירה</h2>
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
