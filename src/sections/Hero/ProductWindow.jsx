import { useState } from 'react'
import {
  BadgeCheck, CalendarDays, Camera, Check, ClipboardCheck, Heart, Lock, MapPin, MessageCircle, Share2, Users,
} from 'lucide-react'
import Button from '../../components/Button/Button'
import LogoIcon from '../../components/LogoIcon/LogoIcon'
import Num from '../../components/Num/Num'
import PhotoStamp from '../../components/PhotoStamp/PhotoStamp'
import { photos } from '../../data/listings'

const TABS = [
  { id: 'dash', label: 'לוח בעל הדירה', icon: Users },
  { id: 'listing', label: 'מודעה מאומתת', icon: BadgeCheck },
  { id: 'booking', label: 'קביעת צפייה', icon: CalendarDays },
  { id: 'report', label: 'דוח מצב חתום', icon: ClipboardCheck },
  { id: 'chat', label: 'שאלות על הדירה', icon: MessageCircle },
]

/* Product preview with 5 tabs (user-controlled, no auto-rotation) */
export function ProductWindow() {
  const [tab, setTab] = useState('dash')
  return (
    <div className="pw">
      <div className="pw-tabs" role="tablist" aria-label="תצוגת המוצר">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
            <t.icon size={15} strokeWidth={1.7} /> {t.label}
          </button>
        ))}
      </div>
      <div className="pw-body">
        <aside className="pw-side">
          <div className="row-between"><b>המסלול של אבי</b><span className="live-dot">מחובר</span></div>
          <div className="pw-bubble">יש לי דירת 3 חדרים ברמת גן, פנויה מפברואר. מאיפה מתחילים?</div>
          <p className="pw-note">MoveIn דואגת לכל השאר:</p>
          <ul className="pw-steps">
            {['צילום מאומת ופרסום בחינם', 'סינון לפי הדרישות שלך', 'ערב צפייה אחד, יום ה׳', 'דוח כניסה חתום עם השוכר'].map((s) => (
              <li key={s}><Check size={12} strokeWidth={3} /> {s}</li>
            ))}
          </ul>
          <div className="pw-input">תשובה אחת לכל המתעניינים...</div>
        </aside>
        <div className="pw-canvas" key={tab} role="tabpanel">
          {tab === 'listing' && <MockListing />}
          {tab === 'booking' && <MockBooking />}
          {tab === 'dash' && <MockDash />}
          {tab === 'report' && <MockReport />}
          {tab === 'chat' && <MockChat />}
        </div>
      </div>
    </div>
  )
}

function Crumb({ children, action }) {
  return (
    <div className="mk-crumb">
      <LogoIcon size={18} />
      <span className="muted">MoveIn</span> / <b>{children}</b>
      {action && <span className="mk-crumb-act">{action}</span>}
    </div>
  )
}

function MockListing() {
  return (
    <div className="mk">
      <Crumb action="שיתוף לינק">ביאליק 12, רמת גן</Crumb>
      <div className="mk-listing">
        <div className="mk-gallery">
          <div className="mk-photo big">
            <img src={photos.livingSun} alt="סלון מואר" />
            <PhotoStamp date="02.12" time="10:43" />
            <span className="mk-photo-acts"><Heart size={14} /><Share2 size={14} /></span>
          </div>
          <div className="mk-photo"><img src={photos.kitchen} alt="מטבח" /></div>
          <div className="mk-photo"><img src={photos.bedroom} alt="חדר שינה" /></div>
        </div>
        <div className="mk-info">
          <div className="tags">
            <span className="tag tag--success"><BadgeCheck size={13} /> צולם ב-<Num>02.12</Num></span>
            <span className="tag tag--tint"><Check size={13} /> מתאים לפרופיל שלך</span>
          </div>
          <h4>3 חדרים מוארת ברחוב ביאליק</h4>
          <p className="muted small"><MapPin size={13} /> רמת גן · כתובת מלאה אחרי קביעת צפייה <Lock size={12} /></p>
          <p className="mk-price"><Num>5,800 ₪</Num><span className="muted small"> לחודש</span></p>
          <div className="mk-facts"><span><b>75</b> מ״ר</span><span>קומה <Num>2/4</Num></span><span>מעלית</span><span>ממ״ד</span></div>
          <Button to="/l/bialik-12/book" full>קביעת צפייה</Button>
          <p className="muted xsmall center">4 מקומות פנויים ביום ה׳ <Num>17.12</Num></p>
        </div>
      </div>
    </div>
  )
}

