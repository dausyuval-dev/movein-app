import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from '../../components/Reveal/Reveal'
import { faq } from '../../data/site'
import './Faq.css'

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="lp-section" id="faq">
      <div className="wrap faq">
        <Reveal>
          <p className="eyebrow">שאלות נפוצות</p>
          <h2>כל מה שרציתם<br />לשאול לפני</h2>
          <p className="muted faq-lead">לא מצאתם תשובה? שאלו את הבוט בעמוד של כל דירה.</p>
        </Reveal>
        <div className="faq-list">
          {faq.map(([q, a], i) => (
            <div key={q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <h3>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>
                  {q} <Plus size={18} aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-a" id={`faq-${i}`}><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
