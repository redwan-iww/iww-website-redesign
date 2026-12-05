# IWW Case Study Detail Template — Brief & Prompts

**Page goal:** prove one result, then lead to an enquiry (a Health Check).
**URL:** `/case-studies/furlong-painting/`. This is the example; the same template is reused for every story.
**Source:** `docs/09-section-by-section-instructions.md` §10 (Case study story: Client & context · Challenge · Solution (tech used) · Results `[[metrics]]` · Quote · Closing ask; screenshots optional), `docs/08-mock-site-build-instructions.md` §5.5 (template and "Have a similar problem? → Book a Health Check") and the approved Furlong story card (`06-case-studies-hub`, section 4).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). An editorial, easy-to-read story with lots of white space and few boxes. The page has no coral button of its own; the only one is in the closing CTA. Navy is used only in the hero and the closing CTA.

## The 7 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | Client & context, headline result | Navy gradient | New |
| 3 | Client & challenge | Client facts + the challenge | White | New |
| 4 | What we built | Solution + tech used | Off-white `#FAFAFA` | New |
| 5 | Results | Results with numbers `[[metrics]]` | White | New |
| 6 | Client quote | Quote | Off-white `#FAFAFA` | New |
| 7 | Closing CTA & footer | Closing ask ("Book a free Health Check") | Navy → dark navy | Taken from **01 Homepage → section 9** |

## Content (Furlong Painting)
- **Known:** the headline and summary line from the approved homepage and hub, and the client's quote from the old site (Furlong Painting, Director). The quote is "…practical automation and workflow improvements that simplified how we manage projects and reporting."
- **Drafted:** the challenge paragraphs and the four solution items are drafted from that quote and the headline (quoting, projects, reporting, automation). IWW needs to check them against the real project.
- **Placeholders:** every number, the location, the team size, the Zoho apps used and the contact's name are amber tags. No metric is shown until Furlong approves it in writing (`docs/08-mock-site-build-instructions.md`, open item 4).

## Images to attach per section
All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark · Furlong Painting colour logo |
| 3 — Client & challenge | — | nothing (text only) |
| 4 — What we built | `04-what-we-built` | clipboard-list, settings, bar-chart-3, layers icons |
| 5 — Results | — | nothing (text only) |
| 6 — Client quote | `06-client-quote` | Furlong Painting colour logo |
| 7 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`. Sections 1 and 7 are already in the folder.

**Lessons so far:**
- **Oversizing:** the generator keeps making headings, logos and icons too big. Every prompt repeats the sizes and says "do not enlarge". If a result is still oversized, ask for "about 35% smaller".
- **Heroes:** the navy must fill the frame edge to edge, and the hero triangle mark often comes out too big.
- **Merges:** merges sometimes come back downscaled, squeezed, stretched sideways or with side margins. The merge prompt sets the size, padding and margins.
- **Off-white:** off-white sections sometimes come out white, and placeholder tags sometimes lose their amber fill.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Case study hero only (shorter than a homepage hero, no form, no button).
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px desktop / 40px mobile), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Left-aligned, max width 760px:
  • Breadcrumb (light grey, 14px): "Home › Case Studies › Furlong Painting".
  • The attached Furlong Painting colour logo on a small white rounded tile (12px radius, 12px padding), logo 32px tall, keep the gap in "FUR LONG".
  • Small amber label (13px, uppercase, letter-spaced): "CASE STUDY · TRADES".
  • H1 (white, Poppins 700, 48px, max 2 lines): "How Furlong Painting streamlined quoting with Zoho CRM" — the words "streamlined quoting" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Custom Zoho CRM implementation and automation for a growing painting business."
  • 24px space, then one row of 3 small facts (light grey labels 13px uppercase, white values 15px), separated by thin vertical light lines: "INDUSTRY" Trades · "SERVICES" Implement & Migrate, Integrate & Automate · "HEADLINE RESULT" amber tag [[X% faster quoting]].
MOBILE: same content stacked, left-aligned; the 3 facts stack one per row.
RULES: NO buttons, no form, no screenshot, no stats counters, no extra icons. H1 48px desktop / 32px mobile, logo tile small — do not enlarge.
```

