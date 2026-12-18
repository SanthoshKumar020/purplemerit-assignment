# PurpleMerit Assignment — Creators.app (Figma to Web)

Pixel-measured rebuild of the PurpleMerit Figma assignment
(https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment).
Deadline: 19 Dec, 2:00 PM. Next.js 15 + React 19, no backend (demo data).

## Run
```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build (verified passing)
```

## Measured layout (verified in browser at 1440px viewport)
- Frame 1440 wide; creator card 560×600, padding 49, inner 462;
  logo 72; heading 24; input 462×54 radius 12; button 462×48 radius 10,
  black #111827, disabled #E6E6E8, social #FAFAF8.
- Password card 560×455, identity pill 462×54 #ECEDE8.
- OTP card 560×384, boxes 56, gap 25 (demo code 123456).
- Profile card 440 / inner 360, avatar 88, name inputs 172, username
  360×54, purple #5B2EFF Continue.
- Crop panel 374. Website: preview + right 512 "Make it yours",
  swatches 36, font rows 454×48, buttons 64 purple.
- Landing: dummy Nav1–Nav4, Sign In, Join as a Creator, placeholder
  H1/copy, IMAGE PLACEHOLDER.
- Bookings: sidebar 272 cream #F7F6F1, main 1100 at x=304 bg #FAFAF7,
  nav groups Overview/Main/More, Brands & Work badge 3, Karina Dang.
  Hero black 1100×390 "Get paid for your time", Priya card, 3 steps.
  Availability left 716×599 / right 356, Mon–Fri 10–1 & 3–6,
  Sat 11–2, Sun unavailable, beige Save availability, tabs.
  Calls stats 257×128, request 736×184 (Priya ₹1,500, Respond 22h),
  next-call Kabir black card, upcoming 736×88, drawer 500,
  decline modal 560, unavailable/unsaved modals, toasts.
  Headings #353241.

## Flows (all interactive)
Email sign-up: entry → create password → directly Complete your
profile (no OTP) → crop (drag/zoom) → website customise (colour/font
live preview) → building → dashboard.
Email sign-in (existing account): entry → enter password → directly
Your Website (no OTP). Demo logic: typing `wrong` or `incorrect` as
the password shows the incorrect-password error state; any other
password succeeds. Password reset: request → check inbox.
Phone: entry → OTP (demo code 123456) → profile (new) / Your
Website (existing).
Bookings hero → Availability (toggles, intervals, copy hours,
unavailable calendar, save/discard, unsaved-changes modal) and
Calls (accept, decline with refund, details drawer, live call).

## Deep links
`?demo=login|phone|password|reset|create-password|otp|profile|crop|website|building|dashboard|availability|calls|decline|drawer|unavailable|unsaved`

Screenshots (1440px) in `screenshots/`.

## Figma audit notes (18 Dec 2026)
- Colors aligned to exact Figma sampled hexes (primary #18171D, purple #592EFF, sidebar #F5F6F9, error #E5484D, decline #D94848, success #2E9260, etc.).
- Existing-user login: Figma has no outgoing prototype arrow from the password screen; per product decision, Log In redirects to Your Website.
- Forgot password: Figma prototype arrows appear swapped; kept logical flow Reset request -> Check your inbox -> Back to Log In.
- Email signup goes directly to Complete your profile (no OTP); phone signup/login uses OTP (demo code 123456).
