# IWW Free Health Check Landing Page — Brief & Prompts

**Page goal:** book the free Zoho CRM Health Check. One offer, one action, minimal navigation (this page also works as an ad landing page).
**URL:** `/health-check/`
**Source:** `docs/08-mock-site-build-instructions.md` §5.7 and §6, `docs/09-section-by-section-instructions.md` §10 (Free Health Check row) and `docs/07-lead-generation-conversion.md` §4 (what the offer includes).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`): lots of white space, few boxes, one main button per screen, navy only in the hero and the closing CTA.

## The 8 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Minimal header | No main nav: logo + phone only | White | New |
| 2 | Hero | Offer & ask + form → booking | Navy gradient | New |
| 3 | What you get | Report contents | White | New |
| 4 | Who it's for | Who should book | Off-white `#FAFAFA` | New |
| 5 | What happens next | 3 steps + consultant photo and name | White | New |
| 6 | Testimonial | One proof element | Off-white `#FAFAFA` | Taken from **01 Homepage → section 8** |
| 7 | FAQ | Objection handling | White | New |
| 8 | Closing CTA & footer | Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

The form card in the hero swaps in place to step 2 (D1) and then the booking calendar (D2). The closing CTA's button scrolls back up to the form.

## Images to attach per section
All files are in `section-assets` next to this file. Attach the PNGs; the SVGs are for the real build. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Minimal header | `01-header` | IWW logo · phone icon |
| 2 — Hero | `02-hero` | IWW triangle mark · star icon (amber) |
| 3 — What you get | `03-what-you-get` | layers, settings, bar-chart, link icons |
| 4 — Who it's for | `04-who-its-for` | nothing |
| 5 — What happens next | `05-what-happens-next` | nothing |
| 6 — Testimonial | — | nothing (taken from 01 Homepage) |
| 7 — FAQ | `07-faq` | nothing |
| 8 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`.

**Lessons so far:** the generator keeps making headings and icons too big, and sometimes adds browser bars or phone bodies. Every prompt below repeats the sizes, says "do not enlarge" and asks for plain frames. If a result still comes out oversized, ask for "about 35% smaller" rather than pixel values.

---

### 1 — Minimal header
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, White #FFFFFF. Content width 1120px.
STYLE: calm and minimal, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Landing-page header only, nothing below it.
- White bar, 80px tall desktop / 64px mobile, a 1px very light line (#ECECF2) at the bottom.
- Left: the attached Insta Web Works logo, 44px tall desktop / 40px mobile, vertically centred.
- Right: the attached phone icon (indigo, 20px) + "Call us" (ink, Poppins 500, 15px) + amber tag [[phone number]].
MOBILE: logo left; on the right only the phone icon (indigo, 24px) inside a 44px tap area, no text.
RULES: NO menu links, NO buttons, NO hamburger icon, no other items.
```

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A, Ink #060611. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: Landing page hero only.
- Navy gradient background with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- LEFT (58% width):
  • Small amber label (13px, uppercase, letter-spaced): "FREE · 30 MINUTES · NO OBLIGATION".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Free Zoho CRM Health Check" — the words "Health Check" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "A senior consultant reviews your Zoho CRM with you, then sends a short report on what to fix first."
  • One small trust line (light grey, 14px): "Zoho Authorized Partner · 5.0" + the attached star icon (amber) + "on Zoho Marketplace".
- RIGHT (42% width): a simple white form card (16px radius, no heavy shadow): small grey "Step 1 of 2" top-right (13px); title "Book your free Health Check" (ink, 600, 20px); fields "Full name", "Work email", "What do you need?" (dropdown); full-width coral button "CONTINUE"; under it a small grey line "Takes 30 seconds · No obligation".
MOBILE: label, H1, sub-line, trust line, then the form card.
RULES: only ONE coral button (CONTINUE), no breadcrumb, no screenshot, no ticks row, no extra icons. H1 48px desktop / 32px mobile — do not enlarge.
```

### 3 — What you get
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes — icons and text sit directly on the background. Use attached icons exactly as provided; never redraw them.

SECTION: What you get. White background.
- Centred H2 (ink, Poppins 700, 40px): "What you get".
- Centred sub-line (grey, 18px): "A 30-minute review of your Zoho CRM, plus a short written report covering:"
- 64px space, then 4 equal columns with equal gaps, no boxes, left-aligned. Each: attached icon (indigo, 40px), 24px space, title (indigo, Poppins 600, 20px), one line (grey, 16px, max 3 lines):
  1. attached layers icon — "Unused features" — "Paid-for features your team isn't using yet."
  2. attached settings icon — "Automation opportunities" — "Manual steps we can automate with workflows or Deluge."
  3. attached bar-chart icon — "Data quality" — "Duplicates, gaps and messy fields that slow your team down."
  4. attached link icon — "Integration gaps" — "Tools that should talk to your CRM but don't."
MOBILE: 4 items stacked, icon on the left of the text, 32px apart.
RULES: no cards, no shadows, no buttons, exactly 4 items. Icons 40px and H2 40px desktop / 28px mobile — do not enlarge. Item titles Poppins 600, not extra-bold. Keep the icons' line weight as attached.
```

### 4 — Who it's for
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes.

SECTION: Who this is for. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "Is it for you?"
- 56px space, then 4 statements in a 2×2 grid using the full 1120px width (each text column about 480px wide, 64px column gap, 40px row gap), no boxes. Each: a small indigo dot (8px) then the statement (ink, Poppins 500, 18px, max 2 lines):
  1. "You're on Zoho CRM, but it feels harder than it should."
  2. "Your team works around the CRM instead of in it."
  3. "You suspect you're paying for features nobody uses."
  4. "You're planning changes and want a second opinion first."
