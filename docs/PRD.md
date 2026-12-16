# MoveIn – PRD (short)

**One-liner:** MoveIn lets a private landlord rent without a broker: one link in the Yad2 ad leads to a verified listing page, automatic screening, group viewing booking and a digital move-in condition report.

## Users
- **Renter (Maya, 26)** – arrives from a phone, wants to know fast if the apartment fits and book a viewing in one tap.
- **Landlord (Avi, 58)** – wants fewer calls, only matching renters, and a signed condition report.

## Main flows (frontend shells in lesson 6)
1. Welcome → sign-up (email code or Google, no password) → verify email → choose role.
2. Renter: profile (budget, move-in date, occupants) → search or Yad2 link → listing page → ask the bot → book a group viewing (slot full / not eligible states) → booked (address revealed).
3. Landlord: dashboard (empty state / active listing, stats, unanswered questions) → 4-step publish wizard (details, in-app photos, viewing slots, mock payment 99/199 ₪) → published (share link + QR).
4. Move-in condition report: room by room photos + condition → summary + two signatures → signed & locked.
5. Settings & privacy.

## Trust signals
Verified badge with capture date, photo stamp `02.12 · 10:43`, exact address locked until booking, "signed & locked" seal.

## Out of scope now
Backend, real auth, real payment, AI (lessons 7–9). All data is dummy.
