import { Link, useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { Plus, CalendarDays, GitCompareArrows, Users } from 'lucide-react'
import StatRow from '../components/StatRow/StatRow'
import QuestionItem from '../components/QuestionItem/QuestionItem'
import HeroImage from '../components/HeroImage/HeroImage'
import Card from '../components/Card/Card'
import Tag from '../components/Tag/Tag'
import CopyButton from '../components/CopyButton/CopyButton'
import Button from '../components/Button/Button'
import Num from '../components/Num/Num'
import { stats, questions, candidates, pastRental } from '../data/landlord'
import { REPORT_PRICE } from '../data/pricing'
import { listing, roomImages } from '../data/listings'
import house from '../assets/img/3d-house.svg'
import './DashboardPage.css'

/* Screens 22 / 16 – landlord dashboard. ?state=empty shows the first-time state. */
export default function DashboardPage() {
  const [params] = useSearchParams()
  return params.get('state') === 'empty' ? <EmptyDashboard /> : <ActiveDashboard />
}

function ActiveDashboard() {
  const [showCandidates, setShowCandidates] = useState(false)
  const [chosen, setChosen] = useState(null)
  return (
    <div className="dash">
      <div className="dash__head">
        <div className="page-title">
          <h1>הדירות שלי</h1>
          <p className="muted">
            <Num>2</Num> דירות · אחת מפורסמת, אחת התפנתה
          </p>
        </div>
        <Button to="/listings/new/details" size="small" icon={Plus}>
          הוספת דירה
        </Button>
      </div>

      <div className="dash__grid">
        <div className="stack">
          <StatRow stats={stats} />

          <Card className="dash__listing">
            <div className="dash__listing-head">
              <img src={roomImages.living} alt="" />
              <div className="dash__listing-text">
                <h2>ביאליק 12, רמת גן</h2>
                <p className="muted">
                  <Num>{listing.rooms}</Num> חדרים · <Num>{listing.price} ₪</Num>
                </p>
              </div>
              <Tag tone="success">פעילה</Tag>
            </div>
            <div className="dash__next">
              <CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>
                צפייה קבוצתית · יום ה' <Num>17.12 · 18:00</Num>
              </span>
              <Num className="dash__seats">6/10</Num>
            </div>
            <div className="dash__actions">
              <Button size="small" icon={Users} aria-expanded={showCandidates} onClick={() => setShowCandidates(!showCandidates)}>
                לוח המועמדים
              </Button>
              <CopyButton text="movein.co.il/l/bialik-12" variant="secondary">
                העתקת לינק
              </CopyButton>
            </div>
            {showCandidates && (
              <ul className="dash__candidates">
                {candidates.map((c) => (
                  <li key={c.name}>
                    <span className="avatar" aria-hidden="true">
                      {c.name[0]}
                    </span>
                    <span className="dash__listing-text">
                      {c.name} <span className="muted">· {c.note}</span>
                    </span>
                    {c.match ? (
                      <Button size="small" variant={chosen === c.name ? 'primary' : 'secondary'} aria-pressed={chosen === c.name} aria-label={`בחירה ב${c.name}`} onClick={() => setChosen(chosen === c.name ? null : c.name)}>
                        {chosen === c.name ? 'נבחר' : 'בחירה'}
                      </Button>
                    ) : (
                      <Tag tone="neutral">לא מתאים</Tag>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <div className="dash__report">
              <div className="dash__listing-text">
                <h3>{chosen ? `בחרת שוכר: ${chosen}` : 'מצאת שוכר?'}</h3>
                <p className="muted">
                  דוח כניסה חתום · <Num>{REPORT_PRICE} ₪</Num> פעם אחת, דוח יציאה כלול
                </p>
              </div>
              <Button to={chosen ? `/reports/new?renter=${encodeURIComponent(chosen)}` : '/reports/new'} size="small" variant={chosen ? 'primary' : 'secondary'}>
                פתיחת דוח
              </Button>
            </div>
          </Card>

          <Card className="dash__listing">
            <div className="dash__listing-head">
              <img src={pastRental.photo} alt="" />
              <div className="dash__listing-text">
                <h2>{pastRental.title}</h2>
                <p className="muted">
                  <Num>{pastRental.rooms}</Num> חדרים · <Num>{pastRental.price} ₪</Num>
                </p>
              </div>
              <Tag tone="neutral">התפנתה</Tag>
            </div>
            <p className="muted">
              השכירות הסתיימה ב-<Num>{pastRental.ended}</Num>. דוח היציאה נחתם ומוכן.
            </p>
            <div className="dash__actions">
              <Button to={pastRental.reportUrl} size="small" variant="secondary" icon={GitCompareArrows}>
                כניסה מול יציאה
              </Button>
              <Button to="/listings/new/details" size="small">
                פרסום מחדש
              </Button>
            </div>
          </Card>

          <Link to="/listings/new/details" className="dash__add">
            <Plus size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>
              <b>הוספת דירה להשכרה</b>
              <span className="muted">הפרסום בחינם, גם לדירה השנייה והשלישית</span>
            </span>
          </Link>
        </div>

        <section className="stack">
          <div className="section-head">
            <h2>שאלות שהבוט לא ענה</h2>
            <span className="muted">
              <Num>{questions.length}</Num> חדשות
            </span>
          </div>
          {questions.map((q) => (
            <QuestionItem key={q.id} q={q} />
          ))}
        </section>
      </div>
    </div>
  )
}

function EmptyDashboard() {
  const steps = [
    { title: 'פרטים ותנאי סף', text: 'מגדירים מה שכר הדירה, כניסה ודרישות' },
    { title: 'צילום מאומת באפליקציה', text: 'תמונות עם חותמת תאריך שמייצרות אמון' },
    { title: 'צפייה מרוכזת וחתימה', text: 'שוכרים מתאימים בלבד · דוח כניסה דיגיטלי' },
  ]
  return (
    <div className="dash dash--empty">
      <HeroImage src={house} size="large" />
      <div className="dash__empty-title">
        <h1>עוד אין לך דירה מפורסמת</h1>
        <p className="muted">הפרסום בחינם. משלמים רק אחרי שמצאתם שוכר</p>
      </div>
      <ol className="dash__steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="dash__step-num">
              <Num>{i + 1}</Num>
            </span>
            <div>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Button to="/listings/new/details" icon={Plus} full>
        פרסום דירה ראשונה, בחינם
      </Button>
    </div>
  )
}
