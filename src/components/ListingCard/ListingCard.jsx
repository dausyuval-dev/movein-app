import { Link } from 'react-router-dom'
import { Heart, ShieldCheck, CircleCheck, CalendarDays, ChevronLeft } from 'lucide-react'
import Tag from '../Tag/Tag'
import Num from '../Num/Num'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import './ListingCard.css'

/* Repeats in search results and saved list. */
export default function ListingCard({ item }) {
  const photo = item.photo ?? item.photos?.[0]?.src
  return (
    <article className="listing-card">
      <Link to={`/l/${item.slug}`} className="listing-card__media">
        <img src={photo} alt={item.title} />
        <span className="listing-card__verified">
          <Tag tone="neutral" icon={ShieldCheck}>
            מאומת · <Num>{item.verifiedDate}</Num>
          </Tag>
        </span>
        <span className="listing-card__stamp">
          <PhotoStamp date={item.verifiedDate} time="10:43" />
        </span>
      </Link>
      <button type="button" className="listing-card__save" aria-label="שמירה">
        <Heart size={18} strokeWidth={1.5} />
      </button>
      <div className="listing-card__body">
        <div className="listing-card__row">
          <div>
            <p className="price">
              <Num>{item.price} ₪</Num>
            </p>
            <h3>{item.area}</h3>
            <p className="muted">
              <Num>{item.rooms}</Num> חד' · <Num>{item.sizeM2}</Num> מ"ר · קומה <Num>{item.floor}</Num>
            </p>
          </div>
          {item.match && (
            <Tag tone="success" icon={CircleCheck}>
              מתאים לך
            </Tag>
          )}
        </div>
        <Link to={`/l/${item.slug}/book`} className="listing-card__next">
          <CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>
            צפייה ב-<Num>{item.nextViewing.date}</Num> · <Num>{item.nextViewing.seats}</Num> מקומות
          </span>
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
