import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Lock, Check, Video, X, Plus, Lightbulb, CalendarDays, Trash2, CirclePlus, MessageSquare, CircleCheck, Circle, CreditCard, ArrowLeft } from 'lucide-react'
import Stepper from '../components/Stepper/Stepper'
import TextField from '../components/TextField/TextField'
import Card from '../components/Card/Card'
import IconTile from '../components/IconTile/IconTile'
import Tag from '../components/Tag/Tag'
import DayPicker from '../components/DayPicker/DayPicker'
import Counter from '../components/Counter/Counter'
import CheckList from '../components/CheckList/CheckList'
import PhotoStamp from '../components/PhotoStamp/PhotoStamp'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import { publishSteps, plans, publishedSlots, features } from '../data/landlord'
import { roomImages } from '../data/listings'
import './PublishPage.css'

const STEP_IDS = ['details', 'photos', 'slots', 'payment']
const pubDays = [
  { id: 'thu', label: "ה'", date: '17.12' },
  { id: 'fri', label: "ו'", date: '18.12' },
  { id: 'sat', label: "ש'", date: '19.12' },
  { id: 'sun', label: "א'", date: '20.12' },
]

/* Screens 17–20 – 4-step publish wizard: /listings/new/:step */
export default function PublishPage() {
  const { step } = useParams()
  const index = STEP_IDS.indexOf(step)
  if (index === -1) return <Navigate to="/listings/new/details" replace />

  const content = [<Details key="d" />, <Photos key="p" />, <Slots key="s" />, <Payment key="pay" />][index]
  const next = index < 3 ? `/listings/new/${STEP_IDS[index + 1]}` : '/listings/new/published'
  const cta = ['המשך לצילום', 'המשך למועדים', 'המשך לתשלום', 'תשלום ופרסום'][index]

  return (
    <>
      <Stepper steps={publishSteps.map((s, i) => `${s} ${i === index ? i + 1 : ''}`.trim())} current={index} />
      {content}
      <BottomAction>
        <Button to={next} icon={index === 3 ? Lock : ArrowLeft} full>
          {cta}
        </Button>
      </BottomAction>
    </>
  )
}

function Details() {
  const [selected, setSelected] = useState(['מעלית', 'חניה', 'מזגן', 'ממ"ד'])
  const toggle = (f) => setSelected(selected.includes(f) ? selected.filter((x) => x !== f) : [...selected, f])
  return (
    <>
      <div className="page-title">
        <h1>פרטי הדירה ודרישות</h1>
        <p className="muted">ממלאים פעם אחת, והמערכת מסננת עבורך</p>
      </div>
      <div className="stack">
        <Card className="stack">
          <TextField id="addr" label="כתובת מלאה" defaultValue="ביאליק 12, דירה 4, רמת גן" hint="יוצג רק למי שקבע צפייה" />
          <TextField id="rent" label="שכר דירה חודשי (₪)" placeholder="לדוגמה: 5800" inputMode="numeric" error="יש להזין שכר דירה" />
          <div className="publish__row3">
            <TextField id="rooms" label="חדרים" defaultValue="3" inputMode="numeric" />
            <TextField id="size" label='שטח (מ"ר)' defaultValue="75" inputMode="numeric" />
            <TextField id="floor" label="קומה" defaultValue="2" inputMode="numeric" />
          </div>
          <TextField id="entry" label="תאריך כניסה" type="date" defaultValue="2027-02-01" />
        </Card>
        <Card className="stack">
          <h2>מאפייני הדירה</h2>
          <div className="publish__chips">
            {features.map((f) => {
              const on = selected.includes(f)
              return (
                <button key={f} type="button" className={`publish__chip ${on ? 'publish__chip--on' : ''}`} aria-pressed={on} onClick={() => toggle(f)}>
                  {on && <Check size={14} strokeWidth={1.5} aria-hidden="true" />}
                  {f}
                </button>
              )
            })}
          </div>
        </Card>
        <Card className="stack">
          <h2>דרישות סינון לשוכרים</h2>
          <CheckList items={['תקציב חודשי לפחות כשכר הדירה', 'תאריך כניסה עד חודש מהמועד', 'ערבות לחוזה']} />
        </Card>
      </div>
    </>
  )
}