function MockBooking() {
  const slots = [['ד׳', '16.12', '18:00', 'full'], ['ה׳', '17.12', '18:00', 'pick'], ['ו׳', '18.12', '10:00', ''], ['שבת', '19.12', '11:00', '']]
  return (
    <div className="mk">
      <Crumb action="שלב 2 מתוך 3">קביעת צפייה</Crumb>
      <div className="mk-book">
        <div>
          <h4>בחרו זמן לצפייה קבוצתית</h4>
          <p className="muted small">עד 10 מתעניינים בכל צפייה. מי שמתאים לדרישות מאושר מיד.</p>
          <div className="slots">
            {slots.map(([d, date, h, s]) => (
              <div key={date} className={`slot ${s}`}>
                <span className="muted xsmall">{d === 'שבת' ? d : `יום ${d}`}</span>
                <b><Num>{date}</Num></b>
                <span><Num>{h}</Num></span>
                <span className="xsmall">{s === 'full' ? 'מלא' : s === 'pick' ? 'נבחר' : <Num>6/10</Num>}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mk-side-card">
          <p className="muted xsmall">סיכום</p>
          <b>ביאליק 12, רמת גן</b>
          <p className="small"><CalendarDays size={13} /> יום ה׳ <Num>17.12 · 18:00</Num></p>
          <p className="small"><Users size={13} /> עוד 4 מקומות</p>
          <div className="addr-reveal"><MapPin size={13} /> הכתובת תופיע כאן אחרי האישור</div>
          <Button to="/l/bialik-12/booked" full>אישור צפייה</Button>
        </div>
      </div>
    </div>
  )
}

function MockDash() {
  const stats = [['צפיות במודעה', '23', '+5 מאתמול'], ['מתאימים', '14', 'מתוך 19 פניות'], ['קבעו צפייה', '6', 'מתוך 10 מקומות']]
  const people = [['מאיה ל.', 'סטודנטית · ערבות לחוזה', 'מתאימה', 'success'], ['דניאל כ.', 'זוג · כניסה גמישה', 'מתאים', 'success'], ['נועה ש.', 'עם חתול', 'לבדיקה', 'warning']]
  return (
    <div className="mk">
      <Crumb action="פעילה">הדירות שלי</Crumb>
      <div className="mk-stats">
        {stats.map(([l, v, s]) => (
          <div key={l}><span className="muted xsmall">{l}</span><b className="big-num"><Num>{v}</Num></b><span className="xsmall ok-text">{s}</span></div>
        ))}
      </div>
      <div className="mk-people">
        {people.map(([n, d, s, k]) => (
          <div key={n} className="person">
            <span className="avatar">{n[0]}</span>
            <div><b className="small">{n}</b><p className="muted xsmall">{d}</p></div>
            <span className={`tag tag--${k}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MockReport() {
  const rooms = [['סלון', 'תקין', 'success', photos.livingSun], ['מטבח', 'בלאי סביר', 'warning', photos.kitchen], ['חדר שינה', 'תקין', 'success', photos.bedroom], ['אמבטיה', 'נזק קל בברז', 'error', null]]
  return (
    <div className="mk">
      <Crumb action="נעול">דוח מצב בכניסה</Crumb>
      <div className="mk-report">
        <ul>
          {rooms.map(([r, s, k, img], i) => (
            <li key={r}>
              <span className="room-thumb">{img ? <img src={img} alt="" /> : <Camera size={14} />}</span>
              <b className="small">{r}</b>
              <span className={`tag tag--${k}`}>{s}</span>
              <PhotoStamp date="01.02" time={`09:1${i}`} icon={false} />
            </li>
          ))}
        </ul>
        <div className="seal">
          <div className="seal-ring"><Lock size={22} /></div>
          <b>נחתם וננעל</b>
          <p className="muted xsmall">שני הצדדים חתמו ב-<Num>01.02.2027</Num>. אי אפשר לשנות.</p>
        </div>
      </div>
    </div>
  )
}

function MockChat() {
  return (
    <div className="mk">
      <Crumb>שאלות על ביאליק 12</Crumb>
      <div className="mk-chat">
        <div className="msg me">יש חניה בבניין?</div>
        <div className="msg bot">כן, חניה אחת בטאבו ומחסן קטן. <span className="muted xsmall">מתוך פרטי המודעה</span></div>
        <div className="msg me">אפשר להכניס מכונת כביסה לחדר הרחצה?</div>
        <div className="msg bot">אין לי תשובה בפרטי הדירה, אז העברתי את השאלה לבעל הדירה. תקבלו מייל כשהוא יענה.</div>
      </div>
    </div>
  )
}
