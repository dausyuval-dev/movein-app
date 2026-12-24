import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import TextField from '../components/TextField/TextField'
import Button from '../components/Button/Button'
import './SignupPage.css'

/* Screen 2 – sign up / log in. Email one-time code or Google, no password.
   Static: the error only shows the design state; any value continues. */
export default function SignupPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('maya@movein')
  const invalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <>
      <div className="page-title">
        <h1>הרשמה או התחברות</h1>
        <p className="muted">נכנסים תוך דקה ומתחילים בלי מתווכים</p>
      </div>
      <div className="stack">
        <TextField
          id="email"
          label="כתובת מייל"
          type="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={invalid ? 'כתובת המייל לא תקינה' : ''}
          hint="נשלח לך קוד חד-פעמי, בלי סיסמה"
        />
        <Button full onClick={() => navigate('/auth/verify')}>
          שליחת קוד למייל
        </Button>
        <div className="signup__or">
          <span>או</span>
        </div>
        <Button variant="secondary" full onClick={() => navigate('/auth/role')}>
          המשך עם Google
        </Button>
        <p className="muted signup__terms">המשך ההרשמה מהווה אישור של <Link to="/terms">תנאי השימוש</Link> ו<Link to="/privacy">מדיניות הפרטיות</Link></p>
      </div>
    </>
  )
}