function Photos() {
  const photos = [roomImages.living, roomImages.kitchen, roomImages.bedroom, roomImages.living]
  return (
    <>
      <div className="page-title">
        <h1>צילום מאומת באפליקציה</h1>
        <p className="muted">סיור וידאו קצר ותמונות עם חותמת תאריך</p>
      </div>
      <div className="stack">
        <Card className="publish__video">
          <IconTile icon={Video} />
          <div className="publish__video-text">
            <h3>
              סיור וידאו <Num>60</Num> שניות
            </h3>
            <p className="muted">צולם באפליקציה · חובה לפרסום</p>
          </div>
          <Tag tone="success">צולם</Tag>
        </Card>

        <div className="section-head">
          <h2>תמונות הדירה</h2>
          <Tag tone="success">
            <Num>3</Num> מינימום
          </Tag>
        </div>
        <div className="publish__photos">
          {photos.map((src, i) => (
            <div key={i} className="publish__photo">
              <img src={src} alt={`תמונה ${i + 1}`} />
              <button type="button" className="publish__remove" aria-label="הסרת תמונה">
                <X size={14} strokeWidth={1.5} />
              </button>
              <span className="publish__stamp">
                <PhotoStamp date="02.12" />
              </span>
            </div>
          ))}
          <button type="button" className="publish__add">
            <Plus size={20} strokeWidth={1.5} aria-hidden="true" />
            עוד תמונה
          </button>
        </div>

        <Card className="publish__tip" flat>
          <IconTile icon={Lightbulb} />
          <p className="muted">טיפ: צלמו באור יום עם תריסים פתוחים. התאריך מוטבע אוטומטית ומעלה את המקום שלכם בחיפוש.</p>
        </Card>
      </div>
    </>
  )
}

function Slots() {
  const [day, setDay] = useState('thu')
  return (
    <>
      <div className="page-title">
        <h1>מועדי צפייה ושאלות לבוט</h1>
        <p className="muted">צפייה מרוכזת אחת חוסכת עשרות שיחות טלפון</p>
      </div>
      <div className="stack">
        <Card className="stack">
          <h2>הוספת מועד צפייה קבוצתית</h2>
          <DayPicker days={pubDays} value={day} onChange={setDay} />
          <div className="publish__row2">
            <TextField id="time" label="שעת התחלה" type="time" defaultValue="18:00" />
            <Counter label="מקסימום מקומות" hint="1–15" initial={10} max={15} />
          </div>
          <Button variant="secondary" icon={CirclePlus} full>
            הוספת מועד לרשימה
          </Button>
        </Card>

        <h2 className="publish__subhead">
          מועדים שנוספו (<Num>{publishedSlots.length}</Num>)
        </h2>
        {publishedSlots.map((s) => (
          <Card key={s.id} className="publish__slot">
            <IconTile icon={CalendarDays} />
            <div className="publish__slot-text">
              <h3>
                {s.day} · <Num>{s.date} · {s.time}</Num>
              </h3>
              <p className="muted">
                עד <Num>{s.capacity}</Num> שוכרים בקבוצה
              </p>
            </div>
            <button type="button" className="publish__icon-btn" aria-label="מחיקת מועד">
              <Trash2 size={18} strokeWidth={1.5} />
            </button>
          </Card>
        ))}

        <Card className="stack">
          <h2 className="publish__bot">
            <MessageSquare size={18} strokeWidth={1.5} aria-hidden="true" /> תשובות לבוט
          </h2>
          <TextField id="pets" label="חיות מחמד?" defaultValue="מותר כלב או חתול קטן בתיאום מראש" />
          <TextField id="arnona" label="כמה ארנונה?" defaultValue="כ-450 ₪ לחודשיים" />
        </Card>
      </div>
    </>
  )
}

function Payment() {
  const [plan, setPlan] = useState('plus')
  return (
    <>
      <div className="publish__pay-title">
        <div className="page-title">
          <h1>בחירת מסלול ופרסום</h1>
          <p className="muted">תשלום חד-פעמי, בלי עמלת תיווך</p>
        </div>
        <IconTile icon={CreditCard} size="large" />
      </div>
      <div className="stack" role="radiogroup" aria-label="מסלול">
        {plans.map((p) => {
          const on = plan === p.id
          return (
            <button key={p.id} type="button" role="radio" aria-checked={on} className={`publish__plan ${on ? 'publish__plan--on' : ''}`} onClick={() => setPlan(p.id)}>
              <span className="publish__plan-head">
                {on ? <CircleCheck size={22} strokeWidth={1.5} className="publish__plan-check" /> : <Circle size={22} strokeWidth={1.5} className="publish__plan-radio" />}
                <span className="publish__plan-name">
                  <span>{p.name}</span>
                  <span className="muted">{p.note}</span>
                </span>
                <Num className="publish__plan-price">{p.price} ₪</Num>
              </span>
              {on && p.features.length > 0 && <CheckList items={p.features} />}
            </button>
          )
        })}

        <Card className="stack">
          <div className="section-head">
            <h2>פרטי תשלום</h2>
            <Tag tone="neutral">תשלום דמו לצורכי הקורס</Tag>
          </div>
          <TextField id="card" label="מספר כרטיס" defaultValue="•••• 1924" dir="ltr" />
          <div className="publish__row2">
            <TextField id="exp" label="תוקף" defaultValue="08/28" dir="ltr" />
            <TextField id="cvv" label="CVV" defaultValue="•••" dir="ltr" />
          </div>
        </Card>
      </div>
    </>
  )
}
