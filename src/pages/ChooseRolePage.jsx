import { useState } from 'react'
import { Search, KeyRound, CircleCheck, Circle } from 'lucide-react'
import IconTile from '../components/IconTile/IconTile'
import Tag from '../components/Tag/Tag'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import './ChooseRolePage.css'

const roles = [
  { id: 'renter', title: 'אני מחפש דירה', text: 'גלישה, שאלות לבוט וקביעת צפייה', tag: 'חינם', tone: 'success', icon: Search, next: '/me/profile' },
  { id: 'landlord', title: 'אני משכיר דירה', text: 'פרסום ישיר וסינון אוטומטי', tag: 'תשלום חד-פעמי לפרסום', tone: 'tint', icon: KeyRound, next: '/dashboard?state=empty' },
]

/* Screen 4 – choose role (can be changed later in settings) */
export default function ChooseRolePage() {
  const [role, setRole] = useState('renter')
  const next = roles.find((r) => r.id === role).next
  return (
    <>
      <div className="page-title">
        <h1>
          איך תשתמש ב-<bdi dir="ltr">MoveIn</bdi>?
        </h1>
        <p className="muted">אפשר להחליף תפקיד בכל רגע בהגדרות</p>
      </div>
      <div className="stack" role="radiogroup" aria-label="בחירת תפקיד">
        {roles.map((r) => {
          const selected = role === r.id
          return (
            <button key={r.id} type="button" role="radio" aria-checked={selected} className={`role-card ${selected ? 'role-card--selected' : ''}`} onClick={() => setRole(r.id)}>
              <IconTile icon={r.icon} size="large" />
              <span className="role-card__text">
                <span className="role-card__title">{r.title}</span>
                <span className="muted">{r.text}</span>
                <Tag tone={r.tone}>{r.tag}</Tag>
              </span>
              {selected ? <CircleCheck size={22} strokeWidth={1.5} className="role-card__check" /> : <Circle size={22} strokeWidth={1.5} className="role-card__radio" />}
            </button>
          )
        })}
      </div>
      <BottomAction>
        <Button to={next} full>
          המשך
        </Button>
      </BottomAction>
    </>
  )
}
