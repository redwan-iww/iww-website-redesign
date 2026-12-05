# IWW Service Pillar Page (template) — Brief & Prompts

**Page goal:** convince a visitor with this specific need, then get the enquiry.
**Template:** one layout reused for all 4 pillars. The mock uses **Customise & Develop** (`/services/zoho-crm-customisation-development/`), the main revenue service. The other 3 pillars only change the text (see "Other pillars" at the end).
**Source:** `docs/09-section-by-section-instructions.md` §4 (P1–P8) and `docs/08-mock-site-build-instructions.md` §5.2.
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`): lots of white space, few boxes, one main button per screen, navy only in the hero and the closing CTA.

## The 8 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | P1 Intro & ask + trust cue | Navy gradient | New |
| 3 | Who it's for | P2 Situations this service fixes | White | New |
| 4 | What's included | P3 Capabilities | Off-white `#FAFAFA` | New |
| 5 | Proof | P4 Case study + testimonial | White | New |
| 6 | Process & pricing | P5 Process & timeline + P6 Pricing signal | Off-white `#FAFAFA` | New |
| 7 | FAQ | P8 Objection handling | White | New |
| 8 | Closing CTA & footer | P8 Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

P7 (related extensions) is optional and left out to keep the page calm. The footer and the homepage already link to extensions.

## Images to attach per section
All files are in `section-assets` next to this file. Attach the PNGs; the SVGs are for the real build. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark · star icon (amber) |
| 3 — Who it's for | `03-who-its-for` | nothing |
| 4 — What's included | `04-whats-included` | layers, code, monitor, users icons |
| 5 — Proof | `05-proof` | Furlong Painting colour logo |
| 6 — Process & pricing | `06-process-and-pricing` | nothing |
| 7 — FAQ | `07-faq` | nothing |
| 8 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`, like the homepage.

**Lessons from the homepage:** the generator kept making headings and icons too big. Every prompt below repeats the sizes and says "do not enlarge". If a result still comes out oversized, ask for "about 35% smaller" rather than pixel values.

---

## Shared style block
The full brand reference. Each prompt below already contains the parts it needs, so it can be pasted on its own.

```
BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A (primary buttons only),
Amber #FDBD5C (tiny accents only), Navy radial gradient #2C3197 → #060611, Ink #060611,
Grey #656565, White #FFFFFF, Off-white #FAFAFA. Buttons 8px radius, coral, white UPPERCASE
Poppins 500. Content width 1120px. Section padding 112px desktop / 72px mobile.
STYLE: calm, airy, minimal — lots of white space, few boxes, no drop-shadow clutter,
one main button per screen. Use attached images exactly as provided; never redraw them.
Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.
SIZES: section headings 40px, never larger; icons 40px, never larger. Do not enlarge.
OUTPUT: one PNG, DESKTOP (1280px frame) on the left, MOBILE (390px phone frame) on the right,
light-grey canvas, full resolution.
```

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `v2/pages/01-homepage/1 — Navigation.png`.

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: Service page hero only.
- Navy gradient background with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- LEFT (58% width):
  • Breadcrumb (light grey, 14px): "Home › Services › Customise & Develop".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Zoho CRM customisation & development" — the word "development" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Custom modules, Deluge, widgets and client portals — built by the team behind 7+ Zoho Marketplace extensions."
  • One small trust line (light grey, 14px): "Zoho Authorized Partner · 5.0" + the attached star icon (amber) + "on Zoho Marketplace".
- RIGHT (42% width): a simple white form card (16px radius, no heavy shadow): title "Get your free CRM Health Check" (ink, 600, 20px), fields "Full name", "Work email", "What do you need?" (dropdown showing "Customisation & Development"), full-width coral button "CONTINUE", and under it a small grey line "Free 30-min review · No obligation".
MOBILE: breadcrumb, H1, sub-line, trust line, then the form card.
RULES: only ONE coral button (CONTINUE), no screenshot, no ticks row, no extra icons. H1 48px — do not enlarge.
```

