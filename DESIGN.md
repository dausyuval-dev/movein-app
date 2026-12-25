---
name: MoveIn
description: Hebrew RTL, mobile-first rental app that replaces the broker. Calm, precise, a little warm. Bank-level trust without decoration.
version: 5.0 (lesson 6, 24.12.2026): the final Google Stitch design from lesson 5 (v4) + home page and desktop layouts, see §8
colors:
  primary: "#0B66C9"        # primary button, links, selected item, active tab. Solid only, no gradients.
  primary-pressed: "#0A5BB4"
  primary-700: "#084C96"    # text on tint
  text: "#0B2545"           # headings and body text (navy, not black)
  text-muted: "#5A6B85"     # meta text, inactive icons and tabs
  background: "#F5F9FE"     # every screen
  surface: "#FFFFFF"        # cards, top bar, bottom nav
  tint: "#E6F2FE"           # small icon tiles, info boxes, welcome illustration area
  divider: "#EDF2F8"        # list dividers, loading skeletons
  hairline: "rgba(11,37,69,0.08)"   # 1px borders
  highlight: "#FFB070"      # at most ONCE per screen: selected slot, revealed address, signed seal
  success: "#067647"        # verified, matches, signed
  success-50: "#ECFDF3"
  error: "#B42318"          # errors, full slot, damaged
  error-50: "#FEF3F2"
  warning: "#B54708"        # reasonable wear
  warning-50: "#FFFAEB"
typography:
  font-family: "Heebo, sans-serif"          # only family for UI
  mono: "JetBrains Mono, monospace"         # only for photo/seal timestamps
  weights: [400, 500]                       # 600 only for prices. Never 700/800.
  screen-title: { size: 24px, line: 1.2, weight: 500 }
  section-title: { size: 18px, line: 1.25, weight: 500 }
  price: { size: 32px, weight: 600, numbers: tabular }
  body: { size: 16px, line: 1.55, weight: 400 }   # minimum for running text
  meta: { size: 14px, weight: 400, color: text-muted }
  stamp: { family: mono, size: 12px }             # "02.12 · 10:43"
spacing:
  base: 4px
  screen-padding: 20px
  card-padding: 16px
  gap-between-cards: 12px
  gap-between-sections: 24px
rounded:
  tag: 999px
  input: 10px
  small-button: 10px
  button: 12px
  card: 16px
  sheet: 20px
shadows:
  card: "0 1px 2px rgba(11,37,69,.06), 0 4px 12px rgba(11,37,69,.06)"   # neutral, no colored glow
icons: "Lucide line icons, 18px, 1.5 stroke, same color as their text. 3D icons only for hero moments."
---

# MoveIn Design System (final)

## 1. Overview
MoveIn lets a renter (Maya, 26, on her phone) book a group viewing in one tap, and lets a private landlord (Avi, 58) rent without a broker. Character: **transparent, precise, a little warm**. The chrome is quiet. Each screen has at most one rich moment (a real photo with its capture stamp, the selected slot, the signed seal).

Design history: v1 clean light blue (14.12) → v3 "Luminous Glass" with gradients and glass (15.12) → **final**: we removed common "AI-generated look" signals (aurora gradients, glass, glow, 800 weights, emoji, confetti, exclamation marks) and kept the brand: light blue + white, Heebo, the logo, verified badge with capture date, locked address, signed seal.

## 2. Language, direction, accessibility (must)
- All UI text in Hebrew, `<html lang="he" dir="rtl">`. Back arrow on the right pointing right, steppers advance right to left.
- Numbers, dates, times and prices stay LTR inside Hebrew (`<bdi dir="ltr">`). One format: `5,800 ₪`, `17.12`, `18:00`, `01.02.2027`.
- Body text 16px minimum, contrast 4.5:1 minimum, touch targets 44px minimum.
- Every input has a visible label above it. Errors are shown in text + icon, never color only. Visible focus ring.
- No emoji, no exclamation marks, no slash gender forms ("מאשר/ת"). Buttons are nouns or infinitives: "שמירה", "המשך", "קביעת צפייה", "ניסיון נוסף".

## 3. Color rules
- Primary `#0B66C9` is the only accent: primary button, links, selected item, active tab.
- Highlight `#FFB070` appears at most once per screen, as a 1.5px outline or a 3px side bar on the single most important element.
- Semantic colors carry meaning only (verified, error, full, damaged).
- App screens: no gradients, no glassmorphism, no colored shadows. Exceptions are listed in §8.

## 4. Layout
- Mobile first, 390px frame. Top bar on the page background: back arrow (right), screen context, logo "MoveIn" with the icon. Title 24/500 directly on the background, one short muted subtitle.
- Content cards are white on `#F5F9FE`, 1px hairline border, `card` shadow.
- One primary action per screen, full width at the bottom.
- Bottom nav: solid white bar attached to the bottom with a top hairline. Renter 4 tabs (בית, שמורים, הצפיות שלי, פרופיל). Landlord 3 tabs (הדירות שלי, שאלות, פרופיל). Active = primary icon + label, others muted. A small dot marks unread.
- Desktop: see §8. Listing page in 2 columns (gallery + details right, sticky booking card left).

