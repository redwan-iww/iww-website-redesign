# IWW Contact Page — Brief & Prompts

**Page goal:** turn intent into a booked call with as little friction as possible.
**URL:** `/contact/`
**Source:** `docs/09-section-by-section-instructions.md` §8 (C1–C5) and `docs/08-mock-site-build-instructions.md` §5.11 and §6.
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`): lots of white space, few boxes, one main button per screen, navy only in the hero and the closing CTA.

## The 6 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | C1 Ask + reply-time promise, C2 Form → booking | Navy gradient | New |
| 3 | Other ways to reach us | C3 Phone, email, both offices, hours, support portal + C5 Vendor note | White | New |
| 4 | What happens next | C4 3 steps + consultant | Off-white `#FAFAFA` | New |
| 5 | FAQ | Answer the last doubts before booking | White | New |
| 6 | Closing CTA & footer | Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

The form card in the hero swaps in place to step 2 (D1) and then the booking calendar (D2). No extra mocks are needed for those states.

## Images to attach per section
All files are in `section-assets` next to this file. Attach the PNGs; the SVGs are for the real build. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark · star icon (amber) |
| 3 — Other ways to reach us | `03-other-ways-to-reach-us` | phone, mail, map-pin, clock icons |
| 4 — What happens next | `04-what-happens-next` | nothing |
| 5 — FAQ | `05-faq` | nothing |
| 6 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`.

**Lessons so far:** the generator keeps making headings and icons too big, and sometimes adds browser bars or phone bodies. Every prompt below repeats the sizes, says "do not enlarge" and asks for plain frames. If a result still comes out oversized, ask for "about 35% smaller" rather than pixel values.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `v2/pages/01-homepage/1 — Navigation.png`.

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A, Ink #060611. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Contact page hero only.
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- LEFT (58% width):
  • Breadcrumb (light grey, 14px): "Home › Contact".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Book a free Zoho consultation" — the word "consultation" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Tell us what you need and pick a time. A real consultant replies within" + small amber tag [[1 business day]].
  • One small trust line (light grey, 14px): "Zoho Authorized Partner · 5.0" + the attached star icon (amber) + "on Zoho Marketplace".
- RIGHT (42% width): a simple white form card (16px radius, no heavy shadow): small grey "Step 1 of 2" top-right (13px); title "Get your free CRM Health Check" (ink, 600, 20px); fields "Full name", "Work email", "What do you need?" (dropdown); full-width coral button "CONTINUE"; under it a small grey line "Free 30-min review · No obligation".
MOBILE: breadcrumb, H1, sub-line, trust line, then the form card.
RULES: only ONE coral button (CONTINUE), no screenshot, no ticks row, no extra icons. H1 48px desktop / 32px mobile — do not enlarge.
```