### 3 — Who it's for
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes.

SECTION: Who this is for. White background.
- Centred H2 (ink, Poppins 700, 40px): "Is this you?"
- 56px space, then 4 statements in a 2×2 grid (64px column gap, 40px row gap), no boxes. Each: a small indigo dot (8px) then the statement (ink, Poppins 500, 18px, max 2 lines):
  1. "Your sales process doesn't fit Zoho's standard modules."
  2. "Staff keep side spreadsheets because the CRM can't track what they need."
  3. "Clients or partners need their own portal to see records and upload files."
  4. "Another partner's setup is half-finished, slow or broken."
- 48px space, then one centred line: "Sound familiar? That's exactly what we fix." (grey, 16px) + indigo text link "Book a free Health Check →".
MOBILE: 4 statements stacked, then the line and link.
RULES: no cards, no icons other than the small dots, no buttons. H2 40px — do not enlarge.
```

### 4 — What's included
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes — icons and text sit directly on the background. Use attached icons exactly as provided; never redraw them.

SECTION: What we build. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "What we build".
- Centred sub-line (grey, 18px): "Anything Zoho CRM's platform allows — written by real developers."
- 64px space, then 4 columns, generous gaps, no boxes, left-aligned. Each: attached icon (indigo, 40px), 24px space, title (indigo, Poppins 600, 20px), one line (grey, 16px, max 2 lines):
  1. attached layers icon — "Custom modules & layouts" — "Modules, fields, layouts and blueprints shaped around how you work."
  2. attached code icon — "Deluge development" — "Custom functions, validation rules and automation logic."
  3. attached monitor icon — "Custom widgets" — "In-CRM widgets that show the right data where your team works."
  4. attached users icon — "Client & partner portals" — "Secure portals where customers view records and upload documents."
MOBILE: 4 items stacked, icon on the left of the text, 32px apart.
RULES: no cards, no shadows, no buttons, exactly 4 items. Icons 40px and H2 40px — do not enlarge. Keep the icons' line weight as attached.
```

### 5 — Proof
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Card 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, editorial. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Proof. White background.
- Centred H2 (ink, Poppins 700, 40px): "Results, not promises".
- 56px space, then two equal columns, 48px gap:
  • LEFT — one case-study card (padding 32px): small indigo label (13px, uppercase, letter-spaced) "CASE STUDY"; the attached Furlong Painting colour logo (36px tall, keep the gap in "FUR LONG"); title (ink, Poppins 600, 22px) "How Furlong Painting streamlined quoting with Zoho CRM"; result (ink, Poppins 700, 28px) "X% faster quoting" followed by a small amber tag [[placeholder]] (no amber background block); text link (indigo, 15px) "Read the full story →".
  • RIGHT — one quote, no card, left-aligned: amber quote mark (40px); quote (ink, Poppins 400 italic, 22px) EXACTLY: "…exceptional guidance and customised solutions to optimise our business processes."; then a row: grey circle with initials "AJ" (48px) + tag [[approved photo]], name "Dr. Arif Jubaer" (ink, Poppins 600, 16px), role "Co-Founder, BERI" (grey, 14px), 16px gap between circle and name.
MOBILE: card first, then the quote.
RULES: quote word-for-word, no extra quotation marks, no face photo, no screenshot, no buttons. Avatar 48px, quote mark 40px, H2 40px — do not enlarge.
```

### 6 — Process & pricing
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: How a project works. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "How a project works".
- 64px space, then a horizontal timeline: one thin indigo line (2px) across the width with 4 small indigo dots (12px) on it, evenly spaced. Under each dot, left-aligned: step name (ink, Poppins 600, 18px), duration (indigo, Poppins 500, 15px), one line (grey, 15px, max 2 lines):
  1. "Free Health Check" — "30 minutes" — "We review your CRM and what you need."
  2. "Fixed-price proposal" — [[within 48 hours]] — "Scope, timeline and a fixed price."
  3. "Build & launch" — [[typically 2–8 weeks]] — "We build, test and train your team."
  4. "Support & improve" — "Ongoing" — "Optional support plan after launch."
- 64px space, then one centred line (grey, 17px): "Customisation projects start from" + small amber tag [[$X]] + "— fixed quote after a free call."
MOBILE: the timeline turns vertical (line on the left, dots beside each step), then the pricing line.
RULES: no numbered circles, no cards, no buttons, no invented numbers. H2 40px — do not enlarge.
```

