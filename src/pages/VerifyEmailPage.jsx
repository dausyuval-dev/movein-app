import { useRef, useState } from 'react'
import { Mail, ShieldCheck } from 'lucide-react'
import IconTile from '../components/IconTile/IconTile'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import Num from '../components/Num/Num'
import './VerifyEmailPage.css'

/* Screen 3 – 6-digit email code */
export default function VerifyEmailPage() {
  const [code, setCode] = useState(['4', '8', '2', '', '', ''])
  const refs = useRef([])

  const update = (i, v) => {
    const next = [...code]
    next[i] = v.slice(-1)
    setCode(next)
    if (v && i < 5) refs.current[i + 1]?.focus()
  }

  return (
    <div className="verify">
      <IconTile icon={Mail} size="large" />
      <h1>שלחנו לך מייל אימות</h1>
      <p className="muted">
        הקוד נשלח לכתובת <Num>d***@example.com</Num>
      </p>
      <fieldset className="verify__code">
        <legend>הזנת 6 הספרות מהמייל</legend>
        <div className="verify__digits" dir="ltr">
          {code.map((d, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              value={d}
              onChange={(e) => update(i, e.target.value)}
              inputMode="numeric"
              aria-label={`ספרה ${i + 1}`}
              className={d ? 'verify__digit verify__digit--filled' : 'verify__digit'}
            />
          ))}
        </div>
      </fieldset>
      <p className="muted">
        שליחה מחדש בעוד <Num>0:42</Num>
      </p>
      <div className="verify__note">
        <IconTile icon={ShieldCheck} />
        <p>רק משתמשים מאומתים יכולים לקבוע צפייה</p>
      </div>
      <BottomAction>
        <Button to="/auth/role" full>
          אימות והמשך
        </Button>
      </BottomAction>
    </div>
  )
}
