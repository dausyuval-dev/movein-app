import { Check } from 'lucide-react'
import PhotoStamp from '../PhotoStamp/PhotoStamp'
import './SidePanel.css'

/* Photo panel next to a form or flow on desktop: one promise and up to three facts. */
export default function SidePanel({ photo, title, points = [], stamp }) {
  return (
    <aside className="side-panel" aria-label={title}>
      <img src={photo} alt="" className="side-panel__photo" />
      {stamp && (
        <span className="side-panel__stamp">
          <PhotoStamp date={stamp.date} time={stamp.time} />
        </span>
      )}
      <div className="side-panel__text">
        <p className="side-panel__title">{title}</p>
        <ul>
          {points.map((p) => (
            <li key={p}>
              <Check size={18} strokeWidth={1.5} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
