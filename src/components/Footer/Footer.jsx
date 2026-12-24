import { NavLink } from 'react-router-dom'
import Logo from '../Logo/Logo'
import Num from '../Num/Num'
import { SmartLink } from '../ScrollLink/ScrollLink'
import { FOOTER_COLS, TABS } from '../../data/nav'
import './Footer.css'

/* The one footer of the whole product.
   Every page: dark footer with links. site: adds the link columns and the big wordmark.
   tabs="renter" | "landlord": on mobile it becomes the fixed tab bar. */
export default function Footer({ site = false, tabs }) {
  return (
    <>
      <footer className={`footer ${site ? 'footer--site' : ''} ${tabs ? 'footer--tabs' : ''}`}>
        <div className="wrap">
          {site && (
            <div className="footer__top">
              <div className="footer__brand">
                <Logo dark />
                <p>שכירות ישירה בין שוכרים לבעלי דירות פרטיים. מודעות מאומתות, צפיות קבוצתיות ודוח מצב חתום.</p>
              </div>
              <div className="footer__cols">
                {FOOTER_COLS.map((c) => (
                  <nav key={c.title} aria-label={c.title}>
                    <p className="footer__title">{c.title}</p>
                    <ul>
                      {c.links.map(([label, href]) => (
                        <li key={label}>
                          <SmartLink href={href}>{label}</SmartLink>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            </div>
          )}
          <div className="footer__bottom">
            <span>
              © <Num>2026</Num> MoveIn · פרויקט קורס, כל הנתונים לדוגמה · תמונות: Unsplash
            </span>
            {!site && (
              <nav className="footer__links" aria-label="קישורים">
                <SmartLink href="/screens">כל המסכים</SmartLink>
                <SmartLink href="/privacy">פרטיות</SmartLink>
                <SmartLink href="/accessibility">נגישות</SmartLink>
                <SmartLink href="/terms">תנאי שימוש</SmartLink>
              </nav>
            )}
          </div>
        </div>
        {site && (
          <div className="footer__word" aria-hidden="true" dir="ltr">
            MoveIn
          </div>
        )}
      </footer>
      {tabs && <TabBar tabs={tabs} />}
    </>
  )
}

function TabBar({ tabs }) {
  return (
    <nav className="tabbar" aria-label="תפריט תחתון">
      <ul className="tabbar__list">
        {TABS[tabs].map(({ to, label, icon: Icon, dot, end }) => (
          <li key={to}>
            <NavLink to={to} end={end} className={({ isActive }) => `tabbar__tab ${isActive ? 'tabbar__tab--active' : ''}`}>
              <span className="tabbar__icon">
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                {dot && <span className="tabbar__dot" aria-label="חדש" />}
              </span>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