### 3 — Other ways to reach us
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, no cards. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Other ways to reach us. White background.
- Left-aligned H2 (ink, Poppins 700, 40px): "Other ways to reach us".
- 56px space, then 3 equal columns, 48px gap, no boxes:
  • COLUMN 1 — "Talk to us" (ink, Poppins 600, 20px), then 3 rows, each an attached icon (indigo, 24px) + text (16px), 20px apart:
    – phone icon + amber tag [[phone number]]
    – mail icon + "admin@instawebworks.com.au" (indigo)
    – clock icon + amber tag [[Mon–Fri, 9 am–5 pm AEST]]
    Then 24px space and an indigo text link (15px): "Existing client? Go to the support portal →".
  • COLUMN 2 — a map placeholder (full column width, 160px tall, 12px radius, very light grey #EEEEF2 fill, a small amber tag [[map]] in the centre), then 20px space, "Melbourne HQ" (ink, Poppins 600, 18px), then attached map-pin icon (indigo, 20px) + "12 Dimboola Rd, Broadmeadows VIC 3047" (grey, 16px).
  • COLUMN 3 — same as column 2: map placeholder with [[map]] tag, "Chattogram engineering office" (ink, Poppins 600, 18px), map-pin icon + "A K Tower, 3rd Floor, 599 Ramjoy Mahajon Lane, Khatungonj, Chattogram" (grey, 16px, max 2 lines).
- 56px space, then one left-aligned small line (grey, 14px): "Selling services to us? Please email" + amber tag [[vendors@…]] + "instead."
MOBILE: the 3 columns stack (Talk to us, Melbourne, Chattogram), 40px apart, then the vendor line.
RULES: no cards, no buttons, no shadows, no real map images — only the light-grey placeholders. Icons 24px and H2 40px — do not enlarge.
```

### 4 — What happens next
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: What happens next. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "What happens next".
- 64px space, then a horizontal timeline: one thin indigo line (2px) with 3 small indigo dots (12px) on it, evenly spaced; the line starts at the first dot and ends exactly at the last dot (not beyond). Each dot sits directly above the LEFT edge of its step's text. Under each dot, left-aligned: step name (ink, Poppins 600, 18px), timing (indigo, Poppins 500, 15px), one line (grey, 15px, max 2 lines):
  1. "We reply" — [[within 1 business day]] — "A real consultant gets back to you, not a bot."
  2. "Free 30-min call" — "At a time you choose" — "We talk through your CRM and what you need."
  3. "Fixed-price proposal" — [[within 48 hours]] — "Scope, timeline and a fixed price. No obligation."
- 64px space, then one centred row: a small grey circle with initials (48px — do not enlarge) + small amber tag [[approved photo]] under it, then beside it "You'll speak with" (grey, 14px) above amber tag [[consultant name]] and "Zoho CRM consultant, Melbourne" (grey, 14px).
MOBILE: the timeline turns vertical (line on the left, dots beside each step), then the consultant row.
RULES: no numbered circles, no cards, no buttons, no face photo, no invented numbers. H2 40px desktop / 28px mobile on one line — do not enlarge.
```

### 5 — FAQ
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, minimal, no boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: FAQ accordion. White background.
- Centred H2 (ink, Poppins 700, 40px desktop, 28px mobile on one line): "Before you book".
- 48px space, then 5 rows separated by thin light-grey lines (#E5E5EA), no cards. Each row: question (ink, Poppins 600, 18px) on the left, an indigo "+" on the right. Only the FIRST row is open: it shows "−" instead of "+" and an answer below (grey, 16px, max 2 lines).
  1. (open) "How quickly will you reply?" — answer: "Within [[1 business day]]. Pick a time in the calendar after the form and you skip the wait."
  2. "What happens on the free call?"
  3. "Is the Health Check really free?"
  4. "Do you work with businesses outside Australia?"
  5. "I'm an existing client — how do I get support?"
MOBILE: same, full width, questions wrap to 2 lines if needed.
RULES: no cards, no buttons, no icons except + and −, only the first answer shown. H2 40px desktop / 28px mobile — do not enlarge.
```

### 6 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `v2/pages/01-homepage/9 — Closing CTA & footer.png`.

---

## Merge into one page
When sections 2–5 are approved, copy homepage `1 — Navigation.png` and `9 — Closing CTA & footer.png` into this folder as `1 — Navigation.png` and `6 — Closing CTA & footer.png`, then attach all 6 PNGs in order 1 → 6.

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these 3 changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`

```
Merge the 6 attached website section mocks into ONE full-length contact page mock.

INPUT: 6 PNGs, attached in page order (1 → 6). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Other ways to reach us · 4 What happens next · 5 FAQ · 6 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as in the mocks: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Other ways to reach us white → What happens next #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("1 business day", "phone number", "Mon–Fri, 9 am–5 pm AEST", "map", "vendors@…", "within 1 business day", "within 48 hours", "approved photo", "consultant name") as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `Contact — desktop.png` and `Contact — mobile.png`.

**Before you share them:** check that the logo, the IWW triangle mark and the icons weren't redrawn, and that small text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- The reused nav has no active state. In the build, there's no "Contact" item in the desktop nav, so nothing is marked; on mobile, mark "Contact" in the D3 menu.
- The hero form is the shared 2-step form: CONTINUE → D1 (step 2) → D2 (success + Zoho Bookings calendar), all in the same card. Hidden source/UTM fields and a honeypot, no CAPTCHA.
- Phone number, hours, reply time, vendor email and consultant name/photo are placeholders until IWW confirms them. Make the phone number a tap-to-call link.
- Map placeholders become Google Maps embeds (lazy-loaded) or static map images with a "Get directions" link. Fix the address typos from the old site.
- FAQ answers 2–5 need real copy before launch. Mark up the FAQ with `FAQPage` schema and add `LocalBusiness` schema for both offices.
