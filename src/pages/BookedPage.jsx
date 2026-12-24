import { CalendarPlus, Navigation, Bell } from 'lucide-react'
import HeroImage from '../components/HeroImage/HeroImage'
import Card from '../components/Card/Card'
import LockedAddress from '../components/LockedAddress/LockedAddress'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import { getListing } from '../data/listings'
import seal from '../assets/img/3d-seal.svg'
import './BookedPage.css'

/* Screen 15 – viewing booked, exact address revealed. */
export default function BookedPage() {
  const listing = getListing(useParams().slug)
  if (!listing) return <NotFoundPage />
  return (
    <div className="booked">
      <HeroImage src={seal} />
      <div className="booked__title">
        <h1>הצפייה נקבעה</h1>
        <p className="muted">המקום שלך שמור בקבוצה</p>
      </div>

      <Card className="stack">
        <div className="booked__when">
          <div>
            <p className="muted">מועד הצפייה</p>
            <p className="booked__date">
              יום ה' <Num>17.12.2026</Num>
            </p>
          </div>
          <Num className="booked__time">18:00</Num>
        </div>
        <LockedAddress unlocked address={listing.exactAddress} note={listing.addressNote} />
      </Card>

      <p className="booked__reminder">
        <Bell size={16} strokeWidth={1.5} aria-hidden="true" />
        נשלח לך תזכורת יום לפני
      </p>

      <BottomAction>
        <Button icon={CalendarPlus} full>
          הוספה ליומן
        </Button>
        <Button variant="secondary" icon={Navigation} full>
          ניווט
        </Button>
        <Button variant="ghost" to="/me/viewings" full>
          לכל הצפיות שלי
        </Button>
      </BottomAction>
    </div>
  )
}
