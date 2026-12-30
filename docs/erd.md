# MoveIn – ERD (data design, lesson 7)

This is the spec for the Supabase tables in lesson 8. 19 tables plus `auth.users`.

```mermaid
erDiagram
    "auth.users" ||--|| profiles : "same id"
    profiles ||--o| renter_profiles : fills
    profiles ||--o{ listings : owns
    listings ||--|| listing_addresses : "located at"
    listings ||--o{ listing_media : shows
    listings ||--o{ listing_features : has
    features ||--o{ listing_features : "used in"
    listings ||--o{ viewing_slots : offers
    profiles ||--o{ bookings : books
    viewing_slots ||--o{ bookings : fills
    profiles ||--o{ applications : sends
    listings ||--o{ applications : receives
    profiles ||--o{ saved_listings : saves
    listings ||--o{ saved_listings : "saved in"
    profiles ||--o{ saved_searches : keeps
    profiles ||--o{ questions : asks
    listings ||--o{ questions : "asked about"
    listings ||--o{ listing_views : "viewed in"
    listings ||--o{ rentals : "rented in"
    profiles ||--o{ rentals : rents
    rentals ||--o| payments : "paid once"
    profiles ||--o{ payments : pays
    rentals ||--o{ reports : documents
    reports ||--o{ report_rooms : contains
    report_rooms ||--o{ report_photos : shows

    "auth.users" {
        uuid id PK "managed by Supabase"
        text email
    }

    profiles {
        uuid id PK, FK "same id as auth.users"
        text full_name
        text phone
        text role "renter or landlord, can switch"
        boolean remind_by_email
        boolean answers_by_email
        timestamptz created_at
    }

    renter_profiles {
        uuid id PK
        uuid user_id FK "unique"
        numeric budget_min
        numeric budget_max
        date move_in_date
        int occupants
        boolean has_pets
        boolean has_guarantee
        timestamptz consent_at "when the renter agreed"
        timestamptz created_at
    }

    listings {
        uuid id PK
        uuid user_id FK "the landlord"
        text slug "unique, bialik-12"
        text title
        text description
        text city
        text area "street or area, no house number"
        numeric rent
        numeric rooms "2.5 is possible"
        int size_sqm
        int floor
        date entry_date
        int entry_flex_days "30"
        boolean guarantee_required
        boolean pets_allowed
        text status "draft, published, rented or vacant"
        timestamptz published_at
        timestamptz created_at
    }

    listing_addresses {
        uuid id PK
        uuid listing_id FK "unique"
        text street
        text house_number
        text apartment
        text arrival_note
        timestamptz created_at
    }

    listing_media {
        uuid id PK
        uuid listing_id FK
        text kind "photo or video"
        text room_label
        text file_url "link to a file in Storage"
        int sort_order
        timestamptz captured_at "server time"
        timestamptz created_at
    }

    features {
        uuid id PK
        text name
        text icon "icon name"
        timestamptz created_at
    }

    listing_features {
        uuid id PK
        uuid listing_id FK
        uuid feature_id FK
        text detail "optional"
        timestamptz created_at
    }

    viewing_slots {
        uuid id PK
        uuid listing_id FK
        timestamptz starts_at
        int capacity
        text status "open or cancelled"
        timestamptz created_at
    }

    bookings {
        uuid id PK
        uuid user_id FK "the renter"
        uuid slot_id FK
        text status "booked or cancelled"
        timestamptz reminder_sent_at "so we never send twice"
        timestamptz created_at
    }

    applications {
        uuid id PK
        uuid user_id FK "the renter"
        uuid listing_id FK
        boolean is_match "checked on the server"
        text match_note
        text status "new, chosen or rejected"
        timestamptz created_at
    }

    questions {
        uuid id PK
        uuid user_id FK "who wrote it"
        uuid listing_id FK
        text question
        text answer "empty = waiting for the landlord"
        text answered_by "bot or landlord"
        timestamptz answered_at
        timestamptz created_at
    }

    saved_listings {
        uuid id PK
        uuid user_id FK
        uuid listing_id FK
        timestamptz created_at
    }

    saved_searches {
        uuid id PK
        uuid user_id FK
        text area
        numeric max_rent
        numeric min_rooms
        boolean pets_allowed
        date entry_date
        timestamptz created_at
    }

    listing_views {
        uuid id PK
        uuid listing_id FK
        timestamptz viewed_at "no visitor details"
    }

    rentals {
        uuid id PK
        uuid user_id FK "the chosen renter"
        uuid listing_id FK
        date start_date
        date end_date "empty while active"
        timestamptz created_at
    }

    payments {
        uuid id PK
        uuid user_id FK "the landlord"
        uuid rental_id FK "unique, once per rental"
        numeric amount "99"
        text status "demo or paid"
        timestamptz created_at
    }

    reports {
        uuid id PK
        uuid rental_id FK
        text type "entry or exit"
        timestamptz landlord_signed_at
        timestamptz renter_signed_at
        timestamptz locked_at "after both sign, no edits"
        text pdf_url "link to a file in Storage"
        timestamptz created_at
    }

    report_rooms {
        uuid id PK
        uuid report_id FK
        text name
        text condition "ok, worn or damaged"
        text note
        int sort_order
        timestamptz created_at
    }

    report_photos {
        uuid id PK
        uuid room_id FK
        text file_url "link to a file in Storage"
        timestamptz captured_at "server time"
        timestamptz created_at
    }
```

## Rules the diagram cannot show
- Unique: `listings.slug`, `renter_profiles.user_id`, `listing_addresses.listing_id`, `payments.rental_id`.
- Unique pairs: `listing_features (listing_id, feature_id)`, `applications (user_id, listing_id)`, `saved_listings (user_id, listing_id)`, `reports (rental_id, type)`.
- One active booking per renter and slot. A slot never has more active bookings than `capacity` (checked on the server).
- `captured_at` is always server time.
- `listing_addresses` is readable only by the landlord and by renters with an active booking.
- Publishing needs 1 video and 3 photos in `listing_media`.
- A report with `locked_at` can never change, including its rooms and photos.
- `is_match`, `match_note` and `payments` are written only by the server.
- No passwords and no card details in any table. Files live in Storage, tables keep only the link.

## Calculated, never saved
Free seats, dashboard counters, "+5 from yesterday", profile completion %, "fits you" in search, viewing ended, report waiting for signature, entry/exit differences.

## Suggested build order for lesson 8
1. profiles, renter_profiles, listings, listing_addresses, listing_media, features, listing_features
2. viewing_slots, applications, bookings, questions (enough for a real /dashboard)
3. rentals, payments, reports, report_rooms, report_photos
4. saved_listings, saved_searches, listing_views
