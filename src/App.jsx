import { Navigate, Routes, Route, useParams } from 'react-router-dom'
import AppLayout from './components/AppLayout/AppLayout'

import SidePanel from './components/SidePanel/SidePanel'
import ListingSummary from './components/ListingSummary/ListingSummary'
import { getListing, photos } from './data/listings'

import LandingPage from './pages/LandingPage'
import PrivacyPage from './pages/PrivacyPage'
import AccessibilityPage from './pages/AccessibilityPage'
import TermsPage from './pages/TermsPage'
import WelcomePage from './pages/WelcomePage'
import SignupPage from './pages/SignupPage'
import VerifyEmailPage from './pages/VerifyEmailPage'
import ChooseRolePage from './pages/ChooseRolePage'
import RenterProfilePage from './pages/RenterProfilePage'
import SearchPage from './pages/SearchPage'
import ListingPage from './pages/ListingPage'
import AskBotPage from './pages/AskBotPage'
import BookingPage from './pages/BookingPage'
import BookedPage from './pages/BookedPage'
import SavedPage from './pages/SavedPage'
import MyViewingsPage from './pages/MyViewingsPage'
import DashboardPage from './pages/DashboardPage'
import QuestionsPage from './pages/QuestionsPage'
import PublishPage from './pages/PublishPage'
import PublishedPage from './pages/PublishedPage'
import OpenReportPage from './pages/OpenReportPage'
import ExitReportPage from './pages/ExitReportPage'
import ReportRoomPage from './pages/ReportRoomPage'
import ReportSummaryPage from './pages/ReportSummaryPage'
import ReportLockedPage from './pages/ReportLockedPage'
import SettingsPage from './pages/SettingsPage'
import ScreensPage from './pages/ScreensPage'
import NotFoundPage from './pages/NotFoundPage'

/* URL → page map (from the site map, lesson 5). Every page sits inside AppLayout:
   Navbar on top + Footer at the bottom. tabs="renter" / "landlord" picks the menu,
   aside is the desktop panel next to a narrow page. */
const page = (element, layout = {}) => <AppLayout {...layout}>{element}</AppLayout>

/* Pages about one apartment show its short name in the top bar */
function ListingLayout({ children, ...layout }) {
  const listing = getListing(useParams().slug)
  return (
    <AppLayout {...layout} context={listing?.shortTitle}>
      {children}
    </AppLayout>
  )
}

const joinPanel = (
  <SidePanel
    photo={photos.livingWhite}
    title="שכירות ישירה, עם אמון מובנה"
    points={['תמונות שצולמו במקום, עם תאריך', 'צפייה קבוצתית בקליק', 'דוח מצב חתום בכניסה']}
  />
)
const profilePanel = (
  <SidePanel photo={photos.livingCozy} title="ממלאים פעם אחת, יודעים מיד אם מתאים" points={['בעל הדירה רואה רק אם יש התאמה', 'אפשר לשנות או למחוק בכל רגע', 'בלי תעודות ובלי מסמכים']} />
)
const publishPanel = (
  <SidePanel
    photo={photos.livingSun}
    title="מודעה אחת, לינק אחד לכל ערוץ"
    points={['הפרסום בחינם', 'סינון אוטומטי לפי הדרישות שלך', 'ערב צפייה אחד במקום עשרות שיחות']}
    stamp={{ date: '02.12', time: '10:43' }}
  />
)
const reportPanel = (
  <SidePanel
    photo={photos.bedroom}
    title="מתעדים בכניסה, רגועים ביציאה"
    points={['תאריך ושעה על כל תמונה', 'שני הצדדים חותמים', 'אחרי החתימה הדוח ננעל']}
    stamp={{ date: '01.02', time: '09:19' }}
  />
)
const openReportPanel = (
  <SidePanel
    photo={photos.kitchen}
    title="חינם עד שיש שוכר. מכאן, הכול מתועד"
    points={['הפרסום והצפיות היו בחינם', 'השוכר לא משלם על הדוח', 'דוח היציאה כבר כלול']}
    stamp={{ date: '01.02', time: '09:14' }}
  />
)
const viewingsPanel = <SidePanel photo={photos.panorama} title="הצפייה הבאה שלך כבר ביומן" points={['תזכורת במייל יום לפני', 'הכתובת המלאה מחכה לך', 'אפשר לבטל ולפנות מקום']} />
const questionsPanel = <SidePanel photo={photos.classic} title="עונים פעם אחת, לכל המתעניינים" points={['הבוט עונה לפי פרטי הדירה', 'רק מה שחסר מגיע אליך', 'התשובה נשמרת לבאים']} />

