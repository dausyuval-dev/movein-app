import { useState } from 'react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import Num from '../../components/Num/Num'
import { personas } from '../../data/site'
import './Personas.css'

/* Use scenarios from product planning (not real customers), landlords first */
export function Personas() {
  const [act, setAct] = useState(0)
  return (
    <section className="lp-section" id="stories">
      <div className="wrap">
        <SectionHead eyebrow="תרחישים" title="איך זה נראה ביום רגיל" side="הדמויות הן פרסונות מתכנון המוצר, לא לקוחות אמיתיים." />
        <div className="stories">
          {personas.map((p, i) => (
            <button key={p.name} className={`story ${act === i ? 'on' : ''}`} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)} onClick={() => setAct(i)} aria-expanded={act === i}>
              <img src={p.photo} alt="" loading="lazy" />
              <span className="story-shade" />
              <span className="story-top">
                <b className="story-name">{p.name}</b>
                <span className="story-big"><b><Num>{p.big}</Num></b><span>{p.bigL}</span></span>
              </span>
              <span className="story-text">{p.text}</span>
              <span className="story-role">{p.role}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
