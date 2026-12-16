import { Check } from 'lucide-react'
import './Stepper.css'

/* Pill steps, right to left. Done = ✓ muted, current = primary fill. */
export default function Stepper({ steps, current }) {
  return (
    <ol className="stepper" aria-label="שלבים">
      {steps.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        return (
          <li key={label} className={`stepper__step stepper__step--${state}`} aria-current={state === 'current' ? 'step' : undefined}>
            {label}
            {state === 'done' && <Check size={14} strokeWidth={1.5} aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}
