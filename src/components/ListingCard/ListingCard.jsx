import { Link } from 'react-router-dom'
import { ShieldCheck, CircleCheck, CalendarDays, ChevronLeft, MapPin } from 'lucide-react'
import Tag from '../Tag/Tag'
import Num from '../Num/Num'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import SaveButton from '../SaveButton/SaveButton'
import { bookingUrl, freeSeats } from '../../data/listings'
import './ListingCard.css'

/* Repeats on the home page, in search results and in the saved list. */
export default function ListingCard({ item, saved = false }) {
  const photo = item.photos[0]
  return (
    <article className="listing-card">
      <div className="listing-card__media">
        <Link to={`/l/${item.slug}`} aria-label={item.title}>
          <img src={photo.src} alt="" loading="lazy" />
        </Link>
        <span className="listing-card__verified">
          <Tag tone="success" icon={ShieldCheck}>
            מאומת
          </Tag>
        </span>
        <span className="listing-card__stamp">
          <PhotoStamp date={photo.date} time={photo.time} />
        </span>
        <span className="listing-card__save">
          <SaveButton initial={saved} />
        </span>
      </div>
      <div className="listing-card__body">
        <div className="listing-card__row">
          <p>
            <Num className="listing-card__price">{item.price} ₪</Num> <span className="muted">לחודש</span>
          </p>
          {item.match && (
            <Tag tone="success" icon={CircleCheck}>
              מתאים לך
            </Tag>
          )}
        </div>
        <h3>
          <Link to={`/l/${item.slug}`}>{item.title}</Link>
        </h3>
        <p className="muted listing-card__area">
          <MapPin size={14} strokeWidth={1.5} aria-hidden="true" /> {item.area}
        </p>
        <ul className="listing-card__facts">
          <li>
            <Num>{item.rooms}</Num> חדרים
          </li>
          <li>
            <Num>{item.sizeM2}</Num> מ"ר
          </li>
          <li>
            קומה <Num>{item.floor}</Num>
          </li>
        </ul>
        <Link to={bookingUrl(item)} className="listing-card__next">
          <CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>
            {item.nextViewing.day} <Num>{item.nextViewing.date} · {item.nextViewing.time}</Num> · <Num>{freeSeats(item)}</Num> מקומות
          </span>
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
