# MoveIn – PRD (short)

**One-liner:** MoveIn lets a private landlord rent without a broker: one MoveIn link inside any ad (such as Yad2) leads to a verified listing page, automatic screening, group viewing booking and a digital move-in condition report.

## Users
- **Renter (Maya, 26)** – arrives from a phone, wants to know fast if the apartment fits and book a viewing in one tap.
- **Landlord (Avi, 58)** – wants fewer calls, only matching renters, and a signed condition report.

## Main flows (frontend shells in lesson 6)
1. Welcome → sign-up (email code or Google, no password) → verify email → choose role.
2. Renter: profile (budget, move-in date, occupants) → search, or the MoveIn link in the landlord's ad → listing page → ask the bot → book a group viewing (slot full / not eligible states) → booked (address revealed).
3. Landlord: dashboard (empty state / active listing, stats, unanswered questions) → 4-step publish wizard (details, in-app photos, viewing slots, review and publish for free) → published (share link + QR, add another apartment).
4. Found a renter: choose a candidate → open the report (the only payment, mock, 99 ₪) → room by room photos + condition → summary + two signatures → signed & locked.
5. End of rental: move-out report next to the move-in report, room by room → publish the apartment again for free.
6. Settings & privacy.

## Business model (updated 25.12.2026)
- Publishing, screening, bot answers and viewings: free, for any number of apartments.
- Renters: always free.
- Landlord: 99 ₪ once per rental, when opening the signed move-in report. The move-out comparison is included. The report is optional.
- No subscription, no percentage of the rent. "Coming soon" only: sample contract, payment reminders.
- Why: charging for an action inside the product (opening the report) needs no proof that a renter was found. The earlier 99/199 ₪ publishing fee was dropped.
- Still an assumption: that landlords will pay 99 ₪. To check with real landlords.

## Trust signals
Verified badge with capture date, photo stamp `02.12 · 10:43`, exact address locked until booking, "signed & locked" seal.

## Out of scope now
Backend, real auth, real payment, AI (lessons 7–9). All data is dummy.
