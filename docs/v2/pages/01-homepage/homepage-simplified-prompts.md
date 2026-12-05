# IWW Homepage — Simplified 9-Section Brief & Prompts

**Why:** the 16-section homepage felt crowded compared with sites like Zenatta. This version keeps the same message in **9 calmer sections**, with more white space, fewer boxes, fewer buttons and a quieter colour palette.

## Design principles (apply to every section)

| Principle                      | Rule                                                                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **One idea per section**       | Each section has one heading and one job. No extra sub-blocks                                                                                               |
| **White space**                | 112px top/bottom per section on desktop, 72px on mobile. Content max width 1120px                                                                           |
| **Few boxes**                  | Plain layouts on white. Only extension cards and the form use cards                                                                                         |
| **Calm colour**                | ~75% white/off-white. Navy **only** in the hero and the closing CTA. Coral **only** for primary buttons. Amber only for tiny accents (stars, one underline) |
| **One main button per screen** | Other actions are plain text links                                                                                                                          |
| **Big type, little text**      | Headings 40–48px desktop, max 2 lines of body text per item                                                                                                 |
| **Real brand assets**          | Attach the images listed below; never redraw logos, icons or the triangle mark                                                                              |

## The 9 sections

| #   | Section              | Replaces (old 16-section version)                          | Background                |
| --- | -------------------- | ---------------------------------------------------------- | ------------------------- |
| 1   | Navigation           | Navigation                                                 | White                     |
| 2   | Hero                 | Hero                                                       | Navy gradient             |
| 3   | Proof & clients      | Proof bar + Client logos                                   | White                     |
| 4   | What we do           | Problems + Services                                        | Off-white `#FAFAFA`       |
| 5   | Extensions           | Extensions + Custom-work banner                            | White                     |
| 6   | Featured case study  | Case studies (3 cards → 1 story)                           | Off-white `#FAFAFA`       |
| 7   | Why IWW              | Why IWW + Process + Partner band                           | White                     |
| 8   | Testimonial          | Testimonials (2 → 1 large quote)                           | Off-white `#FAFAFA`       |
| 9   | Closing CTA & footer | Closing CTA + Footer (FAQ moves to Contact/Services pages) | Navy gradient → dark navy |

## Images to attach per section

All files are in `v2/section-assets`, one folder per section. Attach everything in that section's folder (PNG files; the SVGs are for the real build).

| Section                  | Folder                      | Attach                                                                                                                      |
| ------------------------ | --------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 1 — Navigation           | `01-navigation`             | Insta Web Works logo                                                                                                        |
| 2 — Hero                 | `02-hero`                   | IWW triangle mark                                                                                                           |
| 3 — Proof & clients      | `03-proof-and-clients`      | Zoho Authorized Partner badge · star icon (amber) · 5 client logos, greyscale                                               |
| 4 — What we do           | `04-what-we-do`             | monitor, code, link, users icons                                                                                            |
| 5 — Extensions           | `05-extensions`             | WorkDrive, OneDrive, Dropbox for Zoho CRM icons                                                                             |
| 6 — Featured case study  | `06-featured-case-study`    | Furlong Painting colour logo                                                                                                |
| 7 — Why IWW              | `07-why-iww`                | code, layers, map-pin icons                                                                                                 |
| 8 — Testimonial          | `08-testimonial`            | none (folder has a note only)                                                                                               |
| 9 — Closing CTA & footer | `09-closing-cta-and-footer` | Insta Web Works logo · Zoho Authorized Partner badge · star icon (amber) · map-pin, mail, LinkedIn, YouTube, Facebook icons |

**Tip:** generate one section at a time, approve it, then move on. Keep each output at full resolution.

---

## Shared style block

This is the full brand reference. Each prompt below has a shortened version that lists only what that section needs (its colours, padding and rules), so each prompt can still be pasted on its own. If you change a brand value here, update it in every prompt too.

