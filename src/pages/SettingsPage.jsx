import { User, Repeat, Mail, MessageSquare, Contrast, ShieldCheck, Trash2, LogOut, PersonStanding } from 'lucide-react'
import Card from '../components/Card/Card'
import Tag from '../components/Tag/Tag'
import ListRow from '../components/ListRow/ListRow'
import Toggle from '../components/Toggle/Toggle'
import Button from '../components/Button/Button'
import './SettingsPage.css'

/* Screen 26 – settings & privacy */
export default function SettingsPage() {
  return (
    <>
      <h1 className="settings__title">הגדרות ופרטיות</h1>
      <div className="settings">
      <Card className="settings__user">
        <span className="settings__avatar" aria-hidden="true">
          ד
        </span>
        <div className="settings__user-text">
          <h2>דנה לוי</h2>
          <p className="muted">
            <bdi dir="ltr">dana@example.com</bdi>
          </p>
        </div>
        <Tag tone="success" icon={ShieldCheck}>
          מאומת
        </Tag>
      </Card>

      <Card className="section">
        <h2>החשבון שלי</h2>
        <div>
          <ListRow icon={User} title="פרטים אישיים" to="/me/profile" />
          <ListRow icon={Repeat} title="החלפת תפקיד" subtitle="מצב נוכחי: חיפוש דירה · מעבר למשכיר" to="/auth/role" />
        </div>
      </Card>

      <Card className="section">
        <h2>התראות</h2>
        <Toggle icon={Mail} label="תזכורות לצפייה במייל" defaultOn />
        <Toggle icon={MessageSquare} label="תשובות מבעל הדירה במייל" defaultOn />
      </Card>

      <Card className="section">
        <h2>נגישות</h2>
        <div className="settings__size">
          <span>גודל טקסט</span>
          <span className="settings__size-value">רגיל</span>
        </div>
        <label htmlFor="fs" className="sr-only">
          גודל טקסט
        </label>
        <input id="fs" type="range" min="1" max="3" defaultValue="2" className="settings__range" />
        <Toggle icon={Contrast} label="ניגודיות גבוהה" />
      </Card>

      <Card className="section">
        <h2>פרטיות ומידע</h2>
        <p className="muted">הפרטים שלך משמשים רק לבדיקת התאמה ולתיאום צפייה. אנחנו לא משתפים טלפון או מייל עם בעלי דירות בלי אישור שלך.</p>
        <div>
          <ListRow icon={ShieldCheck} title="מדיניות פרטיות" to="/privacy" />
          <ListRow icon={PersonStanding} title="הצהרת נגישות" to="/accessibility" />
        </div>
        <Button variant="secondary" icon={Trash2} full>
          מחיקת החשבון והמידע
        </Button>
      </Card>

      </div>

      <Button to="/" variant="ghost" icon={LogOut} full className="settings__logout">
        התנתקות
      </Button>
    </>
  )
}
