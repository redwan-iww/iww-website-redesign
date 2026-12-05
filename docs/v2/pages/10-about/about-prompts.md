# IWW About Page — Brief & Prompts

**Page goal:** build trust in the people and the company, then lead to a consultation.
**URL:** `/about/`
**Source:** `docs/09-section-by-section-instructions.md` §7 (A1 Who we are · A2 What we focus on & believe · A3 Numbers & credentials · A4 The team · A5 Offices · A6 Closing ask), `docs/08-mock-site-build-instructions.md` §5.10 and `docs/02-discovery-answers.md` §4 (what makes IWW different).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). Lots of white space, few boxes, and one coral button per screen. Navy is used only in the hero and the closing CTA.

## The 7 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | A1 Who we are (headline) | Navy gradient | New |
| 3 | Our story | A1 Short story + A2 What we believe | White | New |
| 4 | Numbers & credentials | A3 Partner badge, certifications, static stats | Off-white `#FAFAFA` | New |
| 5 | The team | A4 People with photos, names and roles | White | New |
| 6 | Offices | A5 Melbourne + Chattogram | Off-white `#FAFAFA` | New |
| 7 | Closing CTA & footer | A6 Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

## Content
- **Reused from the old site:** "Real engineering, not templates" (`docs/09-section-by-section-instructions.md` §11), the 7+ extensions, 500+ installs and 5.0 rating, and both office addresses (typos fixed).
- **Drafted:** the story paragraphs and the three beliefs are drafted from `docs/02-discovery-answers.md` §3–4. IWW needs to check them.
- **Placeholders:** the founding year, years on Zoho, projects delivered, certifications, team names, roles and photos are amber tags until IWW confirms them.

## Images to attach per section
All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark |
| 3 — Our story | — | nothing (text only) |
| 4 — Numbers & credentials | `04-numbers-and-credentials` | Zoho Authorized Partner badge |
| 5 — The team | — | nothing (photo placeholders are drawn) |
| 6 — Offices | `06-offices` | map-pin icon |
| 7 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`. Sections 1 and 7 are already in the folder.

**Lessons so far:**
- **Oversizing:** headings, icons, logos and the hero triangle mark keep coming out too big. Every prompt repeats the sizes; if a result is still oversized, ask for "about 35% smaller".
- **Condensed text and font:** long lines sometimes get squashed, and one section came out in a non-Poppins font. Prompts ask for Poppins and normal letter spacing.
- **Off-white and tags:** off-white sections sometimes come out white, and placeholder tags sometimes lose their amber fill.
- **Merges:** merges sometimes come back downscaled, stretched, cropped on the right, or with sections inset from the edge so content sits off-centre. The merge prompt covers all of these; check the left and right margins of every section.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: About page hero only (shorter than a homepage hero, no form, no button).
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px desktop / 40px mobile), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 800px:
  • Breadcrumb (light grey, 14px): "Home › About".
  • Small amber label (13px, uppercase, letter-spaced): "ABOUT INSTA WEB WORKS".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Real engineering, not templates" — the words "not templates" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "A Zoho Authorized Partner with a Melbourne head office and our own engineering team in Chattogram."
MOBILE: same content stacked and centred; H1 on up to 3 lines.
RULES: NO buttons, no form, no screenshot, no logos, no stats row, no extra icons. H1 48px desktop / 32px mobile, triangle mark 48px / 40px — do not enlarge.
```

### 3 — Our story
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only (geometric, round letters). Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, editorial, easy to read, NO cards or boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Our story + what we believe. White background.
- Two columns, 80px gap:
  • LEFT (55%): small indigo label (13px, uppercase, letter-spaced) "OUR STORY"; H2 (ink, Poppins 700, 36px, max 2 lines) "We build Zoho CRM the way your business works"; then 2 paragraphs (grey, 17px, line height 1.6, normal letter spacing), 20px apart:
    1. "Insta Web Works started in Melbourne in" + amber tag [[year]] + "to help growing businesses get more out of Zoho CRM. Today our own engineering team in Chattogram builds custom modules, widgets, integrations and Marketplace extensions for clients in Australia and worldwide."
    2. "We don't install templates and walk away. We write real code, publish our own products, and support what we build."
  • RIGHT (45%): small indigo label (13px, uppercase, letter-spaced) "WHAT WE BELIEVE", then 3 points stacked, 28px apart, no boxes. Each: a small indigo dot (8px) then a title (ink, Poppins 600, 18px) and one line (grey, 16px, max 2 lines):
    1. "Fit the CRM to the business" — "Not the other way round. Your process comes first."
    2. "Build it properly" — "Clean Deluge, tested integrations and documentation you can keep."
    3. "Stay accountable" — "Australian management, fixed-price proposals and ongoing support."
MOBILE: the story first (label, H2, paragraphs), then the beliefs stacked.
RULES: no cards, no icons other than the small dots, no buttons, no images. H2 36px desktop / 26px mobile — do not enlarge. Never condense text.
```

### 4 — Numbers & credentials
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, bold numbers, no boxes. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Numbers & credentials. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 36px): "Insta Web Works in numbers".
- 56px space, then 4 equal columns, centred, no boxes, separated by thin vertical light lines (#ECECF2). Each: a number (ink, Poppins 700, 36px) above a label (grey, 15px):
  1. amber tag [[X]] + " years" — "working with Zoho"
  2. amber tag [[X+]] — "projects delivered"
  3. "7+" — "Marketplace extensions"
  4. "500+" — "active installs"
- 56px space, then one centred row: the attached Zoho Authorized Partner badge (40px tall), then 32px space, then small grey label (13px, uppercase, letter-spaced) "CERTIFICATIONS" followed by 2 small amber tags [[certification 1]] · [[certification 2]].
MOBILE: H2, the 4 numbers as a 2×2 grid with thin lines between, then the badge, then the certifications line under it.
RULES: no counters or animated digits, no icons, no cards, no buttons, never invent numbers. H2 36px desktop / 26px mobile, numbers 36px / 30px, badge 40px — do not enlarge.
```

