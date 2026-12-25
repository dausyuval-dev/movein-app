import { useState } from 'react'
import { Camera, GitCompareArrows, Lock, PenLine } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import BeforeAfter from '../../components/BeforeAfter/BeforeAfter'
import Button from '../../components/Button/Button'
import Num from '../../components/Num/Num'
import PhotoStamp from '../../components/PhotoStamp/PhotoStamp'
import { photos } from '../../data/listings'
import { exitReport } from '../../data/report'
import { REPORT_PRICE } from '../../data/pricing'
import './Report.css'

const rooms = [
  ['סלון', 'תקין', 'success', photos.livingSun, '09:10'],
  ['מטבח', 'בלאי סביר', 'warning', photos.kitchen, '09:14'],
  ['חדר שינה', 'תקין', 'success', photos.bedroom, '09:19'],
]
const steps = [
  [Camera, 'מצלמים כל חדר', 'תמונות לכל חדר, עם תאריך ושעה מהשרת.'],
  [PenLine, 'מסמנים מצב וחותמים', 'תקין, בלאי סביר או פגום. שני הצדדים חותמים מהטלפון.'],
  [Lock, 'הדוח ננעל', 'אחרי החתימה אי אפשר לשנות, ולשני הצדדים יש אותו עותק.'],
  [GitCompareArrows, 'ביציאה משווים', 'מצלמים שוב את אותם חדרים ורואים מה השתנה, זה מול זה.'],
]

/* The paid part of the product: signed move-in report, compared again at move-out */
export function Report() {
  const [view, setView] = useState('exit')
  return (
    <section className="lp-section report" id="report">
      <div className="wrap report-grid">
        <div>
          <SectionHead
            eyebrow="דוח כניסה ויציאה"
            title={<>מתעדים בכניסה.<br />משווים ביציאה</>}
            side="כשמגיעים לדבר על הפיקדון, לשני הצדדים יש אותן תמונות, אותם תאריכים ואותן חתימות."
          />
          <ol className="report-steps">
            {steps.map(([Icon, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <span className="rs-icon"><Icon size={18} /></span>
                <div><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </ol>
          <div className="report-price">
            <b><Num>{REPORT_PRICE} ₪</Num></b>
            <span>פעם אחת לכל שכירות, רק אחרי שמצאתם שוכר. שני הדוחות כלולים.</span>
          </div>
        </div>
        <Reveal className="report-card" delay={120}>
          <div className="report-toggle" role="group" aria-label="בחירת דוח">
            <button aria-pressed={view === 'entry'} className={view === 'entry' ? 'on' : ''} onClick={() => setView('entry')}>דוח כניסה</button>
            <button aria-pressed={view === 'exit'} className={view === 'exit' ? 'on' : ''} onClick={() => setView('exit')}>השוואה ביציאה</button>
          </div>
          {view === 'entry' ? <EntryView /> : <ExitView />}
        </Reveal>
      </div>
    </section>
  )
}

function EntryView() {
  return (
    <>
      <div className="row-between"><b>ביאליק 12, רמת גן</b><span className="tag tag--tint">כניסה <Num>01.02.2027</Num></span></div>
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
    </>
  )
}

function ExitView() {
  return (
    <>
      <div className="row-between"><b>הרצל 48, גבעתיים</b><span className="tag tag--tint">יציאה <Num>{exitReport.exit}</Num></span></div>
      {exitReport.rooms.slice(0, 2).map((r) => <BeforeAfter key={r.name} room={r} />)}
      <Button to={`/reports/${exitReport.id}/exit`} variant="secondary" full>לדוח המלא לדוגמה</Button>
    </>
  )
}