### 3 — Client & challenge
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF, Off-white #FAFAFA. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, editorial, easy to read. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Client facts + the challenge. White background.
- Two columns, 64px gap:
  • LEFT (320px): an "At a glance" panel — off-white #FAFAFA, 16px radius, no border, padding 28px. Title (ink, Poppins 600, 17px) "At a glance". Then 6 rows, each a small grey label (13px, uppercase, letter-spaced) above a value (ink, 15px), 16px apart:
    "CLIENT" Furlong Painting · "INDUSTRY" Trades (painting) · "LOCATION" [[location]] · "TEAM SIZE" [[team size]] · "SERVICES" Implement & Migrate, Integrate & Automate · "ZOHO APPS" Zoho CRM + [[other Zoho apps]]
  • RIGHT (rest of the width, text max 680px): small indigo label (13px, uppercase, letter-spaced) "THE CHALLENGE"; H2 (ink, Poppins 700, 36px, max 2 lines) "Growing fast, with quoting and jobs in separate places"; then 2 paragraphs (grey, 17px, line height 1.6), 20px apart:
    1. "As Furlong Painting grew, quotes, job details and progress updates lived in different places. Every new job meant re-typing the same information, and quotes took longer to get out than the team wanted."
    2. "Managers had no single view of where each job stood, so reporting meant chasing people and building spreadsheets by hand."
MOBILE: the challenge text first (label, H2, paragraphs), then the "At a glance" panel full width.
RULES: no cards other than the one panel, no icons, no buttons, no images. H2 36px desktop / 26px mobile — do not enlarge. Body text 17px, never condensed.
```

### 4 — What we built
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards around the items — icons and text sit directly on the background. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: The solution. Background #FAFAFA.
- Small indigo label (13px, uppercase, letter-spaced) "THE SOLUTION", then left-aligned H2 (ink, Poppins 700, 36px): "What we built".
- 48px space, then two columns, 64px gap:
  • LEFT (50%): 4 items stacked, 32px apart. Each: attached icon (indigo, 28px) on the left, then title (ink, Poppins 600, 18px) and one line (grey, 16px, max 2 lines):
    1. clipboard-list icon — "Quoting inside Zoho CRM" — "Quotes are built from the deal in a few clicks, using [[price list / templates]]."
    2. layers icon — "A custom Jobs module" — "Every job is tracked from accepted quote to completion, in one place."
    3. settings icon — "Workflow automation" — "Follow-ups, job stages and team notifications update automatically."
    4. bar-chart-3 icon — "Live reporting" — "Dashboards show quotes, wins and jobs in progress at a glance."
  • RIGHT (50%): a screenshot placeholder — white panel, 16px radius, 1px light border (#ECECF2), 16:10, very light grey #EEEEF2 inside, with a small amber tag [[screenshot: quote-to-job pipeline — demo data]] in the centre.
- 48px space, then a "Tech used" row: small grey label (13px, uppercase, letter-spaced) "TECH USED", then small pills (14px, 8px radius, white fill, 1px light border, ink text), 8px apart: "Zoho CRM" · "Custom modules" · "Deluge" · "Workflow rules" · "Dashboards" · [[other tools]].
MOBILE: label, H2, the 4 items stacked, the screenshot placeholder full width, then the tech pills wrapping onto 2–3 lines.
RULES: no cards, no shadows, no buttons, no real client data or invented UI. Icons 28px and H2 36px desktop / 26px mobile — do not enlarge. Keep the icons' thin line weight as attached.
```