```
BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A (primary buttons only),
Amber #FDBD5C (tiny accents only), Navy radial gradient #2C3197 → #060611, Ink #060611,
Grey #656565, White #FFFFFF, Off-white #FAFAFA. Buttons 8px radius, coral, white UPPERCASE
Poppins 500. Content width 1120px. Section padding 112px desktop / 72px mobile.
STYLE: calm, airy, minimal — lots of white space, few boxes, no drop-shadow clutter,
one main button per screen. Use attached images exactly as provided; never redraw them.
Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.
OUTPUT: one PNG, DESKTOP (1280px frame) on the left, MOBILE (390px phone frame) on the right,
light-grey canvas, full resolution.
```

---

### 1 — Navigation

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, White #FFFFFF. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px.
STYLE: calm and minimal, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: Header only, nothing below it.
- White bar, 80px tall desktop / 64px mobile, no border (or a 1px very light line).
- Left: the attached Insta Web Works logo, 44px tall, vertically centred, with generous space around it.
- Centre-right menu (ink, Poppins 500, 15px, wide spacing): Services · Extensions · Case Studies · About
- Right: coral button "BOOK A FREE CONSULTATION".
MOBILE: logo (40px tall) left, small coral "BOOK" button and a hamburger icon right.
RULES: no dropdown shown, no extra items, no other colours.
```

### 2 — Hero

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A, Indigo #383B98. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 128px top/bottom desktop, 80px mobile.
STYLE: calm, airy, lots of space, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Hero only.
- Navy gradient background with a smooth, gentle curved bottom edge into white (no extra decoration lines).
- The attached IWW triangle mark, small (48px), near the top-right. Do not redraw or rearrange it.
- LEFT (60% width):
  • H1 (white, Poppins 700, 56px, max 3 lines): "Zoho CRM, engineered around how your business" + new line "actually works" in amber.
  • One sub-line (light grey, 19px, max 2 lines): "Zoho Authorized Partner in Melbourne. Real engineering, not templates — plus the Marketplace extensions 500+ businesses use."
  • A plain white text link (Poppins 600, 18px) "Book a free health check →" (it scrolls to the form). No coral button here — the form's CONTINUE is the only coral button in the hero.
  • One small line (light grey, 14px): "Free 30-min review · No obligation".
- RIGHT (40% width): a simple white form card (16px radius, no heavy shadow): title "Get your free CRM Health Check" (ink, 600, 20px), fields "Full name", "Work email", "What do you need?" (dropdown), full-width coral button "CONTINUE".
MOBILE: headline, sub-line, form card, then the small reassurance line and the text link. No screenshot anywhere.
RULES: only ONE coral button (CONTINUE), no laptop/CRM screenshot, no progress bar, no ticks row, no extra icons. The triangle mark is three separate flat triangles with gaps — no overlap, no shading.
```

### 3 — Proof & clients

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Content width 1120px. Padding 72px top/bottom desktop, 56px mobile.
STYLE: calm and minimal, no boxes, no dividers, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: One light proof strip on white.
- Row 1 (centred, evenly spaced, no icons, no dividers): the attached Zoho Authorized Partner badge (small) · "7+ Marketplace extensions" · "500+ active installs" · "5.0" + the attached star icon (amber) + "Zoho Marketplace rating" (numbers ink Poppins 700 22px, labels grey 15px).
- 48px space.
- Row 2: small grey label "Trusted by growing businesses across Australia & beyond" (14px), then the 5 attached client logos in one row, greyscale, balanced to the same visual size (~36px tall), evenly spaced, no dividers: Furlong Painting, Citysight Australia, BERI, Apollo International, Study Village.
MOBILE: row 1 as a 2×2 grid (badge + 3 stats), row 2 logos in a horizontally scrolling row.
RULES: no cards, no icons, no dividers, no buttons.
```

### 4 — What we do

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes — icons and text sit directly on the background. Use attached icons exactly as provided.

SECTION: What we do. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 44px): "What we do".
- Centred sub-line (grey, 18px): "Whatever's holding your Zoho CRM back, we fix it."
- 64px space, then 4 columns, generous gaps, no boxes. Each: attached icon (indigo, 40px), a small grey problem line (15px, italic allowed), the service title (indigo, Poppins 600, 20px), one line (grey, 16px), and a text link (indigo, 15px):
  1. attached monitor icon — "Starting fresh or moving systems?" — "Implement & Migrate" — "Set up Zoho CRM or move from your existing system." — "Learn about implementation →"
  2. attached code icon — "Setup doesn't fit your business?" — "Customise & Develop" — "Custom modules, Deluge, widgets and portals." — "Learn about customisation →"
  3. attached link icon — "Too much manual work?" — "Integrate & Automate" — "Connect your tools and automate the busywork." — "Learn about integration →"
  4. attached users icon — "Team not using it?" — "Support & Training" — "Ongoing support and practical training." — "Learn about support →"
MOBILE: 4 items stacked in one column, 40px apart, no boxes.
RULES: no cards, no shadows, no buttons, exactly 4 items.
```

