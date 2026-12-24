import { useParams } from 'react-router-dom'
import { ShieldCheck, CircleCheck, MessageCircle, ArrowUpDown, Sun, Car, Wind, Shield, PawPrint } from 'lucide-react'
import PhotoGallery from '../components/PhotoGallery/PhotoGallery'
import KeyFacts from '../components/KeyFacts/KeyFacts'
import LockedAddress from '../components/LockedAddress/LockedAddress'
import Tag from '../components/Tag/Tag'
import Card from '../components/Card/Card'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import NotFoundPage from './NotFoundPage'
import { bookingUrl, freeSeats, getListing } from '../data/listings'
import './ListingPage.css'

const amenityIcons = [ArrowUpDown, Sun, Car, Wind, Shield, PawPrint]

/* Screen 10 – public listing page (/l/:slug). Desktop: 2 columns with sticky booking card. */
export default function ListingPage() {
  const { slug } = useParams()
  const l = getListing(slug)
  if (!l) return <NotFoundPage />

  return (
    <div className="listing">
      <div className="listing__main">
        <PhotoGallery photos={l.photos} />

        <Card className="listing__header">
          <div className="listing__tags">
            <Tag tone="tint" icon={ShieldCheck}>
              צולם ב-<Num>{l.verifiedDate}</Num>
            </Tag>
            {l.match && (
              <Tag tone="success" icon={CircleCheck}>
                מתאים לפרופיל שלך
              </Tag>
            )}
          </div>
          <h1>{l.title}</h1>
          <p className="muted">
            כניסה ב-<Num>{l.entryDate}</Num> · חוזה ישיר מול בעל הדירה
          </p>
        </Card>

        <KeyFacts listing={l} />

        <LockedAddress />

        <section className="section">
          <h2>על הדירה</h2>
          <p>{l.description}</p>
        </section>

        <section className="section">
          <h2>מה יש בדירה</h2>
          <ul className="listing__amenities">
            {l.amenities.map((a, i) => {
              const Icon = amenityIcons[i % amenityIcons.length]
              return (
                <li key={a}>
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  {a}
                </li>
              )
            })}
          </ul>
        </section>

        <section className="section">
          <h2>דרישות בעל הדירה</h2>
          <Card className="stack">
            {l.requirements.map((r) => (
              <div key={r.label} className="listing__req">
                <CircleCheck size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>{r.label}</span>
                {r.value && (
                  <Num className="muted">{r.value}</Num>
                )}
              </div>
            ))}
          </Card>
        </section>

        <Card className="listing__ask">
          <div>
            <h3>שאלה על הדירה?</h3>
            <p className="muted">הבוט עונה מיד, רק לפי נתוני הדירה</p>
          </div>
          <Button to={`/l/${slug}/ask`} variant="secondary" size="small" icon={MessageCircle}>
            שאלה לבוט
          </Button>
        </Card>
      </div>

      <aside className="listing__aside">
        <BottomAction>
          <div className="listing__book">
            <div>
              <p className="listing__price">
                <Num>{l.price} ₪</Num>
              </p>
              <p className="muted">
                <Num>{freeSeats(l)}</Num> מקומות ב-<Num>{l.nextViewing.date}</Num>
              </p>
            </div>
            <Button to={bookingUrl(l)}>קביעת צפייה</Button>
          </div>
        </BottomAction>
      </aside>
    </div>
  )
}
