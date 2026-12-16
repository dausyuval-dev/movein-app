import QuestionItem from '../components/QuestionItem/QuestionItem'
import { questions } from '../data/landlord'

/* Landlord tab "שאלות" – reuses QuestionItem. */
export default function QuestionsPage() {
  return (
    <>
      <div className="page-title">
        <h1>שאלות משוכרים</h1>
        <p className="muted">שאלות שהבוט לא ידע לענות עליהן</p>
      </div>
      <div className="stack">
        {questions.map((q) => (
          <QuestionItem key={q.id} q={q} />
        ))}
      </div>
    </>
  )
}
