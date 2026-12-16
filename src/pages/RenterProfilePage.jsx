import { useState } from 'react'
import { Lock } from 'lucide-react'
import Card from '../components/Card/Card'
import IconTile from '../components/IconTile/IconTile'
import TextField from '../components/TextField/TextField'
import Counter from '../components/Counter/Counter'
import Toggle from '../components/Toggle/Toggle'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import './RenterProfilePage.css'

/* Screen 5 – renter profile, filled once and used for automatic screening. */
export default function RenterProfilePage() {
  const [budget, setBudget] = useState(7000)
  return (
    <>
      <div className="profile__head">
        <div className="page-title">
          <h1>פרופיל התאמה</h1>
          <p className="muted">ממלאים פעם אחת לקביעת צפייה</p>
        </div>
        <div className="profile__ring" role="img" aria-label="הפרופיל הושלם ב-80 אחוז">
          <Num>80%</Num>
          <span>הושלם</span>
        </div>
      </div>

      <div className="stack">
        <Card className="profile__privacy" flat>
          <IconTile icon={Lock} />
          <p className="muted">הפרטים משמשים רק לבדיקת התאמה. בעל הדירה רואה רק 'מתאים / לא מתאים'.</p>
        </Card>

        <Card className="stack">
          <h2>פרטים אישיים</h2>
          <TextField id="name" label="שם מלא" defaultValue="דנה לוי" />
          <TextField id="phone" label="טלפון נייד" defaultValue="054-7123890" dir="ltr" inputMode="tel" />
          <TextField id="date" label="תאריך כניסה מבוקש" type="date" defaultValue="2027-01-01" />
        </Card>

        <Card className="stack">
          <div className="section-head">
            <h2>טווח תקציב חודשי</h2>
            <span className="profile__budget">
              <Num>4,000 – {budget.toLocaleString('en-US')} ₪</Num>
            </span>
          </div>
          <label htmlFor="budget" className="sr-only">
            תקציב מקסימלי
          </label>
          <input id="budget" type="range" min="3000" max="10000" step="100" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="profile__range" />
          <div className="profile__range-labels muted">
            <Num>3,000 ₪</Num>
            <Num>10,000+ ₪</Num>
          </div>
          <hr className="profile__divider" />
          <Counter label="מספר דיירים בדירה" hint="כולל שותפים או ילדים" initial={2} max={8} />
        </Card>

        <Card className="stack">
          <h2>עוד פרטים להתאמה</h2>
          <Toggle label="יש לי חיית מחמד" />
          <Toggle label="יש לי ערבות לחוזה" defaultOn />
          <Toggle label="הסכמה לשמירת הפרטים לצורך התאמה בלבד" defaultOn />
        </Card>
      </div>

      <BottomAction withTabs>
        <Button to="/search" full>
          שמירה והמשך לחיפוש
        </Button>
      </BottomAction>
    </>
  )
}
