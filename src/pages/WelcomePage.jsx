import { Link } from 'react-router-dom'
import { Camera, Users, FileCheck2 } from 'lucide-react'
import Logo from '../components/Logo/Logo'
import Button from '../components/Button/Button'
import BottomAction from '../components/BottomAction/BottomAction'
import door from '../assets/img/3d-house.svg'
import './WelcomePage.css'

const features = [
  { icon: Camera, label: 'תמונות עם תאריך' },
  { icon: Users, label: 'צפייה קבוצתית' },
  { icon: FileCheck2, label: 'דוח מצב חתום' },
]

/* Screen 1 – welcome */
export default function WelcomePage() {
  return (
    <div className="welcome">
      <div className="welcome__logo">
        <Logo size="large" />
      </div>
      <div className="welcome__art">
        <img src={door} alt="" />
      </div>
      <div className="welcome__text">
        <h1>שכירות בלי מתווך</h1>
        <p className="muted">ישירות מול בעל הדירה, עם שקיפות מלאה מהתמונה הראשונה ועד המפתח</p>
      </div>
      <ul className="welcome__features">
        {features.map(({ icon: Icon, label }) => (
          <li key={label}>
            <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <div className="welcome__dots" aria-hidden="true">
        <span />
        <span />
        <span className="welcome__dot--active" />
      </div>
      <BottomAction>
        <Button to="/auth" full>
          הרשמה
        </Button>
        <Link to="/auth" className="welcome__login">
          כבר יש לי חשבון
        </Link>
      </BottomAction>
    </div>
  )
}
