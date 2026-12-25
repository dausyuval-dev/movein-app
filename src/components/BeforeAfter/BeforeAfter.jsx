import Tag from '../Tag/Tag'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import './BeforeAfter.css'

/* One room at move-in and at move-out, side by side, with what changed in words. */
export default function BeforeAfter({ room }) {
  return (
    <article className={`before-after ${room.changed ? 'before-after--changed' : ''}`}>
      <div className="before-after__head">
        <h3>{room.name}</h3>
        <Tag tone={room.changed ? 'warning' : 'success'}>{room.changed ? 'יש שינוי' : 'ללא שינוי'}</Tag>
      </div>
      <div className="before-after__photos">
        <figure>
          <span className="before-after__photo">
            <img src={room.img} alt={`${room.name} בכניסה`} loading="lazy" />
            <PhotoStamp date={room.entry.date} icon={false} />
          </span>
          <figcaption>
            <span className="muted">כניסה</span> {room.entry.condition}
          </figcaption>
        </figure>
        <figure>
          <span className="before-after__photo before-after__photo--exit">
            <img src={room.img} alt={`${room.name} ביציאה`} loading="lazy" />
            <PhotoStamp date={room.exit.date} icon={false} />
          </span>
          <figcaption>
            <span className="muted">יציאה</span> {room.exit.condition}
          </figcaption>
        </figure>
      </div>
      {room.note && <p className="before-after__note">{room.note}</p>}
    </article>
  )
}
