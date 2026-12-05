# IWW Services Hub (`/services/`) — Brief & Prompts

**Page goal:** visitors find the service that matches their need, then book a free Health Check.
**Source:** `docs/09-section-by-section-instructions.md` §3 (S1–S5) and `docs/08-mock-site-build-instructions.md` §5.2.
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`): lots of white space, few boxes, one main button per screen, navy only in the hero and the closing CTA.

## The 7 sections

| #   | Section              | Job (from the brief)                | Background          | Prompt                                 |
| --- | -------------------- | ----------------------------------- | ------------------- | -------------------------------------- |
| 1   | Navigation           | Global header                       | White               | Taken from **01 Homepage → section 1** |
| 2   | Hero                 | S1 Intro & ask                      | Navy gradient       | New                                    |
| 3   | Service areas        | S2 Help visitors pick their service | White               | New                                    |
| 4   | Why us & proof       | S3 Specific proof + 1 case study    | Off-white `#FAFAFA` | New                                    |
| 5   | Pricing              | S4 Pricing signal                   | White               | New                                    |
| 6   | FAQ                  | S5 Objection handling               | Off-white `#FAFAFA` | New                                    |
| 7   | Closing CTA & footer | S5 Closing ask                      | Navy → dark navy    | Taken from **01 Homepage → section 9** |

## Images to attach per section

All files are in `section-assets` next to this file. Attach the PNGs; the SVGs are for the real build. Sections taken from another page have no folder here.

| Section                  | Folder                | Attach                                                                                                        |
| ------------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------- |
| 1 — Navigation           | —                     | nothing (taken from 01 Homepage)                                                                              |
| 2 — Hero                 | `02-hero`             | IWW triangle mark · star icon (amber)                                                                         |
| 3 — Service areas        | `03-service-areas`    | monitor, code, link, users icons                                                                              |
| 4 — Why us & proof       | `04-why-us-and-proof` | Zoho Authorized Partner badge (already cropped, no lavender frame) · star icon · Furlong Painting colour logo |
| 5 — Pricing              | `05-pricing`          | nothing                                                                                                       |
| 6 — FAQ                  | `06-faq`              | nothing                                                                                                       |
| 7 — Closing CTA & footer | —                     | nothing (taken from 01 Homepage)                                                                              |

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

SECTION: Inner-page hero only (shorter than a homepage hero, no form).
- Navy gradient background with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 800px:
  • Breadcrumb (light grey, 14px): "Home › Services".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Zoho CRM services in Australia" — the words "in Australia" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Implement, customise, integrate and support Zoho CRM with a Zoho Authorized Partner in Melbourne."
  • ONE coral button "BOOK A FREE HEALTH CHECK".
  • One small line under the button (light grey, 14px): "5.0" + the attached star icon (amber) + "on Zoho Marketplace · Free 30-min review · No obligation".
MOBILE: same content stacked and centred, full-width button.
RULES: only ONE button, no form, no screenshot, no extra icons. H1 48px — do not enlarge.
```

### 3 — Service areas

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them.

SECTION: Service areas. White background.
- Centred H2 (ink, Poppins 700, 40px): "Find the right service".
- Centred sub-line (grey, 18px): "Start with where you are today."
- 56px space, then 4 cards in a 2×2 grid (24px gap). Inside each card, left-aligned on one shared left edge: attached icon (indigo, 40px), title (indigo, Poppins 600, 20px), a "Best for" line (grey, 15px, italic), 3 short capability lines (ink, 15px, each starting with a small indigo dot), and one text link (indigo, 15px):
  1. attached monitor icon — "Implement & Migrate" — "Best for: new to Zoho CRM, or moving from spreadsheets, Salesforce or HubSpot." — Zoho CRM setup · Data migration · Business process mapping — "Explore implementation →"
  2. attached code icon — "Customise & Develop" — "Best for: a CRM that doesn't match how your team works." — Custom modules & layouts · Deluge development · Widgets & client portals — "Explore customisation →"
  3. attached link icon — "Integrate & Automate" — "Best for: data spread across tools, and staff re-typing it." — Microsoft 365, Google & Dropbox integrations · Workflow automation · Reports & dashboards — "Explore integration →"
  4. attached users icon — "Support & Training" — "Best for: low CRM adoption, or no one to call when it breaks." — Support & maintenance · Team training · User adoption plans — "Explore support →"
- 40px space, then one centred plain line, no card (grey, 16px): "Are you a Zoho partner? We offer white-label development, extensions and Deluge work under your brand." followed by an indigo text link "Partner with us →".
MOBILE: 4 cards stacked, then the partner line.
RULES: no buttons, no shadows, no prices, exactly 4 cards. Icons 40px and H2 40px — do not enlarge.
```

