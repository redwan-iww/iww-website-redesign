# IWW 404 Page — Brief & Prompts

**Page goal:** recover lost visitors. Tell them plainly that the page is gone, send them to the pages people look for most, and offer the Health Check.
**URL:** any missing URL. The server returns a real 404 status code.
**Source:** `docs/09-section-by-section-instructions.md` §10 (404: Friendly message · Search or key links · Book CTA) and `docs/06-ux-ui-review.md` (old menu links that go to `#` and lead nowhere).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). It's short and friendly, with no jokes or illustrations. Navy is used only in the hero and the closing CTA.

## The 4 sections

| #   | Section              | Job (from the brief)                  | Background       | Prompt                                 |
| --- | -------------------- | ------------------------------------- | ---------------- | -------------------------------------- |
| 1   | Navigation           | Global header                         | White            | Taken from **01 Homepage → section 1** |
| 2   | Hero                 | Friendly message + way back home      | Navy gradient    | New                                    |
| 3   | Popular pages        | Key links                             | White            | New                                    |
| 4   | Closing CTA & footer | Book CTA ("Book a free Health Check") | Navy → dark navy | Taken from **01 Homepage → section 9** |

**Key links instead of search:** the site has no search yet, so the page uses 4 key links. If search is added later, a search field can go in the hero under the sub-line.

## Images to attach per section

All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section                  | Folder             | Attach                                    |
| ------------------------ | ------------------ | ----------------------------------------- |
| 1 — Navigation           | —                  | nothing (taken from 01 Homepage)          |
| 2 — Hero                 | `02-hero`          | IWW triangle mark                         |
| 3 — Popular pages        | `03-popular-pages` | monitor, layers, bar-chart-3, users icons |
| 4 — Closing CTA & footer | —                  | nothing (taken from 01 Homepage)          |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`. Sections 1 and 4 are already in the folder.

**Lessons so far:**

- **Oversizing:** headings, icons and the hero triangle mark keep coming out too big. Every prompt repeats the sizes; if a result is still oversized, ask for "about 35% smaller".
- **Font:** some sections drift off Poppins. Every prompt starts with a font line.
- **Merges:** merges sometimes come back downscaled, cropped on the right, with frame strips, or with content off-centre. The merge prompt covers all of these; check the left and right margins of every section.

---

### 1 — Navigation

Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero

```
FONT (mandatory): every piece of text is Poppins — a geometric font with round "o", round "a" and round "e". Do NOT use Inter, Arial, Helvetica or any system font.

Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, friendly, no illustrations. Use attached images exactly as provided; never redraw them.

SECTION: 404 page hero only.
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px desktop / 40px mobile), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 760px:
  • Small amber label (13px, uppercase, letter-spaced): "ERROR 404".
  • H1 (white, Poppins 700, 48px, max 2 lines): "We can't find that page" — the words "that page" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "It may have moved, or the link may be out of date. Try one of the pages below, or head back home."
  • A white text link (16px, Poppins 600): "← Back to the homepage".
MOBILE: same content stacked and centred; H1 on up to 3 lines.
RULES: NO buttons, no large "404" number graphic, no illustrations, no emoji, no search field, no extra icons. H1 48px desktop / 32px mobile, triangle mark 48px / 40px — do not enlarge.
```

### 3 — Popular pages

```
FONT (mandatory): every piece of text is Poppins — a geometric font with round "o", round "a" and round "e". Do NOT use Inter, Arial, Helvetica or any system font.

Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Cards white, 16px radius, 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them.

SECTION: Popular pages. White background.
- Centred H2 (ink, Poppins 700, 36px): "Popular pages".
- 48px space, then 4 equal cards in a row (24px gap, padding 28px), each a whole clickable card. Each card: attached icon (indigo, 28px), 16px space, title (ink, Poppins 600, 18px), one line (grey, 15px, max 2 lines), 16px space, indigo text link (15px) with an arrow:
  1. monitor icon — "Services" — "Implementation, customisation, integration and support." — "See services →"
  2. layers icon — "Extensions" — "10 Zoho CRM extensions, built by our own team." — "Browse extensions →"
  3. bar-chart-3 icon — "Case studies" — "How businesses run better on Zoho CRM." — "Read the stories →"
  4. users icon — "About us" — "The team, our story and our offices." — "Meet the team →"
MOBILE: the 4 cards stack full width, 16px apart, icon on the left of the title.
RULES: exactly 4 cards, no coral buttons, no shadows, no extra icons. Icons 28px, H2 36px desktop / 26px mobile — do not enlarge. Keep the icons' thin line weight as attached. Never condense text.
```

### 4 — Closing CTA & footer

Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `4 — Closing CTA & footer.png` (already in this folder).

---

## Merge into one page

When sections 2 and 3 are approved, attach all 4 PNGs in order 1 → 4 (sections 1 and 4 are already in this folder).

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these changes:

- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`
- `exactly 1280px wide` → `390px page width rendered at 2x (780px wide image)`

```
Merge the 4 attached website section mocks into ONE full-length 404 page mock.

INPUT: 4 PNGs, attached in page order (1 → 4). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Popular pages · 4 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Popular pages white → Closing CTA navy gradient flowing straight into the dark navy footer.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons and logos.
- Never redraw or rearrange logos, the IWW triangle mark, the partner badge or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tag ("phone number") as it is.
- Do not add or remove any section, card, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders, frame edges or light strips on the left, right or bottom — including the navy hero, the navy closing CTA and the dark footer. Never draw a section as an inset rounded card.
CENTRING (mandatory): every section's content keeps EQUAL left and right margins (about 80px desktop / 16–20px mobile) — measure both sides. Content must not shift towards either edge.
WIDTH CHECK (mandatory): no word, button, card or icon may be cut off at the right edge. Scale each section to fit as a whole; never crop it.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `404 — desktop.png` and `404 — mobile.png`.

**Before you share them:** check that the triangle mark and icons weren't redrawn, that every section has equal left and right margins, and that nothing is cut off at the right edge.

---

## Notes for the build

- **Status code:** the page must return HTTP 404, not 200, and isn't indexed. Use one static template for every missing URL.
- **Redirects first:** before launch, add 301 redirects for every old URL that has a new home. That includes the old `/zoho-crm-for-<trade>/` pages, the Zoho Products pages and the WorkDrive page. The 404 page is for URLs with no replacement.
- **Tracking:** log 404 hits in analytics with the requested URL and the referrer, and review them monthly to find broken links worth redirecting.
- **Links:** the 4 cards link to `/services/`, `/extensions/`, `/case-studies/` and `/about/`. "← Back to the homepage" goes to `/`. The closing CTA's button opens the Health Check form.
- **Search (later):** if site search is added, put a search field under the hero sub-line and pre-fill it with words from the missing URL.
- **Nav:** no nav item is marked as current on this page.
