import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import './TextPage.css'

/* Shared layout for privacy / accessibility / terms */
export function TextPage({ title, updated, children }) {
  return (
    <article className="textpage wrap-narrow">
      <Link to="/" className="tp-back"><ChevronRight size={16} /> חזרה לדף הבית</Link>
      <h1>{title}</h1>
      {updated && <p className="muted small">עדכון אחרון: <bdi dir="ltr">{updated}</bdi></p>}
      <div className="tp-body">{children}</div>
    </article>
  )
}