### 5 — Extensions

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, Grey #656565, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no heavy shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them.

SECTION: Extensions. White background.
- Left-aligned H2 (ink, Poppins 700, 44px): "Built by us, used by 500+ businesses".
- Sub-line (grey, 18px): "Our Zoho Marketplace extensions — the same engineering we bring to your project."
- Right of the heading: text link (indigo) "See all 10 extensions →".
- 56px space, then 3 simple cards, each: attached icon (48px), name (ink, Poppins 600, 18px), one line (grey, 16px), and ONE text link (indigo) "View on Marketplace →". No prices, no ratings, no buttons on the cards.
  1. attached "wzc" WorkDrive icon — "WorkDrive for Zoho CRM" — "Auto folders and synced attachments in Zoho WorkDrive."
  2. attached cloud OneDrive icon — "OneDrive for Zoho CRM" — "Keep CRM files in sync with Microsoft OneDrive."
  3. attached box Dropbox icon — "Dropbox for Zoho CRM" — "Keep CRM files in sync with Dropbox."
- 48px space, then one centred plain line (grey, 17px): "Need something custom? Talk to the developers who built these." followed by an indigo text link "Book a free consultation →".
MOBILE: cards stacked, then the custom line and link.
RULES: no coral buttons in this section, no prices, no stars, no placeholders, no banner.
```

### 6 — Featured case study

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, editorial, one story with lots of space. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: One featured case study. Background #FAFAFA.
- Small indigo label (14px, uppercase, letter-spaced): "CASE STUDY".
- Two columns:
  • LEFT: the attached Furlong Painting colour logo (40px tall); H2 (ink, Poppins 700, 40px): "How Furlong Painting streamlined quoting with Zoho CRM"; one line (grey, 18px): "Custom Zoho CRM implementation and automation for a growing painting business."; a large result (Poppins 700, 48px, ink): [[X% faster quoting]]; text link (indigo) "Read the full story →".
  • RIGHT: one clean CRM dashboard screenshot (white UI, simple charts, "Demo Company", NO real client data), 16px radius, soft subtle shadow.
- Below, small text link (grey): "More case studies →".
MOBILE: label, logo, heading, line, result, screenshot, links — stacked.
RULES: one story only, no tags/pills, no extra cards, no invented numbers.
```

### 7 — Why IWW

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, no boxes, no drop-shadow clutter. Use attached icons exactly as provided; never redraw them.

SECTION: Why Insta Web Works. White background (NOT navy).
- Centred H2 (ink, Poppins 700, 44px): "Why Insta Web Works".
- 64px space, then 3 columns, no boxes. Each: attached icon (indigo, 40px), title (ink, Poppins 600, 20px), one line (grey, 16px):
  1. attached code icon — "Engineering, not templates" — "Real code: Deluge, widgets, APIs and custom logic."
  2. attached layers icon — "Proven products" — "7+ Marketplace extensions used by 500+ businesses."
  3. attached map-pin icon — "Australian accountability" — "Melbourne HQ with our own in-house engineering team."
