import { useState } from 'react'
import { Copy } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import Button from '../../components/Button/Button'
import Num from '../../components/Num/Num'
import { REPORT_PRICE } from '../../data/pricing'
import './HowItWorks.css'

const data = {
  landlord: [
    ['מצלמים את הדירה', 'וידאו קצר ושלוש תמונות מתוך האפליקציה. התאריך נשמר בשרת.', 'סלון · מטבח · חדר שינה · וידאו'],
    ['מפרסמים ומשתפים לינק', 'בוחרים מועד צפייה ושאלות סינון, ומוסיפים את הלינק לכל מודעה קיימת. הפרסום בחינם.', 'movein.co.il/l/bialik-12'],
    ['בוחרים שוכר ופותחים דוח כניסה', `רק עכשיו משלמים ${REPORT_PRICE} ₪, פעם אחת. ביציאה הדוח מראה מה השתנה.`, 'דוח כניסה · נחתם וננעל'],
  ],
  renter: [
    ['מוצאים דירה', 'בחיפוש של MoveIn, או דרך לינק שמופיע במודעה שראיתם. לא צריך להירשם כדי להסתכל.', 'movein.co.il/l/bialik-12'],
    ['עונים על כמה שאלות', 'כניסה, ערבות לחוזה, בעלי חיים. רואים מיד אם הדירה מתאימה.', 'מתאים לפרופיל שלך'],
    ['בוחרים זמן ומגיעים', 'הכתובת המלאה מופיעה אחרי האישור, עם תזכורת במייל.', 'ביאליק 12, דירה 4 · 18:00'],
  ],
}

export function HowItWorks() {
  const [who, setWho] = useState('landlord')
  return (
    <section className="lp-section how" id="how">
      <div className="wrap">
        <SectionHead center dark eyebrow="איך זה עובד" title={<>שלושה צעדים,<br />לכל צד בעסקה</>} />
        <div className="how-panel">
          <div className="how-toggle" role="tablist" aria-label="בחירת צד">
            <button role="tab" aria-selected={who === 'landlord'} className={who === 'landlord' ? 'on' : ''} onClick={() => setWho('landlord')}>בעלי דירות</button>
            <button role="tab" aria-selected={who === 'renter'} className={who === 'renter' ? 'on' : ''} onClick={() => setWho('renter')}>שוכרים</button>
          </div>
          <ol className="how-list" key={who}>
            {data[who].map(([t, d, code], i) => (
              <li className="how-step" key={t}>
                <div>
                  <span className="how-n"><Num>{i + 1}</Num></span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
                <div className="code-box"><span dir={code.startsWith('movein') ? 'ltr' : 'rtl'}>{code}</span><Copy size={14} aria-hidden="true" /></div>
              </li>
            ))}
          </ol>
          <div className="how-foot">
            <div>
              <b>כל מה שצריך זה חשבון MoveIn</b>
              <p>נרשמים עם קוד חד-פעמי למייל או עם Google, בלי סיסמה.</p>
            </div>
            <div className="btn-row">
              <Button to="/welcome" variant="secondary">הרשמה</Button>
              <Button to={who === 'landlord' ? '/listings/new/details' : '/search'}>{who === 'landlord' ? 'פרסום דירה בחינם' : 'חיפוש דירה'}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
