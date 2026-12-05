# IWW Dialog D2 — Form success + booking calendar — Brief & Prompt

**Goal:** turn a submitted form into a booked call straight away, on our own page.
**What it is:** not a pop-up. After "BOOK MY FREE HEALTH CHECK" in step 2 (D1), the hero form card swaps its contents in place to a thank-you message and an embedded booking calendar. The rest of the hero stays the same.
**Source:** `docs/08-mock-site-build-instructions.md` §6 ("After: success message + embedded booking calendar placeholder — Pick a time that suits you"), `docs/07-lead-generation-conversion.md` §3 (embedded Zoho Bookings) and `docs/06-ux-ui-review.md` (booking should not leave the site).
**Context in the mock:** the approved homepage hero (copied to `section-assets/01-form-success/homepage-hero.png`). The same card is reused in the Contact, Health Check and pillar pages.
**Style:** same calm system as the homepage and D1. One coral button, light borders, no shadow clutter.

## Card contents
| Part | Content |
|---|---|
| Confirmation | Small indigo tick + "Thanks — we've got your details" |
| Ask | "Pick a time for your free 30-min Health Check" |
| Calendar | Month view with available days, one day selected, then time slots for that day |
| Time zone | "Times shown in Melbourne time (AEDT)" |
| Button | "CONFIRM BOOKING" (coral, the only coral button) |
| Fallback | "Not ready to book? We'll email you within 1 business day." |
| Tag | [[Zoho Bookings embed]] marks the calendar as a placeholder |

## Images to attach
The file is in `section-assets` next to this file.

| Folder | Attach | Why |
|---|---|---|
| `01-form-success` | `homepage-hero.png` | Copy of the approved homepage hero (`01-homepage/2 — Hero.png`). Only the form card changes |

Everything else (tick, calendar, arrows) is drawn by the mock tool.

---

## Prompt
```
Edit the attached website hero mock (DESKTOP on the left, MOBILE on the right). Keep everything EXACTLY as it is — background, curve, triangle mark, headline, sub-line, link, reassurance line, frames and canvas. Change ONLY the contents of the white form card, on both desktop and mobile. The card may grow taller; extend the navy hero to fit it and keep the curved bottom edge.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, Grey #656565, White #FFFFFF. Borders 1px light grey (#E5E5EA), 8px radius. Button 8px radius, coral, white UPPERCASE Poppins 500. Card 16px radius, no heavy shadow. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.
STYLE: calm, airy, same as the current card. Do not enlarge anything.

NEW FORM CARD CONTENTS (after the form is sent), top to bottom:
- A small indigo circle with a white tick (24px) on the left of the title (ink, Poppins 600, 20px): "Thanks — we've got your details".
- One line (grey, 15px): "Pick a time for your free 30-min Health Check." + small amber tag [[Zoho Bookings embed]].
- A compact month calendar: header row "December 2026" (ink, Poppins 600, 15px) with small grey "‹" and "›" arrows; weekday letters M T W T F S S (grey, 12px); a 7-column grid of dates (14px). Weekdays are available (ink text); weekends and past days are light grey. ONE date (Thursday 10) is selected: indigo filled circle, white text.
- Under the calendar, small label (ink, 14px) "Thursday 10 December", then 4 time slots as equal pills in a 2×2 grid: "9:30 am" · "11:00 am" · "2:00 pm" · "3:30 pm". "11:00 am" is selected (indigo border, very light indigo fill, indigo text); the others have a light grey border.
- Small grey line (12px): "Times shown in Melbourne time (AEDT)".
- Full-width coral button "CONFIRM BOOKING".
- Under it, small grey line (13px, centred): "Not ready to book? We'll email you within 1 business day."

MOBILE: same card contents, full width, calendar fits the card width. Keep the mobile headline, sub-line, reassurance line and link exactly as they are.
RULES: only ONE coral button, no form fields, no "Step x of 2", no confetti or illustrations, no icons except the tick and the calendar arrows. Do not change anything outside the card.
```

---

## Notes for the build
- In the mock build, this state appears after D1's submit with JS only. The real build embeds the **Zoho Bookings** widget here (same page, no new tab), prefilled with the name and email from the form.
- Booking a time should create the Deal and set Lead Status to "Meeting booked" (see `docs/07-lead-generation-conversion.md`).
- After CONFIRM BOOKING, show a one-line confirmation in the card: "You're booked for Thursday 10 December, 11:00 am. A calendar invite is on its way." No new mock needed.
- If someone skips booking, the "within 1 business day" promise must match IWW's real response time. Confirm it before launch.
- Mobile hero spacing: use the approved homepage hero spacing. The mock squeezed the mobile headline to fit the taller card. Let the hero grow instead.
- In the success state, hide the hero's "Book a free health check →" link (or point it at the card), because the card is already the booking step.
