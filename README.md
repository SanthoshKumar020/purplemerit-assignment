# PurpleMerit Assignment — Creators.app (Figma to Web)

Pixel-measured rebuild of the PurpleMerit Figma assignment
(https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment).
All 44 Figma frames implemented: 25 creator registration/login
(including 8 error/fallback states) + 19 bookings.
Next.js 15 + React 19, no backend (demo data).

Live: https://purplemerit-assignment-pi.vercel.app

## Run
```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build (verified passing)
```

## Measured layout (verified in browser at 1440px viewport)
- Entry card 560×611; phone entry 560×435; existing-account
  password 560×458; new-account password 560×453; reset request
  560×346; check inbox 560×386; OTP 560×386 (6 boxes 56×56).
- Profile card 440 wide (602 empty / 624 after photo); crop card
  440×580. Your Website preview 800 wide with customize panel.
- Landing lo-fi 1440×1396: grey nav, Nav 1–4, Sign In,
  Join as a Creator, placeholder headline, IMAGE PLACEHOLDER.
- Bookings sidebar 266 wide, background #F5F6F9, active pill
  white with #EAE9EE border; nav groups Overview/Main/More,
  Brands & Work badge 3, Karina Dang account row.
- Bookings intro (C0): black hero "Get paid for your time",
  Priya Sharma request card, get-started steps.
- Availability: weekly hours with add-hours inline editor and
  time dropdown, copy-hours popover (incl. same-hours state),
  unavailable-days calendar modal, booking rules, barter card,
  timezone selector, saving state, saved toast, unsaved-changes
  and tab-switch modals.
- Calls: stats, Brands/Fans tabs, needs-response requests
  (Priya ₹1,500, Rohan ₹800), upcoming calls, booking history,
  fan detail drawer, decline modal with refund toast + Undo,
  more menu (cancel/reschedule/cancel all), join-window and
  live states, upcoming-call and call-started notifications.

## Colors (exact Figma sampled hexes)
- Primary black #18171D; purple #592EFF; auth text #353241;
  bookings text #18171D; muted #5F5F69; helper #6C6C77.
- Sidebar #F5F6F9; stat card #F5F5F5; borders #E2E0E6;
  social button #FAFAF8; website/email pill #F1F0EC.
- Error red #E5484D; decline red #D94848; success green
  #2E9260; respond pill #FFF4E5 with #BA7A2A text.
- Disabled auth button #8A8A94; save disabled #ECEAE7;
  avatar placeholder #D9D9D9.

## Flows (all interactive)
- Email sign-up (new): entry → create password → directly
  Complete your profile (no OTP) → crop photo (drag/zoom) →
  Your Website customise (colour/font live preview) →
  building → dashboard. Profile Continue enables only after
  photo + first name + last name + username.
- Email sign-in (existing): entry → enter password → directly
  Bookings first-time intro (C0), since the website was already
  created at sign-up. Demo logic: typing `wrong` or `incorrect`
  as the password shows the incorrect-password error state;
  any other password succeeds.
- Google/Apple: sign-in (existing) → Bookings intro;
  join (new) → Complete your profile.
- Phone: entry (+91 country selector) → OTP (demo code 123456)
  → profile (new) / Bookings intro (existing).
- Password reset: request → check inbox → back to log in.
- Error states: invalid email, weak password, incorrect
  password, incorrect OTP, username taken (with suggestion
  chips), profile photo required, file too large (>5MB or
  non-PNG/JPG), crop upload failed.
- Bookings intro → Set up bookings → Availability; bookings
  main → accept/decline requests, details drawer, live call.

## Deep links
`?demo=login|phone|password|reset|reset-sent|create-password|otp|profile|profile-filled|crop|website|building|dashboard|availability|addhours|copy|copy-again|unavailable|saving|saved|unsaved|unsaved-pricing|bookings|calls|live|drawer|decline|declined|menu|notify|notify-live`

Screenshots (1440px) in `screenshots/`.

## Figma audit notes (18 Dec 2026)
- Frame-by-frame audit of all 44 frames against the Figma file:
  width, height, size, color and layout checked; colors aligned
  to exact Figma sampled hexes listed above.
- Existing-user login: Figma has no outgoing prototype arrow
  from the password screen; per product decision, Log In
  redirects to the Bookings first-time intro (C0), because the
  website is created during sign-up.
- Forgot password: Figma prototype arrows appear swapped; kept
  logical flow Reset request -> Check your inbox -> Back to
  Log In.
- Email signup goes directly to Complete your profile (no OTP);
  phone signup/login uses OTP (demo code 123456).
- Sidebar kept consistent (#F5F6F9) across bookings frames
  where Figma frames vary between white/grey.
