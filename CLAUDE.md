# CLAUDE.md – MoveIn project rules

Read this file, `DESIGN.md` and `docs/PRD.md` before every task.

## What this is
MoveIn ("שכירות בלי מתווך") – a Hebrew, RTL, mobile-first rental app with a public home page.
The home page (`/`) and the 26 app screens are one product: same tokens, same `Navbar`, same `Footer`.
Lesson 6 scope: **frontend only**. Vite + React (JSX) + React Router + plain CSS.

## Folder structure (keep it)
```
DESIGN.md            design system – the visual source of truth
CLAUDE.md            this file
docs/PRD.md          what the app does
docs/TASKS.md        build plan, in order
design-reference/    Stitch exports: screens/*.png (26 numbered screens) and stitch-html/*.html
src/
  main.jsx           entry, wraps the app in <BrowserRouter>
  App.jsx            all routes (URL → page) and the desktop side panels
  styles/globals.css design tokens as CSS variables + base styles
  components/<Name>/<Name>.jsx + <Name>.css   one folder per component
  pages/<Name>Page.jsx + <Name>Page.css       one file per screen
  sections/<Name>/                            one folder per home page section (Hero, Listings, Pricing…)
  data/*.js          static dummy data. listings.js is the one source for every apartment, nav.js for menus
  assets/img/        logo, 3D hero icons
  assets/photos/     apartment photos (Unsplash license)
```

## Rules
1. **Design only through CSS variables** from `src/styles/globals.css`. No hex colors, font sizes, radii or shadows written directly in component CSS. If a value is missing, add a token to globals.css first.
   (Media-query breakpoints are the only exception, because CSS cannot use variables there. App pages use 720px, 1024px and 1200px.)
2. **Always follow DESIGN.md**: Heebo 400/500 (600 only for prices), primary `--color-primary` is the only accent, highlight (`--color-highlight`) at most once per screen, gradients only where DESIGN.md §8 allows them, no emoji, no exclamation marks, no slash gender forms.
3. **Static data only.** No backend, no fetch, no Supabase, no real forms. Buttons navigate or toggle local state (`useState`) – nothing is saved.
4. Hebrew UI, `dir="rtl"`. Numbers, prices, dates and times inside `<bdi dir="ltr">` (use the `Num` component).
5. Mobile first (390px). Must look right at 375px. Desktop (≥ 1024px): content max 1200px, the tab bar links move into the top bar, narrow pages get a side panel (`SidePanel` or `ListingSummary`).
6. Shared layout: every page, including the home page, renders inside `AppLayout` = skip link + `Navbar` + page + `Footer`. Pages never re-create them.
7. Icons: `lucide-react`, size 18, strokeWidth 1.5.
8. Accessibility: touch targets ≥ 44px, labels above inputs, visible focus ring, errors with text + icon, one `h1` per page, reduced motion respected.
9. Small steps: one component or page per task, check in the browser (`npm run dev`), then `git commit`.
10. New page → add its route in `App.jsx`, a row in `docs/TASKS.md` route table, and a link in `/screens`.
11. **Prices only from `src/data/pricing.js`.** Publishing, screening and viewings are free, renters never pay, the landlord pays once when opening the report. Never write a price inside a component.
12. Copy: specific and credible. No invented testimonials or numbers, no third-party brand in headlines.
