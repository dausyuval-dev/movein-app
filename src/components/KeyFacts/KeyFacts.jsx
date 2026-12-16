import Num from '../Num/Num'
import './KeyFacts.css'

/* Three key facts: price, rooms, size. */
export default function KeyFacts({ listing }) {
  const facts = [
    { value: `${listing.price} ₪`, label: 'לחודש' },
    { value: listing.rooms, label: 'חדרים' },
    { value: `${listing.sizeM2} מ"ר`, label: `קומה ${listing.floor}` },
  ]
  return (
    <div className="key-facts">
      {facts.map((f) => (
        <div key={f.label} className="key-facts__item">
          <Num className="key-facts__value">{f.value}</Num>
          <span className="muted">{f.label}</span>
        </div>
      ))}
    </div>
  )
}
