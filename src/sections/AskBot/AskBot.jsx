import { useEffect, useState } from 'react'
import { Check, Send, Users } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { useSeen } from '../../components/Reveal/Reveal'
import { photos } from '../../data/listings'
import './AskBot.css'

const QUESTION = 'האם הדירה מתאימה לזוג עם חתול?'

/* Q&A bot that answers only from the listing details */
export function AskBot() {
  const [ref, seen] = useSeen(0.4)
  const [typed, setTyped] = useState('')
  const [answered, setAnswered] = useState(false)
  useEffect(() => {
    if (!seen) return
    let i = 0
    const t = setInterval(() => {
      i++
      setTyped(QUESTION.slice(0, i))
      if (i >= QUESTION.length) {
        clearInterval(t)
        setTimeout(() => setAnswered(true), 500)
      }
    }, 40)
    return () => clearInterval(t)
  }, [seen])
  return (
    <section className="lp-section lp-ask" id="ask" ref={ref}>
      <div className="wrap-narrow center">
        <SectionHead center eyebrow="שאלות על הדירה" title={<>שואלים את הדירה,<br />לא את בעל הדירה</>} side="תשובות מיידיות מתוך פרטי המודעה. מה שהבוט לא יודע עובר לבעל הדירה, והתשובה נשמרת לבאים." />
        <div className="ask-input" aria-hidden="true">
          <span>{typed}<i className="caret" /></span>
          <span className={`ask-send ${typed.length === QUESTION.length ? 'ready' : ''}`}><Send size={15} /></span>
        </div>
        <div className={`ask-phone ${answered ? 'show' : ''}`}>
          <div className="ph-notch" />
          <div className="ask-img"><img src={photos.brightRoom} alt="חדר מואר בדירה" loading="lazy" /></div>
          <b>ביאליק 12, רמת גן</b>
          <div className="msg bot">בעל הדירה כתב שחיות מחמד קטנות מותרות, בתנאי שיש ערבות לחוזה.</div>
          <div className="ask-facts">
            <span><Check size={12} /> חיות מחמד: מותר</span>
            <span><Check size={12} /> מתאים לזוג</span>
            <span><Users size={12} /> 4 מקומות ביום ה׳</span>
          </div>
          <span className="ask-btn">קביעת צפייה</span>
        </div>
      </div>
    </section>
  )
}
