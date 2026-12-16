import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/AppLayout/AppLayout'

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
import ReportRoomPage from './pages/ReportRoomPage'
import ReportSummaryPage from './pages/ReportSummaryPage'
import ReportLockedPage from './pages/ReportLockedPage'
import SettingsPage from './pages/SettingsPage'
import ScreensPage from './pages/ScreensPage'
import NotFoundPage from './pages/NotFoundPage'

/* URL → page map (from the site map, lesson 5). Every page sits inside AppLayout:
   Navbar on top + Footer at the bottom. tabs="renter" / "landlord" shows the tab bar. */
const page = (element, layout = {}) => <AppLayout {...layout}>{element}</AppLayout>

export default function App() {
  return (
    <Routes>
      {/* Onboarding – screens 1–4 */}
      <Route path="/" element={page(<WelcomePage />, { hideNavbar: true })} />
      <Route path="/auth" element={page(<SignupPage />, { back: '/' })} />
      <Route path="/auth/verify" element={page(<VerifyEmailPage />, { back: '/auth', context: 'אימות חשבון' })} />
      <Route path="/auth/role" element={page(<ChooseRolePage />, { back: true })} />

      {/* Renter – screens 5–15 */}
      <Route path="/me/profile" element={page(<RenterProfilePage />, { tabs: 'renter', back: true })} />
      <Route path="/me/saved" element={page(<SavedPage />, { tabs: 'renter' })} />
      <Route path="/me/viewings" element={page(<MyViewingsPage />, { tabs: 'renter' })} />
      <Route path="/search" element={page(<SearchPage />, { tabs: 'renter', width: 'wide' })} />
      <Route path="/l/:slug" element={page(<ListingPage />, { back: '/search', context: '3 חדרים · רחוב ביאליק', width: 'wide' })} />
      <Route path="/l/:slug/ask" element={page(<AskBotPage />, { back: true })} />
      <Route path="/l/:slug/book" element={page(<BookingPage />, { back: true, context: '3 חדרים · רחוב ביאליק' })} />
      <Route path="/l/:slug/booked" element={page(<BookedPage />)} />

      {/* Landlord – screens 16–22 */}
      <Route path="/dashboard" element={page(<DashboardPage />, { tabs: 'landlord', width: 'wide' })} />
      <Route path="/dashboard/questions" element={page(<QuestionsPage />, { tabs: 'landlord' })} />
      <Route path="/listings/new/published" element={page(<PublishedPage />)} />
      <Route path="/listings/new/:step" element={page(<PublishPage />, { back: true, context: 'פרסום דירה חדשה' })} />

      {/* Move-in condition report – screens 23–25 */}
      <Route path="/reports/:id/room" element={page(<ReportRoomPage />, { back: true, context: 'דוח מצב כניסה' })} />
      <Route path="/reports/:id" element={page(<ReportSummaryPage />, { back: true, context: 'ביאליק 12, דירה 4' })} />
      <Route path="/reports/:id/locked" element={page(<ReportLockedPage />)} />

      {/* Settings – screen 26 */}
      <Route path="/settings" element={page(<SettingsPage />, { back: true, context: 'הגדרות ופרטיות' })} />

      {/* Helpers */}
      <Route path="/screens" element={page(<ScreensPage />)} />
      <Route path="*" element={page(<NotFoundPage />, { back: '/' })} />
    </Routes>
  )
}
