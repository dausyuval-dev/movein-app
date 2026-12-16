import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import Num from '../Num/Num'
import './Counter.css'

/* − value + stepper (occupants, viewing capacity). Local state only. */
export default function Counter({ label, hint, initial = 1, min = 1, max = 15 }) {
  const [value, setValue] = useState(initial)
  return (
    <div className="counter">
      <div>
        <p className="counter__label">{label}</p>
        {hint && <p className="muted">{hint}</p>}
      </div>
      <div className="counter__controls">
        <button type="button" onClick={() => setValue(Math.min(max, value + 1))} aria-label="הוספה" className="counter__btn counter__btn--plus">
          <Plus size={18} strokeWidth={1.5} />
        </button>
        <Num className="counter__value">{value}</Num>
        <button type="button" onClick={() => setValue(Math.max(min, value - 1))} aria-label="הפחתה" className="counter__btn">
          <Minus size={18} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
