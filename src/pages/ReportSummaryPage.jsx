import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck, PenLine, FileDown } from 'lucide-react'
import HeroImage from '../components/HeroImage/HeroImage'
import RoomRow from '../components/RoomRow/RoomRow'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import { roomSummary, signedAt } from '../data/report'
import seal from '../assets/img/3d-seal.svg'
import './ReportPages.css'

/* Screen 24 – report summary + signatures of both sides. */
export default function ReportSummaryPage() {
  const [agreed, setAgreed] = useState(true)
  return (
    <>
      <div className="report__hero">
        <HeroImage src={seal} />
        <h1>דוח כניסה דיגיטלי</h1>
        <span className="report__seal-chip">
          נחתם ונעול · <span className="mono">{signedAt.date} · {signedAt.time}</span>
        </span>
      </div>

      <section className="section">
        <h2>סיכום חדרים</h2>
        {roomSummary.map((r) => (
          <RoomRow key={r.name} room={r} />
        ))}
      </section>

      <section className="section">
        <h2>חתימות הצדדים</h2>
        <div className="report__signs">
          <div className="report__sign report__sign--done">
            <CircleCheck size={20} strokeWidth={1.5} aria-hidden="true" />
            <h3>בעל הדירה</h3>
            <p className="muted">חתם</p>
          </div>
          <Link to="/reports/r-12/locked" className="report__sign report__sign--todo">
            <PenLine size={20} strokeWidth={1.5} aria-hidden="true" />
            <h3>שוכר</h3>
            <p>חתימה כאן</p>
          </Link>
        </div>
        <label className="report__agree">
          <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
          קראתי את הדוח ומאשר את תוכנו
        </label>
      </section>

      <BottomAction>
        <Button to="/reports/r-12/locked" icon={FileDown} full disabled={!agreed}>
          חתימה ונעילה
        </Button>
      </BottomAction>
    </>
  )
}
