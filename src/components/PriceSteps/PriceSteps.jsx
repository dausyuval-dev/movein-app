import Num from '../Num/Num'
import { landlordSteps } from '../../data/pricing'
import './PriceSteps.css'

/* What the landlord pays at each stage: 0, 0, and one payment only after finding a renter. */
export default function PriceSteps() {
  return (
    <ol className="price-steps">
      {landlordSteps.map((s) => (
        <li key={s.title} className={s.price === '0' ? '' : 'price-steps__paid'}>
          <span className="price-steps__text">
            <b>{s.title}</b>
            <span className="muted">{s.text}</span>
          </span>
          <Num className="price-steps__price">{s.price} ₪</Num>
        </li>
      ))}
    </ol>
  )
}
