import { SendHorizontal } from 'lucide-react'
import ChatBubble from '../components/ChatBubble/ChatBubble'
import Tag from '../components/Tag/Tag'
import Num from '../components/Num/Num'
import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import { getListing } from '../data/listings'
import { chat, suggestedQuestions } from '../data/bot'
import './AskBotPage.css'

/* Screen 11 – Q&A bot about one listing. Answers only from the listing data. */
export default function AskBotPage() {
  const listing = getListing(useParams().slug)
  if (!listing) return <NotFoundPage />
  return (
    <div className="ask">
      <div className="ask__head">
        <img src={listing.photos[0].src} alt="" className="ask__thumb" />
        <div>
          <h1 className="ask__title">שאלות על הדירה</h1>
          <p className="muted">
            {listing.area} · <Num>{listing.price} ₪</Num>
          </p>
        </div>
      </div>
      <Tag tone="neutral">עונה רק לפי נתוני הדירה</Tag>

      <div className="ask__suggested">
        {suggestedQuestions.map((q) => (
          <button key={q} type="button" className="ask__chip">
            {q}
          </button>
        ))}
      </div>

      <div className="ask__chat" aria-live="polite">
        {chat.map((m, i) => (
          <ChatBubble key={i} message={m} />
        ))}
        <div className="ask__typing" aria-label="הבוט מקליד">
          <span />
          <span />
          <span />
        </div>
      </div>

      <form className="ask__composer" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="sr-only">
          שאלה על הדירה
        </label>
        <input id="q" placeholder="שאלה על הדירה" />
        <button type="submit" aria-label="שליחה">
          <SendHorizontal size={18} strokeWidth={1.5} />
        </button>
      </form>
      <p className="muted ask__note">תשובות AI עלולות לטעות</p>
    </div>
  )
}