### 7 — FAQ
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, minimal, no boxes.

SECTION: FAQ accordion. White background.
- Centred H2 (ink, Poppins 700, 40px): "Customisation questions".
- 48px space, then 5 rows separated by thin light-grey lines (#E5E5EA), no cards. Each row: question (ink, Poppins 600, 18px) on the left, an indigo "+" on the right. Only the FIRST row is open: it shows "−" instead of "+" and an answer below (grey, 16px, max 2 lines).
  1. (open) "What can you build in Zoho CRM?" — answer: "Custom modules, Deluge functions, widgets and client portals — anything Zoho CRM's platform and APIs allow."
  2. "Will our customisations survive Zoho updates?"
  3. "Can you fix customisations another partner built?"
  4. "Who owns the code you write?"
  5. "How long does a customisation project take?"
MOBILE: same, full width, questions wrap to 2 lines if needed.
RULES: no cards, no buttons, no icons except + and −, only the first answer shown. H2 40px — do not enlarge.
```

### 8 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `v2/pages/01-homepage/9 — Closing CTA & footer.png`.

---

## Merge into one page
When sections 2–7 are approved, attach all 8 PNGs from this folder in order 1 → 8 (`1 — Navigation.png` and `8 — Closing CTA & footer.png` are copies of the homepage sections). The prompt below is [`../merge-prompt.md`](../merge-prompt.md) with the **03 — Service pillar** values filled in.

Run it **twice**: once as written (DESKTOP), then once for MOBILE with these 3 changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`

```
Merge the 8 attached website section mocks into ONE full-length service page mock.

INPUT: 8 PNGs, attached in page order (1 → 8). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Who it's for · 4 What's included · 5 Proof · 6 Process & pricing · 7 FAQ · 8 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as in the mocks: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Who it's for white → What's included #FAFAFA → Proof white → Process & pricing #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("placeholder", "approved photo", "within 48 hours", "typically 2–8 weeks", "$X", "phone number") as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
```

Save the results as `Service pillar — desktop.png` and `Service pillar — mobile.png`.

**Before you share them:** check that the Furlong logo, the IWW triangle mark and the icons weren't redrawn, and that small text is sharp at full size. If the generator stops part-way, run it again.

## Other pillars (text only, same layout)
| Pillar | URL | H1 (amber word) | Breadcrumb / dropdown value |
|---|---|---|---|
| Implement & Migrate | `/services/zoho-crm-implementation/` | Zoho CRM implementation & **migration** | Implement & Migrate / Implementation |
| Customise & Develop *(mocked)* | `/services/zoho-crm-customisation-development/` | Zoho CRM customisation & **development** | Customise & Develop / Customisation & Development |
| Integrate & Automate | `/services/zoho-crm-integration-automation/` | Zoho CRM integration & **automation** | Integrate & Automate / Integration |
| Support & Training | `/services/zoho-crm-support-training/` | Zoho CRM support & **training** | Support & Training / Other |

Each pillar needs its own "Who it's for" statements, 4 capabilities (from the old services in `docs/08-mock-site-build-instructions.md` §5.2), a matching case study and its own FAQ. Write these before the build; no new mocks are needed.

## Notes for the build
- The reused nav has no active state. In the build, mark "Services" as the current page (indigo text + a thin amber underline).
- Durations, the starting price and the case-study result are placeholders until IWW confirms them.
- FAQ answers 2–5 need real copy before launch. Mark up the FAQ with `FAQPage` schema and the page with `Service` + `BreadcrumbList` schema.