## 5. Components
- **Button primary**: 52px high, radius 12, solid primary, white 16/500, optional Lucide icon. Pressed `#0A5BB4`, disabled 40%, loading shows spinner + "קובעים…" and blocks double tap.
- **Button secondary**: white, 1px hairline border, navy text. **Small button**: 44px, radius 10 ("מענה", "העתקת לינק").
- **Input**: 48px, radius 10, label above. Focus: primary border + soft ring. Error: red border, `#FEF3F2` fill, message below with icon ("כתובת המייל לא תקינה").
- **Card**: white, radius 16, hairline, `card` shadow, 16px padding.
- **Slot card**: date tile + time + seats `4/10`. Selected = highlight outline (the screen's one moment). Full = grey, struck time, red "מלא" pill, not selectable. Suggested next slot shown as its own card with "לקבוע את זה".
- **Tags** (pill): "מאומת" and "מתאים לך" success; "מלא" error; "פעילה" tint.
- **Photo stamp**: dark rgba(11,37,69,.6) pill, mono 12px, thin camera icon: `02.12 · 10:43`. Same on every photo: it is the app's signature detail.
- **Locked address**: tint box with lock icon: "הכתובת המדויקת תיחשף אחרי קביעת צפייה". After booking it shows the full address with an open lock and the highlight bar.
- **Stat row** (landlord): three figures side by side on one white card, label + number + comparison ("23 צפיות · +5 מאתמול"), no icons or charts.
- **Stepper** (publish wizard, report rooms): 4 pill steps, done = ✓ muted, current = primary fill.
- **Seal**: one 3D seal with soft neutral shadow, text "נחתם וננעל · 01.02.2027 · 09:32" with the time in mono.
- **Empty / error states**: one 3D or line illustration, one sentence, one primary button, optional secondary ("ניקוי סינון", "שמירת חיפוש והתראה", "ניסיון נוסף").
- **Loading**: plain `#EDF2F8` skeleton blocks, no shimmer.
- **Bot chat**: user bubble primary/white, bot bubble white with hairline and the logo; source chip "מקור: נתוני הדירה"; chip "עונה רק לפי נתוני הדירה".

## 6. Icons and imagery
- Small icons: Lucide, 18px, 1.5 stroke, colored like their text, in a `#E6F2FE` 32px tile where they lead a row.
- 3D icons only for hero moments: welcome door, empty dashboard house, not-eligible shield, booked/signed seal, published house.
- Listing photos in the product are real photos taken inside the app (camera only). Mockups use dummy interior photos with the stamp.

## 7. Logo
Files: `logo/logo-icon.png` (1024px), `logo/logo-icon.svg`, `logo/logo-full-light.png`, `logo/logo-full-dark.png`.
Icon: glossy blue rounded square, two rooftops drawn as one white stroke forming an "M", amber keyhole in the middle ("the next home opens"). Wordmark "MoveIn" in Latin letters, always LTR, "Move" navy and "In" primary. Tagline "שכירות בלי מתווך".

## 8. Screens
17 screens in the site map (see `sitemap.png`). The final Stitch project holds all of them, including the welcome screen, email code verification, role choice, search (loading, empty, offline), AI Q&A, the 4-step publish wizard, payment (mock), "הדירה פורסמה", the condition report summary and locked state, and settings.

## 8. Home page and desktop (added in lesson 6, 24.12.2026)
Why: lesson 5 designed 26 mobile screens. While building, a home page that explains the product was missing, and the desktop view was only a stretched mobile screen. The colors, font, buttons, cards and the photo stamp are unchanged. This section adds what mobile did not need.
- **One frame**: the same top bar on every page. Links on the right, logo on the far left. Home page: section links + "כניסה" + "פרסום דירה". App on desktop: the links of the mobile tab bar. Mobile app keeps the bottom tab bar.
- **Footer**: dark (`--color-dark`) on every page. Home page adds link columns and the large wordmark. Mobile pages with a tab bar show only the tab bar.
- **Layout**: content max 1200px. Home page sections 112px apart (80px on mobile). Flow pages (sign-up, booking, publishing, report): 500px column on the right + a panel on the left.
- **Side panel**: a photo with one promise and three facts (`SidePanel`), or the chosen apartment (`ListingSummary`) while asking and booking.
- **Desktop scale**: screen title 32px, section title 20px, card radius 20px. Home page headings 30–44px, main heading 40–68px.
- **Photos**: apartment photos (Unsplash, free license) replace the room illustrations. Always `object-fit: cover`, always with the capture stamp when they stand for a listing.
- **Gradients, only here**: hero band (`--gradient-hero`), "how it works" panel (`--gradient-panel`), closing call to action (`--gradient-closing`), and the dark fade under text on photos (`--photo-fade`, `--photo-fade-panel`).
- **Translucency**: photo stamp and the top bar while scrolling.
- **Motion**: fade-in on scroll and bars that draw once, home page only. Everything is off under `prefers-reduced-motion`.
- **Copy**: no invented testimonials. Personas are labelled as personas, sample data is labelled as sample data.
- **Price model (25.12.2026)**: publishing is free and the only payment moved from publish step 4 to opening the move-in report. Step 4 keeps its place and becomes "אישור". Zero prices are green, the one real price is navy and larger (`PriceSteps`).
- **Before / after** (`BeforeAfter`): move-in photo on the right, move-out photo on the left, each with its date stamp. A room that changed gets the highlight outline and one sentence in words. The report states facts and never says who should pay.
- **Voice**: the home page speaks to the landlord first. Renters get their own button in the hero, their own section and the word "חינם".
