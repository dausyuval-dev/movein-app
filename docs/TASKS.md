# Build plan – lesson 6

| # | Task | Status |
|---|------|--------|
| 1 | Scaffold Vite + React, add DESIGN.md + Stitch references | done |
| 2 | CLAUDE.md, PRD, this plan | done |
| 3 | globals.css – design tokens as CSS variables | done |
| 4 | Shared UI: Button, Card, Tag, Input, IconTile, Num, Logo | done |
| 5 | Layout shell: Navbar + Footer (tab bar) + AppLayout | done |
| 6 | Onboarding pages 1–5 | done |
| 7 | Search + states, listing page, bot Q&A (6–11) | done |
| 8 | Booking flow + states (12–15) | done |
| 9 | Landlord: dashboard, publish wizard, published (16–22) | done |
| 10 | Condition report (23–25) + settings (26) | done |
| 11 | Routing for all pages + /screens index + 404 | done |
| 12 | Responsive check at 375px and desktop | done |
| 13 | Home page as `/`: 13 sections, privacy / accessibility / terms pages | done |
| 14 | One Navbar + Footer for home page and app, desktop side panels | done |
| 15 | Photos instead of illustrations, one data source for all listings | done |
| 16 | Accessibility pass: skip link, 44px targets, one h1, page titles | done |
| 17 | New price model: free publishing, 99 ₪ only for the report (`data/pricing.js`) | done |
| 18 | Home page speaks to landlords first, with a clear path for renters | done |
| 19 | New screens: open report + payment, move-out comparison | done |
| 20 | Dashboard: choose a renter, second apartment, add an apartment | done |

## Routes
| URL | Page component | Screen # |
|-----|----------------|----------|
| / | LandingPage | home page (new) |
| /privacy | PrivacyPage | text page (new) |
| /accessibility | AccessibilityPage | text page (new) |
| /terms | TermsPage | text page (new) |
| /welcome | WelcomePage | 1 |
| /auth | SignupPage | 2 |
| /auth/verify | VerifyEmailPage | 3 |
| /auth/role | ChooseRolePage | 4 |
| /me/profile | RenterProfilePage | 5 |
| /search (?state=loading / empty / offline) | SearchPage | 6–9 |
| /l/:slug | ListingPage | 10 |
| /l/:slug/ask | AskBotPage | 11 |
| /l/:slug/book (?state=full / not-eligible) | BookingPage | 12–14 |
| /l/:slug/booked | BookedPage | 15 |
| /me/saved | SavedPage | tab |
| /me/viewings | MyViewingsPage | tab |
| /dashboard (?state=empty) | DashboardPage | 22 / 16 |
| /dashboard/questions | QuestionsPage | tab |
| /listings/new/:step (details / photos / slots / confirm) | PublishPage | 17–20 |
| /listings/new/published | PublishedPage | 21 |
| /reports/new | OpenReportPage | open report + payment (new) |
| /reports/r-08/exit | ExitReportPage | move-out comparison (new) |
| /reports/:id/room | ReportRoomPage | 23 |
| /reports/:id | ReportSummaryPage | 24 |
| /reports/:id/locked | ReportLockedPage | 25 |
| /settings | SettingsPage | 26 |
| /screens | ScreensPage | all screens index |
| * | NotFoundPage | 404 |