### 5 — The team
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal, no cards. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: The team. White background.
- Left-aligned H2 (ink, Poppins 700, 36px): "The people behind the work".
- One line under it (grey, 17px): "A Melbourne-led team of Zoho consultants and engineers."
- 48px space, then a 4-column grid of 8 people (2 rows), 32px column gap, 48px row gap, no cards, centred text. Each person: a light grey circle (#EEEEF2, 96px) with a small amber tag [[photo]] inside, 16px space, amber tag [[name]] (15px), then the role below (grey, 15px):
  Row 1: "Founder & Director, Melbourne" · "Zoho CRM consultant, Melbourne" · "Engineering lead, Chattogram" · "Senior Zoho developer, Chattogram"
  Row 2: "Zoho developer, Chattogram" · "Zoho developer, Chattogram" · "QA & support, Chattogram" · "Client success, Melbourne"
MOBILE: a 2-column grid (4 rows), circles 80px.
RULES: no face photos, no avatars, no illustrations, no cards, no social icons, no buttons. Only the amber [[photo]] and [[name]] tags — never invent names. H2 36px desktop / 26px mobile, circles 96px / 80px — do not enlarge.
```

### 6 — Offices
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, no shadows. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Offices. Background #FAFAFA.
- Left-aligned H2 (ink, Poppins 700, 36px): "Where we work".
- 48px space, then 2 equal columns, 32px gap. Each column: a map placeholder (full column width, 220px tall, 16px radius, very light grey #EEEEF2 fill, a small amber tag [[map]] in the centre), 20px space, office name (ink, Poppins 600, 20px), a small grey line (15px) with what happens there, then the attached map-pin icon (indigo, 20px) + address (grey, 16px, max 2 lines):
  1. "Melbourne HQ" — "Management, consulting and client meetings" — "12 Dimboola Rd, Broadmeadows VIC 3047"
  2. "Chattogram engineering office" — "Our in-house development and support team" — "A K Tower, 3rd Floor, 599 Ramjoy Mahajon Lane, Khatungonj, Chattogram"
MOBILE: the 2 offices stacked, full width, 40px apart.
RULES: no real map images (only the light-grey placeholders), no cards, no buttons. Icon 20px, H2 36px desktop / 26px mobile — do not enlarge.
```

### 7 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `7 — Closing CTA & footer.png` (already in this folder).

---

## Merge into one page
When sections 2–6 are approved, attach all 7 PNGs in order 1 → 7 (sections 1 and 7 are already in this folder).

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`
- `exactly 1280px wide` → `390px page width rendered at 2x (780px wide image)`

```
Merge the 7 attached website section mocks into ONE full-length about page mock.

INPUT: 7 PNGs, attached in page order (1 → 7). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Our story · 4 Numbers & credentials · 5 The team · 6 Offices · 7 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Our story white → Numbers & credentials #FAFAFA → The team white → Offices #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer.
- IMPORTANT: every #FAFAFA section must have a visible off-white background, full width, even if its source mock looks white.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and badges.
- Never redraw or rearrange logos, the IWW triangle mark, the partner badge or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("year", "X", "X+", "certification 1", "certification 2", "photo", "name", "map", "phone number") as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders, frame edges or light strips on the left, right or bottom — including the navy hero, the navy closing CTA and the dark footer. Never draw a section as an inset rounded card.
CENTRING (mandatory): every section's content keeps EQUAL left and right margins (about 80px desktop / 16–20px mobile) — measure both sides. Content must not shift towards either edge, and nothing may be cropped at the right edge.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `About — desktop.png` and `About — mobile.png`.

**Before you share them:** check that the triangle mark and partner badge weren't redrawn, that both off-white sections are really off-white, that every section has equal left and right margins, and that nothing is cut off at the right edge. If the generator stops part-way, run it again.

---

## Notes for the build
- **Story and beliefs:** the copy is drafted from the discovery answers. Check it with IWW, and keep it short. The old "Our Focus" and "Our Values" paragraphs are replaced, and the favicon images are dropped (`docs/09-section-by-section-instructions.md` §7).
- **Numbers:** use static text, never counters. "7+" and "500+" must match the homepage and the extensions hub. Fix the 6+/7+ conflict once, everywhere. Years and projects stay placeholders until IWW confirms them.
- **Credentials:** show only certifications IWW actually holds, with their official badges if available.
- **Team:** use real photos, names and roles with each person's consent. If IWW would rather not show everyone, show the leadership (2–4 people) and add one line about the wider team, for example "Plus [[X]] engineers in Chattogram."
- **Offices:** the map placeholders become static map images or a lazy-loaded embed. The addresses must match the footer and the Contact page exactly.
- **Schema:** add `Organization` and `LocalBusiness` markup for both offices.
- **Nav:** mark About as the current page (indigo text and a thin amber underline).
- **Mock differences to ignore in the build:** "Our story" (section 3) is slightly oversized on desktop (H2 about 44px, body about 20px) and the mobile year tag shows `[[year]` with one bracket missing. Build it at 36px / 17px in Poppins, with the founding year once confirmed.