### 4 — Why us & proof

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, Off-white #FAFAFA, White #FFFFFF. Card 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Why us & proof. Background #FAFAFA. Two columns (55% / 45%), 64px gap.
- LEFT:
  • H2 (ink, Poppins 700, 40px): "Why businesses choose us".
  • 3 points, no icons, no boxes, 32px apart. Each: title (ink, Poppins 600, 19px) and one line (grey, 16px):
    1. "Engineering, not templates" — "Real code: Deluge, widgets, APIs and custom logic."
    2. "Proven products" — "7+ Marketplace extensions, 500+ active installs, 5.0 rating."
    3. "Australian accountability" — "Melbourne HQ with our own in-house engineering team."
  • 32px space, then one row: the attached Zoho Authorized Partner badge (32px tall, shown exactly as attached, no frame around it) and, beside it, "5.0" + the attached star icon (amber) + "Zoho Marketplace rating" (grey, 14px).
- RIGHT: one white case-study card (padding 32px):
  • Small indigo label (13px, uppercase, letter-spaced): "CASE STUDY".
  • The attached Furlong Painting colour logo (36px tall, keep the gap in "FUR LONG").
  • Title (ink, Poppins 600, 22px): "How Furlong Painting streamlined quoting with Zoho CRM".
  • Result (ink, Poppins 700, 28px): "X% faster quoting" followed by a small amber tag [[placeholder]]. No amber background block behind the result.
  • Text link (indigo, 15px): "Read the full story →".
MOBILE: left column first, then the card.
RULES: one case study only, no buttons, no screenshot, no icons on the 3 points, no lavender frame around the badge. H2 40px — do not enlarge.
```

### 5 — Pricing

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: How we price. White background.
- Centred H2 (ink, Poppins 700, 40px): "How we price".
- Centred sub-line (grey, 18px): "No surprises — you get a fixed quote before any work starts."
- 56px space, then 3 columns, no boxes, thin vertical light-grey dividers (#ECECF2) between them, text centred. Each: title (ink, Poppins 600, 20px), a price shown ONLY as a small amber tag, and one line (grey, 16px):
  1. "Projects" — [[From $X]] — "Fixed price, scoped after your free Health Check."
  2. "Support plans" — [[From $X/month]] — "Ongoing fixes, changes and help for your team."
  3. "Hourly work" — [[$X/hour]] — "Small changes and ad-hoc developer time."
- 48px space, then one centred line: "Not sure what you need?" (grey, 16px) + indigo text link "Book a free Health Check →".
MOBILE: 3 items stacked with thin horizontal dividers, then the line and link.
RULES: no cards, no coral buttons, no invented prices — prices appear only as the amber placeholder tags. H2 40px — do not enlarge.
```

### 6 — FAQ

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, minimal, no boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: FAQ accordion. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "Common questions".
- 48px space, then 5 rows separated by thin light-grey lines (#E5E5EA), no cards. Each row: question (ink, Poppins 600, 18px) on the left, an indigo "+" on the right. Only the FIRST row is open: it shows "−" instead of "+" and an answer below (grey, 16px, max 2 lines).
  1. (open) "How much does Zoho CRM work cost?" — answer: "Most projects are fixed-price, quoted after a free Health Check. Projects start from [[$X]]."
  2. "How long does a project take?"
  3. "Do you work with businesses outside Australia?"
  4. "Can you fix a setup another partner built?"
  5. "Do you offer ongoing support?"
MOBILE: same, full width, questions wrap to 2 lines if needed.
RULES: no cards, no buttons, no icons except + and −, only the first answer shown. H2 40px — do not enlarge.
```

### 7 — Closing CTA & footer

Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `v2/pages/01-homepage/9 — Closing CTA & footer.png`.

---

## Merge into one page

When sections 2–6 are approved, attach all 7 PNGs in order: homepage `1 — Navigation.png`, the 5 new section PNGs, then homepage `9 — Closing CTA & footer.png`. Use the prompt in [`../merge-prompt.md`](../merge-prompt.md) with the **02 — Services hub** values (once with `DESKTOP`, once with `MOBILE`).

Save the results as `Services hub — desktop.png` and `Services hub — mobile.png`.

## Notes for the build

- The reused nav has no active state. In the build, mark "Services" as the current page (indigo text + a thin amber underline).
- Hero triangle mark: 48px desktop / 40px mobile. Mobile rating line: break after "Marketplace", no trailing dot. Button text Poppins 500 (the mock shows it bolder).
- Prices and the case-study result are placeholders until IWW confirms them.
- FAQ answers 2–5 need real copy before launch. Mark up the FAQ with `FAQPage` schema.
