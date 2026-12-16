import { useState } from 'react'
import './Segmented.css'

/* Single-choice control (e.g. room condition: תקין / בלאי סביר / פגום). */
export default function Segmented({ options, defaultValue, label }) {
  const [value, setValue] = useState(defaultValue ?? options[0])
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          role="radio"
          aria-checked={value === opt}
          className={`segmented__option ${value === opt ? 'segmented__option--active' : ''}`}
          onClick={() => setValue(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
