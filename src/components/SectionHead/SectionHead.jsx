import { Reveal } from '../Reveal/Reveal'
import './SectionHead.css'

/* eyebrow + title (+ side text) — split layout or centered */
export function SectionHead({ eyebrow, title, side, center = false, dark = false, children }) {
  return (
    <div className={`shead ${center ? 'shead-center' : 'shead-split'} ${dark ? 'shead-dark' : ''}`}>
      <Reveal>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {center && side && <p className="shead-lead">{side}</p>}
        {center && children}
      </Reveal>
      {!center && (side || children) && (
        <Reveal delay={100} className="shead-side">
          {side && <p>{side}</p>}
          {children}
        </Reveal>
      )}
    </div>
  )
}
