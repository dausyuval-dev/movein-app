import Tag from '../Tag/Tag'
import Num from '../Num/Num'
import './RoomRow.css'

/* One room in the condition report summary: thumbnail, name, photo count, condition tag. */
export default function RoomRow({ room }) {
  return (
    <div className="room-row">
      <img src={room.img} alt="" className="room-row__img" />
      <div className="room-row__body">
        <h3>{room.name}</h3>
        <p className="muted">
          <Num>{room.photos}</Num> תמונות
        </p>
      </div>
      <Tag tone={room.tone}>{room.condition}</Tag>
    </div>
  )
}