export default function App() {
  return (
    <Routes>
      {/* Home page + text pages */}
      <Route path="/" element={page(<LandingPage />, { site: true })} />
      <Route path="/privacy" element={page(<PrivacyPage />, { site: true })} />
      <Route path="/accessibility" element={page(<AccessibilityPage />, { site: true })} />
      <Route path="/terms" element={page(<TermsPage />, { site: true })} />

      {/* Onboarding – screens 1–4 */}
      <Route path="/welcome" element={page(<WelcomePage />, { back: '/', aside: joinPanel })} />
      <Route path="/auth" element={page(<SignupPage />, { back: '/welcome', aside: joinPanel })} />
      <Route path="/auth/verify" element={page(<VerifyEmailPage />, { back: '/auth', context: 'אימות חשבון', aside: joinPanel })} />
      <Route path="/auth/role" element={page(<ChooseRolePage />, { back: true, aside: joinPanel })} />

      {/* Renter – screens 5–15 */}
      <Route path="/me/profile" element={page(<RenterProfilePage />, { tabs: 'renter', aside: profilePanel })} />
      <Route path="/me/saved" element={page(<SavedPage />, { tabs: 'renter', width: 'wide' })} />
      <Route path="/me/viewings" element={page(<MyViewingsPage />, { tabs: 'renter', aside: viewingsPanel })} />
      <Route path="/search" element={page(<SearchPage />, { tabs: 'renter', width: 'wide' })} />
      <Route path="/l/:slug" element={<ListingLayout back="/search" width="wide"><ListingPage /></ListingLayout>} />
      <Route path="/l/:slug/ask" element={<ListingLayout back aside={<ListingSummary />}><AskBotPage /></ListingLayout>} />
      <Route path="/l/:slug/book" element={<ListingLayout back aside={<ListingSummary />}><BookingPage /></ListingLayout>} />
      <Route path="/l/:slug/booked" element={<ListingLayout aside={<ListingSummary unlocked />}><BookedPage /></ListingLayout>} />

      {/* Landlord – screens 16–22 */}
      <Route path="/dashboard" element={page(<DashboardPage />, { tabs: 'landlord', width: 'wide' })} />
      <Route path="/dashboard/questions" element={page(<QuestionsPage />, { tabs: 'landlord', aside: questionsPanel })} />
      <Route path="/listings/new/published" element={page(<PublishedPage />, { aside: publishPanel })} />
      <Route path="/listings/new/payment" element={<Navigate to="/listings/new/confirm" replace />} />
      <Route path="/listings/new/:step" element={page(<PublishPage />, { back: true, context: 'פרסום דירה חדשה', aside: publishPanel })} />

      {/* Condition report – opening and payment, screens 23–25, move-out comparison */}
      <Route path="/reports/new" element={page(<OpenReportPage />, { back: '/dashboard', context: 'דוח כניסה חדש', aside: openReportPanel })} />
      <Route path="/reports/r-08/exit" element={page(<ExitReportPage />, { back: '/dashboard', context: 'הרצל 48, דירה 7', width: 'wide' })} />
      <Route path="/reports/:id/room" element={page(<ReportRoomPage />, { back: true, context: 'דוח מצב כניסה', aside: reportPanel })} />
      <Route path="/reports/:id" element={page(<ReportSummaryPage />, { back: true, context: 'ביאליק 12, דירה 4', aside: reportPanel })} />
      <Route path="/reports/:id/locked" element={page(<ReportLockedPage />, { back: '/reports/r-12', aside: reportPanel })} />

      {/* Settings – screen 26 */}
      <Route path="/settings" element={page(<SettingsPage />, { back: true, context: 'הגדרות ופרטיות', width: 'wide' })} />

      {/* Helpers */}
      <Route path="/screens" element={page(<ScreensPage />, { back: '/', width: 'wide' })} />
      <Route path="*" element={page(<NotFoundPage />, { back: '/' })} />
    </Routes>
  )
}
