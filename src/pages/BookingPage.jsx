import { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { CalendarDays, CircleAlert, CalendarCheck } from 'lucide-react'
import DayPicker from '../components/DayPicker/DayPicker'
import SlotCard from '../components/SlotCard/SlotCard'
import Card from '../components/Card/Card'
import IconTile from '../components/IconTile/IconTile'
import Tag from '../components/Tag/Tag'
import CheckList from '../components/CheckList/CheckList'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import HeroImage from '../components/HeroImage/HeroImage'
import Num from '../components/Num/Num'
import { days, slots, fullSlot, suggestedSlot } from '../data/viewings'
import { getListing } from '../data/listings'
import NotFoundPage from './NotFoundPage'
import shield from '../assets/img/3d-shield.svg'
import './BookingPage.css'

/* Screens 12–14 – book a group viewing. ?state=full (slot filled) | not-eligible */
export default function BookingPage() {
  const [params] = useSearchParams()
  const state = params.get('state')
  const { slug } = useParams()
  if (!getListing(slug)) return <NotFoundPage />
  if (state === 'full') return <SlotFull />
  if (state === 'not-eligible') return <NotEligible />
  return <PickSlot />
}

function PickSlot() {
  const { slug } = useParams()
  const listing = getListing(slug)
  const navigate = useNavigate()
  const [day, setDay] = useState('thu')
  const [slot, setSlot] = useState('s1')
  const [loading, setLoading] = useState(false)

  const confirm = () => {
    setLoading(true)
    setTimeout(() => navigate(`/l/${slug}/booked`), 700)
  }

  return (
    <>
      <div className="booking__title">
        <div className="page-title">
          <h1>קביעת צפייה</h1>
          <p className="muted">בחירת יום ושעה לצפייה קבוצתית</p>
        </div>
        <IconTile icon={CalendarDays} size="large" />
      </div>

      <DayPicker days={days} value={day} onChange={setDay} />

      <section className="section">
        <h2>שעות פנויות</h2>
        <div className="booking__slots">
          {slots.map((s) => (
            <SlotCard key={s.id} slot={s} selected={slot === s.id} onSelect={() => setSlot(s.id)} />
          ))}
        </div>
      </section>

      <Card className="section booking__match">
        <div className="section-head">
          <h2>בדיקת התאמה מהפרופיל</h2>
          <Tag tone="success">מתאים</Tag>
        </div>
        <CheckList
          items={[
            { label: 'b', text: <>תקציב תואם (<Num>4,000–7,000 ₪</Num>)</> },
            { label: 'd', text: <>תאריך כניסה תואם (<Num>{listing.entryDate}</Num>)</> },
            { label: 'g', text: 'ערבות לחוזה מאומתת' },
          ]}
        />
      </Card>

      <BottomAction>
        <Button full onClick={confirm} disabled={loading}>
          {loading ? 'קובעים…' : 'אישור צפייה'}
        </Button>
      </BottomAction>
    </>
  )
}

function SlotFull() {
  const { slug } = useParams()
  return (
    <>
      <div className="page-title">
        <h1>קביעת צפייה</h1>
        <p className="muted">בחירת מועד חדש לצפייה בדירה</p>
      </div>

      <div className="booking__alert" role="alert">
        <IconTile icon={CircleAlert} tone="error" />
        <div>
          <p className="booking__alert-title">המשבצת התמלאה ברגע זה</p>
          <p className="muted">מישהו הקדים בשניות · הפרטים שלך נשמרו</p>
        </div>
      </div>

      <section className="section">
        <h2 className="booking__label">המועד שבחרת</h2>
        <SlotCard slot={fullSlot} full dayLabel={`${fullSlot.day} ${fullSlot.date}`} />
      </section>

      <section className="section">
        <h2 className="booking__label">המועד הפנוי הקרוב ביותר</h2>
        <Card highlight className="booking__suggest">
          <div className="booking__suggest-row">
            <IconTile icon={CalendarCheck} />
            <div className="booking__suggest-text">
              <p className="booking__suggest-time">
                {suggestedSlot.day} <Num>{suggestedSlot.date} · {suggestedSlot.time}</Num>
              </p>
              <p className="muted">חצי שעה מאוחר יותר</p>
            </div>
            <Tag tone="tint">
              <Num>
                {suggestedSlot.taken}/{suggestedSlot.capacity}
              </Num>
            </Tag>
          </div>
          <Button to={`/l/${slug}/booked`} full>
            לקבוע את זה
          </Button>
        </Card>
      </section>
    </>
  )
}

function NotEligible() {
  const listing = getListing(useParams().slug)
  return (
    <div className="booking__ineligible">
      <HeroImage src={shield} />
      <h1>תאריך הכניסה שלך לא מתאים לדירה הזו</h1>
      <Card className="booking__compare">
        <div className="booking__compare-row">
          <span className="muted">תאריך הכניסה שלך</span>
          <Num>01.03.2027</Num>
        </div>
        <div className="booking__compare-row">
          <span className="muted">כניסה נדרשת בדירה</span>
          <Num className="booking__compare-need">{listing.entryDate}</Num>
        </div>
      </Card>
      <p className="muted">מצאנו עוד דירות באותו אזור ובאותו תקציב שזמינות לתאריך שלך</p>
      <BottomAction>
        <Button to="/search" full>
          דירות דומות
        </Button>
        <Button to="/me/profile" variant="secondary" full>
          עדכון הפרופיל
        </Button>
      </BottomAction>
    </div>
  )
}
