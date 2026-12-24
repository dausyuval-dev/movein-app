import { Camera, Lock, PenLine } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import Num from '../../components/Num/Num'
import PhotoStamp from '../../components/PhotoStamp/PhotoStamp'
import { photos } from '../../data/listings'
import './Report.css'

const rooms = [
  ['סלון', 'תקין', 'success', photos.livingSun, '09:10'],
  ['מטבח', 'בלאי סביר', 'warning', photos.kitchen, '09:14'],
  ['חדר שינה', 'תקין', 'success', photos.bedroom, '09:19'],
]
const steps = [
  [Camera, 'מצלמים כל חדר', 'תמונה לכל חדר, עם תאריך ושעה מהשרת.'],
  [PenLine, 'מסמנים מצב וחותמים', 'תקין, בלאי סביר או נזק. שני הצדדים חותמים מהטלפון.'],
  [Lock, 'הדוח ננעל', 'אחרי החתימה אי אפשר לשנות. בסוף השכירות משווים ויודעים מה היה.'],
]

/* Digital move-in condition report (signed and locked) */
export function Report() {
  return (
    <section className="lp-section report" id="report">
      <div className="wrap report-grid">
        <div>
          <SectionHead eyebrow="דוח מצב דיגיטלי" title={<>בכניסה לדירה,<br />מתעדים. ביציאה, אין ויכוחים</>} />
          <ol className="report-steps">
            {steps.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <span className="rs-icon"><Icon size={18} /></span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
        <Reveal className="report-card" delay={120}>
          <div className="row-between"><b>דוח מצב · ביאליק 12</b><span className="tag tag--tint">כניסה <Num>01.02.2027</Num></span></div>
          <ul>
            {rooms.map(([r, s, k, img, t]) => (
              <li key={r}>
                <span className="rc-thumb"><img src={img} alt={r} loading="lazy" /></span>
                <b>{r}</b>
                <span className={`tag tag--${k}`}>{s}</span>
                <PhotoStamp date={t} icon={false} />
              </li>
            ))}
          </ul>
          <div className="rc-sign">
            <div className="rc-seal"><Lock size={22} /></div>
            <div>
              <b>נחתם וננעל</b>
              <p className="muted small">אבי (בעל הדירה) ומאיה (שוכרת) חתמו ב-<Num>01.02.2027 · 09:32</Num></p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
