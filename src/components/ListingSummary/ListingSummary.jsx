import { useParams } from 'react-router-dom'
import { CalendarDays, Lock, LockOpen, ShieldCheck, Users } from 'lucide-react'
import Num from '../Num/Num'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import { freeSeats, getListing } from '../../data/listings'
import './ListingSummary.css'

/* The chosen apartment, kept in view on desktop while asking, booking and after booking. */
export default function ListingSummary({ unlocked = false }) {
  const l = getListing(useParams().slug)
  if (!l) return null
  const [main, ...rest] = l.photos
  return (
    <aside className="listing-summary" aria-label="הדירה שבחרת">
      <div className="listing-summary__photos">
        <div className="listing-summary__main">
          <img src={main.src} alt={main.label} />
          <span className="listing-summary__stamp">
            <PhotoStamp date={main.date} time={main.time} />
          </span>
        </div>
        {rest.map((p) => (
          <img key={p.label} src={p.src} alt={p.label} />
        ))}
      </div>
      <div className="listing-summary__body">
        <div className="listing-summary__head">
          <p className="listing-summary__title">{l.title}</p>
          <Num className="price">{l.price} ₪</Num>
        </div>
        <ul>
          <li>
            <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
            <span>
              תמונות שצולמו במקום ב-<Num>{l.verifiedDate}</Num>
            </span>
          </li>
          <li>
            <CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" />
            <span>
              הצפייה הקרובה: {l.nextViewing.day} <Num>{l.nextViewing.date} · {l.nextViewing.time}</Num>
            </span>
          </li>
          <li>
            <Users size={18} strokeWidth={1.5} aria-hidden="true" />
            <span>
              <Num>{freeSeats(l)}</Num> מקומות פנויים
            </span>
          </li>
          <li>
            {unlocked ? <LockOpen size={18} strokeWidth={1.5} aria-hidden="true" /> : <Lock size={18} strokeWidth={1.5} aria-hidden="true" />}
            <span>{unlocked ? l.exactAddress : 'הכתובת המדויקת תיחשף אחרי קביעת צפייה'}</span>
          </li>
        </ul>
      </div>
    </aside>
  )
}
