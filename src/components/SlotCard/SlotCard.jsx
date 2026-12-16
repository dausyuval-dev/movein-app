import { Clock } from 'lucide-react'
import Num from '../Num/Num'
import Tag from '../Tag/Tag'
import './SlotCard.css'

/* One viewing time. Selected = highlight outline (the screen's one moment). Full = grey + struck. */
export default function SlotCard({ slot, selected = false, full = false, onSelect, dayLabel }) {
  const free = slot.capacity - slot.taken
  return (
    <button
      type="button"
      className={`slot-card ${selected ? 'slot-card--selected' : ''} ${full ? 'slot-card--full' : ''}`}
      onClick={onSelect}
      disabled={full}
      aria-pressed={selected}
    >
      <span className="slot-card__main">
        <span className="slot-card__time">
          {dayLabel && <>{dayLabel} · </>}
          <Num>{slot.time}</Num>
        </span>
        <span className="muted">{full ? `${slot.taken}/${slot.capacity} מקומות` : selected ? `נבחר · ${free} פנויים` : `פנוי · ${free} מקומות`}</span>
      </span>
      {full ? (
        <Tag tone="error">מלא</Tag>
      ) : (
        <span className="slot-card__seats">
          <Num>
            {slot.taken}/{slot.capacity}
          </Num>
        </span>
      )}
      {full && <Clock size={18} strokeWidth={1.5} className="slot-card__clock" aria-hidden="true" />}
    </button>
  )
}
