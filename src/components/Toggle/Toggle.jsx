import { useState } from 'react'
import './Toggle.css'

/* Local on/off switch. Nothing is saved (static frontend). */
export default function Toggle({ label, icon: Icon, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <label className="toggle-row">
      {Icon && <Icon size={18} strokeWidth={1.5} aria-hidden="true" />}
      <span className="toggle-row__label">{label}</span>
      <button type="button" role="switch" aria-checked={on} className={`toggle ${on ? 'toggle--on' : ''}`} onClick={() => setOn(!on)}>
        <span className="toggle__knob" />
      </button>
    </label>
  )
}
