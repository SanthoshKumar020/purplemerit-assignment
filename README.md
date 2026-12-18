# Creators.app — PurpleMerit Assignment (Figma → Web)

A pixel-measured rebuild of the PurpleMerit Figma design: creator
registration/login + 1:1 call bookings. **All 44 Figma frames are
implemented** — 25 registration/login (including 8 error states) and
19 bookings — and every frame was audited against the Figma file for
width, height, spacing, size and exact colour.

**Live:** https://purplemerit-assignment-pi.vercel.app
**Stack:** Next.js 15 · React 19 · plain CSS (no UI kit, so the design
matches Figma exactly) · deployed on Vercel

## Try it (2 minutes)

1. **New creator:** Join as a Creator → email → create password →
   complete profile (photo + name + username) → crop photo → your
   website preview (colour/font customise) → dashboard.
2. **Existing creator:** Sign In → email → password → Bookings intro.
   Demo account `aanya@example.com` accepts any password — type
   `wrong` to see the incorrect-password error state.
3. **Phone:** Use Mobile Number → OTP → profile/dashboard.
   Demo code: **123456** (any other code shows the error state).
4. **Bookings:** intro → set weekly hours (add/copy hours, unavailable
   days, saving + toast, unsaved-changes warnings) → requests with
   accept/decline, fan detail drawer, upcoming calls, join/live
   states and call notifications.
5. Refresh the page — your session and dashboard are restored.
   Click the account row in the sidebar to sign out.

Error states are all live: invalid email, weak password, incorrect
password, incorrect OTP, username taken (with suggestions), photo
required, file too large, upload failed.

## How the design match was done

- Each frame built from its Figma CSS values (e.g. entry card
  560×611, password cards 560×458/453, profile card 440 wide,
  bookings sidebar 266 wide), then screenshot-compared frame by frame.
- Colours sampled from Figma and used exactly: primary `#18171D`,
  purple `#592EFF`, sidebar `#F5F6F9`, error `#E5484D`, decline
  `#D94848`, success `#2E9260`, borders `#E2E0E6`.
- Fully responsive (checked 320–1440px); desktop keeps the exact
  Figma layout, mobile collapses the sidebar to a top bar.
- Small Figma gaps resolved sensibly: existing-user login goes to
  the Bookings intro (website is created at sign-up), forgot-password
  follows the logical reset → inbox order, sidebar kept consistent
  where frames vary.

## Current state — honest notes

The assignment's focus is design fidelity, so the backend is
intentionally light for now:

- **Existing vs new user detection works** via a `localStorage` user
  store: signing up saves the user (email/phone, hashed password,
  name, username, photo) in the browser, so re-entering the same
  email routes to "Enter your password", a wrong password is
  rejected, taken usernames are detected, and the session survives
  refresh. This proves the flow logic end-to-end.
- **No database yet.** The planned next step is **Supabase**
  (Postgres + Auth) to move users, profiles, availability and
  bookings server-side with real password hashing and sessions —
  the localStorage store is shaped to swap straight into it.
- **No real SMS OTP yet** — sending codes to a phone needs an SMS
  provider (Twilio/MSG91) with a paid account, so the demo code
  `123456` stands in; the OTP screens, resend timer and error state
  are fully built for it.
- Google/Apple buttons simulate the provider identity; real OAuth
  comes with Supabase Auth.

**What I'd build next:** Supabase auth + database, SMS OTP via
Twilio/MSG91, payments (Razorpay) for paid calls, and real video
call infrastructure (e.g. Daily/LiveKit) behind the join/live states.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (verified passing)
```

Deep links for reviewers:
`?demo=login|phone|otp|profile|website|dashboard|availability|bookings|live|drawer|decline|notify`