### 5 — Results
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, bold numbers, lots of space, no boxes. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Results. White background.
- Small indigo label (13px, uppercase, letter-spaced) "THE RESULTS", then left-aligned H2 (ink, Poppins 700, 36px): "What changed for Furlong Painting".
- 56px space, then 3 equal columns, 48px gap, no boxes, each separated by a thin vertical light line (#ECECF2). Each column: the metric as a LARGE amber tag (Poppins 700, 32px text, ink on #FDE68A, 8px radius), 16px space, then one line (grey, 16px, max 2 lines):
  1. [[X% faster quoting]] — "From first visit to quote sent."
  2. [[X hours saved per week]] — "Less re-typing between quotes, jobs and reports."
  3. [[X% of jobs tracked in CRM]] — "One view of every job, for the whole team."
MOBILE: label, H2, then the 3 metrics stacked, separated by thin horizontal lines.
RULES: only these 3 metrics, all as amber tags — never invent numbers. No icons, no charts, no buttons, no cards. H2 36px desktop / 26px mobile, metric text 32px desktop / 26px mobile — do not enlarge.
```

### 6 — Client quote
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Ink #060611, Grey #656565, Amber #FDBD5C, Off-white #FAFAFA. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, one large quote, lots of space. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: One client quote. Background #FAFAFA.
- A large amber quote mark (56px), centred.
- The quote, centred (ink, Poppins 400 italic, 26px desktop / 20px mobile), EXACTLY: "…practical automation and workflow improvements that simplified how we manage projects and reporting."
- 32px space, then centred: the attached Furlong Painting colour logo (28px tall, keep the gap in "FUR LONG"), then the amber tag [[contact name]] (15px), then "Director, Furlong Painting" (grey, 15px).
- 40px space, then a centred indigo text link (15px): "← Back to all case studies".
MOBILE: same, stacked and centred.
RULES: quote word-for-word, no extra quotation marks, no cards, no face photo, no second testimonial, no buttons. Quote mark 56px, logo 28px — do not enlarge.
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
Merge the 7 attached website section mocks into ONE full-length case study page mock.

INPUT: 7 PNGs, attached in page order (1 → 7). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Client & challenge · 4 What we built · 5 Results · 6 Client quote · 7 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Client & challenge white → What we built #FAFAFA → Results white → Client quote #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer.
- IMPORTANT: every #FAFAFA section must have a visible off-white background, full width, even if its source mock looks white.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, the partner badge, client logos or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("X% faster quoting", "location", "team size", "other Zoho apps", "price list / templates", "screenshot…", "other tools", "X hours saved per week", "X% of jobs tracked in CRM", "contact name", "phone number") as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders on the left or right. Every section's content keeps the same side margins (about 80px desktop / 16–20px mobile) and stays centred; content must not stretch towards either edge.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `Case study — desktop.png` and `Case study — mobile.png`.

**Before you share them:** check that the logos, icons and the triangle mark weren't redrawn, that both off-white sections are really off-white, that content is centred with even side margins, and that small text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- **Template:** build Furlong Painting first, then reuse the template for BERI and Study Village. The hero facts, the "At a glance" panel, the solution items, the results and the quote change per story; the section order stays the same.
- **Draft copy:** the challenge paragraphs and the 4 solution items are drafted from the client's quote and the headline. Check them with IWW and the client before launch.
- **Results:** every metric stays an amber placeholder until the client approves the number in writing. If a client won't share numbers, use qualitative results (for example "Quotes sent the same day"), and still never invent a figure.
- **Quote:** use the Furlong quote here only. It must not also appear on the homepage (the homepage uses the BERI quote). Add the contact's name and role once approved.
- **Screenshots:** use demo data only, never real client records.
- **Back link and related stories:** "← Back to all case studies" goes to `/case-studies/`. Optionally add 2 related story cards above the closing CTA once there are more than 3 stories.
- **Schema:** mark up the page as an `Article`, with the client named in `about`. Use real alt text for the logo, for example "Furlong Painting logo".
- **Nav:** mark the Case Studies nav item as the current page (indigo text and a thin amber underline).
