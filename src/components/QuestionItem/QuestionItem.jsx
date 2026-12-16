import Button from '../Button/Button'
import './QuestionItem.css'

/* A renter question the bot could not answer – the landlord replies. */
export default function QuestionItem({ q }) {
  return (
    <div className="question-item">
      <span className="question-item__avatar" aria-hidden="true">
        {q.initial}
      </span>
      <div className="question-item__body">
        <p className="question-item__name">
          {q.name} <span className="muted">· {q.time}</span>
        </p>
        <p className="question-item__text">{q.text}</p>
      </div>
      <Button variant="secondary" size="small">
        מענה
      </Button>
    </div>
  )
}
