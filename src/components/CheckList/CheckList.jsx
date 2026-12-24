import { CircleCheck } from 'lucide-react'
import './CheckList.css'

/* List of passed checks / included features, each with a green check icon. */
export default function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={typeof item === 'string' ? item : item.label}>
          <CircleCheck size={18} strokeWidth={1.5} aria-hidden="true" />
          <span>{typeof item === 'string' ? item : item.text}</span>
        </li>
      ))}
    </ul>
  )
}