- 64px space, then one centred line showing how we work (grey, 17px; step names ink 600, separated by indigo "→"): "Free Health Check → Fixed-price proposal → Build & launch → Ongoing support".
- 24px space, then one small centred line (grey, 15px): "Zoho partner? We also offer white-label development." with an indigo text link "Partner with us →".
MOBILE: 3 items stacked; the process line wraps to 2 lines; partner line below.
RULES: no navy background, no cards, no numbered circles, no buttons.
```

### 8 — Testimonial

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Ink #060611, Grey #656565, Amber #FDBD5C, Off-white #FAFAFA. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, one large quote, lots of space. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: One testimonial. Background #FAFAFA.
- A large amber quote mark (64px), centred.
- The quote, centred (ink, Poppins 400 italic, 28px desktop / 20px mobile), EXACTLY: "…exceptional guidance and customised solutions to optimise our business processes."
- 32px space, then centred: a grey circle with initials "AJ" (48px) and tag [[approved photo]], name "Dr. Arif Jubaer" (ink, Poppins 600, 17px), role "Co-Founder, BERI" (grey, 15px).
MOBILE: same, stacked and centred.
RULES: quote word-for-word, no extra quotation marks, no cards, no face photo, no second testimonial.
```

### 9 — Closing CTA & footer

```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 → #060611, Dark navy #060611, White #FFFFFF, link grey #A0A0B0, Coral #F15A5A, Amber #FDBD5C. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px.
STYLE: calm, minimal, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Closing CTA flowing straight into the footer (no line, no gap between them).
- CTA (navy gradient, padding 112px desktop / 72px mobile), centred:
  • H2 (white, Poppins 700, 44px): "Ready to make Zoho CRM work for you?"
  • One line (light grey, 18px): "Book a free 30-minute Health Check. No obligation."
  • ONE coral button "BOOK A FREE HEALTH CHECK".
  • Small line (light grey, 14px): "5.0" + the attached star icon (amber) + "on Zoho Marketplace".
- FOOTER (dark navy #060611, padding 64px desktop / 48px mobile), simple 4 columns:
  1. The attached Insta Web Works logo shown in white (keep triangle colours) + "Zoho CRM consulting and development, Melbourne." + the attached Zoho Authorized Partner badge (small).
  2. Services: Implement & Migrate · Customise & Develop · Integrate & Automate · Support & Training
  3. Company: Extensions · Case Studies · About · Contact
  4. Contact (attached map-pin and mail icons, shown small in white): "12 Dimboola Rd, Broadmeadows VIC 3047" · "admin@instawebworks.com.au" · [[phone number]]; then the attached LinkedIn, YouTube and Facebook icons in white.
  • Bottom line (grey, 13px): "© 2026 Insta Web Works · Privacy · Terms".
MOBILE: CTA stacked and centred with a full-width button; footer: logo block, then Services and Company as collapsible rows with "+", then Contact and social icons, then the bottom line.
RULES: no rating block with divider, no curves or amber lines, no extra decoration, no Yelp.
```

---

## What was removed (and where it goes)

| Removed from homepage                           | Where it lives now                                    |
| ----------------------------------------------- | ----------------------------------------------------- |
| Problems cards (5)                              | Merged into "What we do" as one-line problem prompts  |
| Custom-work banner                              | One line under Extensions                             |
| 3 case-study cards                              | 1 featured story; the rest on the Case Studies page   |
| Process step cards                              | One line in "Why IWW"                                 |
| Partner band                                    | One line in "Why IWW"; full detail on a Partners page |
| Second testimonial                              | Case Studies page                                     |
| FAQ (5 questions)                               | Contact and Services pages                            |
| Extension prices/ratings                        | Each extension's own page                             |
| Hero laptop screenshot, ticks row, progress bar | Dropped for a calmer hero                             |
| Chattogram address in footer                    | Contact page                                          |
