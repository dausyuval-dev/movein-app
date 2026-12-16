import Num from '../Num/Num'
import './DayPicker.css'

/* Row of date tiles. Selected = primary fill. */
export default function DayPicker({ days, value, onChange }) {
  return (
    <div className="day-picker" role="radiogroup" aria-label="בחירת יום">
      {days.map((d) => (
        <button
          key={d.id}
          type="button"
          role="radio"
          aria-checked={value === d.id}
          className={`day-picker__day ${value === d.id ? 'day-picker__day--active' : ''}`}
          onClick={() => onChange?.(d.id)}
        >
          <span className="day-picker__label">{d.label}</span>
          <Num className="day-picker__date">{d.date}</Num>
        </button>
      ))}
    </div>
  )
}
