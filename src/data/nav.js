import { Home, Heart, CalendarDays, User, Building2, MessageCircle, CircleUser } from 'lucide-react'

/* Navigation used by Navbar (desktop) and Footer (mobile tab bar), so both always match */
export const TABS = {
  renter: [
    { to: '/search', label: 'בית', wide: 'חיפוש דירות', icon: Home },
    { to: '/me/saved', label: 'שמורים', wide: 'שמורים', icon: Heart },
    { to: '/me/viewings', label: 'הצפיות שלי', wide: 'הצפיות שלי', icon: CalendarDays, dot: true },
    { to: '/me/profile', label: 'פרופיל', wide: 'פרופיל', icon: User },
  ],
  landlord: [
    { to: '/dashboard', label: 'הדירות שלי', wide: 'הדירות שלי', icon: Building2, end: true },
    { to: '/dashboard/questions', label: 'שאלות', wide: 'שאלות', icon: MessageCircle, dot: true },
    { to: '/settings', label: 'פרופיל', wide: 'פרופיל והגדרות', icon: CircleUser },
  ],
}

/* Home page sections shown in the top bar */
export const SITE_NAV = [
  { label: 'לבעלי דירות', id: 'dashboard' },
  { label: 'דוח מצב', id: 'report' },
  { label: 'מחיר', id: 'pricing' },
  { label: 'איך זה עובד', id: 'how' },
  { label: 'מחפשים דירה', id: 'listings' },
  { label: 'שאלות נפוצות', id: 'faq' },
]

export const FOOTER_COLS = [
  { title: 'לבעלי דירות', links: [['פרסום דירה בחינם', '/listings/new/details'], ['הדירות שלי', '/dashboard'], ['דוח כניסה ויציאה', '#report'], ['מחיר', '#pricing']] },
  { title: 'לשוכרים', links: [['חיפוש דירות', '/search'], ['איך קובעים צפייה', '#booking'], ['פרופיל התאמה', '/me/profile'], ['הצפיות שלי', '/me/viewings']] },
  { title: 'אמון ופרטיות', links: [['איך מאמתים מודעה', '#verify'], ['מדיניות פרטיות', '/privacy'], ['הצהרת נגישות', '/accessibility'], ['תנאי שימוש', '/terms']] },
  { title: 'MoveIn', links: [['כניסה והרשמה', '/welcome'], ['שאלות נפוצות', '#faq'], ['כל 26 המסכים', '/screens']] },
]