- 48px space, then one centred line (grey, 16px): "Not on Zoho CRM yet? Book anyway — we'll review your current setup instead."
MOBILE: 4 statements stacked, then the line.
RULES: no cards, no icons other than the small dots, no buttons, no links. H2 40px desktop / 28px mobile — do not enlarge. Statements Poppins 500, not bold.
```

### 5 — What happens next
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: What happens next. White background.
- Centred H2 (ink, Poppins 700, 40px): "What happens next".
- 64px space, then a horizontal timeline: one thin indigo line (2px) with 3 small indigo dots (12px) on it, evenly spaced; the line starts at the first dot and ends at the last dot. Under each dot, left-aligned: step name (ink, Poppins 600, 18px), timing (indigo, Poppins 500, 15px), one line (grey, 15px, max 2 lines):
  1. "Book a time" — "Right after the form" — "Pick a 30-minute slot that suits you."
  2. "We review your CRM" — "30 minutes" — "A senior consultant walks through your setup with you."
  3. "Get your report" — [[within 2 business days]] — "Clear next steps, whether you work with us or not."
- 64px space, then one centred row: a grey circle with initials (48px) + small amber tag [[approved photo]], then beside it "Your consultant" (grey, 14px) above amber tag [[consultant name]] and "Zoho CRM consultant, Melbourne" (grey, 14px).
MOBILE: the timeline turns vertical (line on the left, dots beside each step), then the consultant row.
RULES: no numbered circles, no cards, no buttons, no face photo, no invented numbers. H2 40px desktop / 28px mobile on one line — do not enlarge.
```

### 6 — Testimonial
Taken from **01 Homepage → section 8 (Testimonial)**. No prompt needed: use `v2/pages/01-homepage/8 — Testimonial.png`.

### 7 — FAQ
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, minimal, no boxes.

SECTION: FAQ accordion. White background.
- Centred H2 (ink, Poppins 700, 40px desktop, 28px mobile on one line): "Health Check questions".
- 48px space, then 5 rows separated by thin light-grey lines (#E5E5EA), no cards. Each row: question (ink, Poppins 600, 18px) on the left, an indigo "+" on the right. Only the FIRST row is open: it shows "−" instead of "+" and an answer below (grey, 16px, max 2 lines).
  1. (open) "Is it really free?" — answer: "Yes. No cost and no obligation — the report is yours to keep, whether you work with us or not."
  2. "Do I need to be on Zoho CRM already?"
  3. "What do you need from me before the call?"
  4. "Will you try to sell me something?"
  5. "Can my whole team join the call?"
MOBILE: same, full width, questions wrap to 2 lines if needed.
RULES: no cards, no buttons, no icons except + and −, only the first answer shown. H2 40px desktop / 28px mobile — do not enlarge. Questions Poppins 600, not extra-bold.
```

### 8 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `v2/pages/01-homepage/9 — Closing CTA & footer.png`.

---

## Merge into one page
When sections 1–5 and 7 are approved, copy homepage `8 — Testimonial.png` and `9 — Closing CTA & footer.png` into this folder as `6 — Testimonial.png` and `8 — Closing CTA & footer.png`, then attach all 8 PNGs in order 1 → 8.

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these 3 changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`

```
Merge the 8 attached website section mocks into ONE full-length landing page mock.

INPUT: 8 PNGs, attached in page order (1 → 8). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Minimal header · 2 Hero · 3 What you get · 4 Who it's for · 5 What happens next · 6 Testimonial · 7 FAQ · 8 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as in the mocks: Header white → Hero navy gradient (its curved bottom edge flows into the white section below) → What you get white → Who it's for #FAFAFA → What happens next white → Testimonial #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("phone number", "within 2 business days", "approved photo", "consultant name") as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
```

Save the results as `Health Check — desktop.png` and `Health Check — mobile.png`.

**Before you share them:** check that the logo, the IWW triangle mark and the icons weren't redrawn, and that small text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- No main nav on this page: the logo links to the homepage, and the phone number is tap-to-call. The footer stays as it is (it's below the fold and helps trust).
- The hero form is the shared 2-step form: CONTINUE → D1 (step 2) → D2 (success + Zoho Bookings calendar). Set the hidden `form_name` to "health-check" so these leads can be tracked separately from the other forms.
- The closing CTA's "BOOK A FREE HEALTH CHECK" scrolls up to the hero form instead of linking away.
- Report turnaround, phone number and consultant name/photo are placeholders until IWW confirms them.
- The testimonial is the BERI quote. It's also on the homepage, which is fine across pages; just don't show it twice on the same page.
- FAQ answers 2–5 need real copy before launch. Mark up the FAQ with `FAQPage` schema. Add `noindex` only if the page is used purely for ads; otherwise keep it indexable.
- Hero: use a filled amber star in the trust line (the mock shows the outline from `icon-star.png`). On mobile, don't let the amber label break after a dot: keep "FREE · 30 MINUTES · NO OBLIGATION" on one line, or break it as "FREE · 30 MINUTES" / "NO OBLIGATION".
- Small fixes the mocks didn't get right: "What you get" item titles in Poppins 600 (the mock is bolder); "Is it for you?" dots centred on the first line of each statement; "What happens next" desktop line ends at the third dot.
