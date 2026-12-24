import { Check, Lock, MapPin } from 'lucide-react'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { Reveal } from '../../components/Reveal/Reveal'
import Num from '../../components/Num/Num'
import { photos } from '../../data/listings'
import './Booking.css'

export function Booking() {
  return (
    <section className="lp-section" id="booking">
      <div className="wrap">
        <SectionHead
          eyebrow="קביעת צפייה"
          title={<>קובעים צפייה<br />בלי עשרה טלפונים</>}
          side="בעל הדירה בוחר מתי, השוכרים בוחרים מקום. שאלות סינון קצרות מוודאות שמי שמגיע באמת מתאים."
        />
        <div className="bento bento-wide">
          <Reveal className="lp-card card-tint">
            <div className="phones">
              <div className="phone">
                <div className="ph-img"><img src={photos.livingSun} alt="" /></div>
                <b>ביאליק 12</b>
                <span className="small"><Num>5,800 ₪</Num> · 3 חדרים</span>
                <span className="ph-btn">קביעת צפייה</span>
              </div>
              <div className="phone">
                <b>כמה שאלות קצרות</b>
                {['כניסה עד פברואר', 'ערבות לחוזה', 'בלי בעלי חיים'].map((q, i) => (
                  <span key={q} className={`q ${i < 2 ? 'on' : ''}`}><Check size={12} /> {q}</span>
                ))}
                <span className="ph-btn dark">המשך</span>
              </div>
              <div className="phone">
                <span className="ph-ok"><Check size={20} /></span>
                <b>הצפייה נקבעה</b>
                <span className="small muted">יום ה׳ <Num>17.12 · 18:00</Num></span>
                <span className="addr"><MapPin size={12} /> ביאליק 12, דירה 4</span>
                <span className="ph-btn">הוספה ליומן</span>
              </div>
            </div>
            <h3>כל המסלול, מהלינק ועד הכתובת</h3>
            <p>מודעה, שאלות סינון, בחירת זמן ואישור. ארבעה מסכים, פחות מדקה.</p>
          </Reveal>
          <Reveal className="lp-card" delay={80}>
            <div className="match">
              <div className="row-between"><span>מתאימים</span><b className="blue"><Num>14</Num></b></div>
              <div className="bar"><i style={{ width: '74%' }} /></div>
              <div className="row-between"><span>לא מתאימים</span><b><Num>5</Num></b></div>
              <div className="bar"><i className="grey" style={{ width: '26%' }} /></div>
            </div>
            <h3>סינון לפני הצפייה, לא אחריה</h3>
            <p>בעל הדירה קובע 2 עד 3 שאלות. מי שלא מתאים מקבל תשובה מנומסת מיד.</p>
          </Reveal>
        </div>
        <div className="bento bento-3">
          <Reveal className="lp-card">
            <table className="slots-table">
              <thead><tr><th>מועד</th><th>נרשמו</th><th>מצב</th></tr></thead>
              <tbody>
                {[['ד׳ 16.12', '10/10', 'מלא'], ['ה׳ 17.12', '6/10', 'פתוח'], ['ו׳ 18.12', '2/10', 'פתוח']].map(([d, n, s]) => (
                  <tr key={d}><td>{d}</td><td><Num>{n}</Num></td><td><span className={`tag ${s === 'מלא' ? 'tag--error' : 'tag--success'}`}>{s}</span></td></tr>
                ))}
              </tbody>
            </table>
            <h3>מקומות שננעלים אוטומטית</h3>
            <p>כשצפייה מתמלאת היא נסגרת. אין שני אנשים על אותו מקום.</p>
          </Reveal>
          <Reveal className="lp-card" delay={80}>
            <div className="addr-demo">
              <span className="addr-before"><Lock size={13} /> רמת גן, רחוב ביאליק</span>
              <span className="addr-arrow" aria-hidden="true" />
              <span className="addr"><MapPin size={13} /> ביאליק 12, דירה 4, קומה 2</span>
            </div>
            <h3>הכתובת נחשפת רק אחרי אישור</h3>
            <p>פרטיות לבעל הדירה: אף אחד לא מגיע סתם לדלת.</p>
          </Reveal>
          <Reveal className="lp-card" delay={160}>
            <div className="mail">
              <p className="muted xsmall">מייל · היום <Num>17:00</Num></p>
              <b>תזכורת: צפייה מחר ב-<Num>18:00</Num></b>
              <div className="mail-btns"><span className="btn btn--primary btn--small">אגיע</span><span className="btn btn--secondary btn--small">ביטול</span></div>
            </div>
            <h3>תזכורות שמפנות מקום</h3>
            <p>יום לפני ושעה לפני. מי שמבטל מפנה מקום למישהו אחר.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
