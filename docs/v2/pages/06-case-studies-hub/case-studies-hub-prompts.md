# IWW Case Studies Hub — Brief & Prompts

**Page goal:** prove results, then lead to an enquiry (a Health Check).
**URL:** `/case-studies/`
**Source:** `docs/09-section-by-section-instructions.md` §10 (Case studies hub: Intro · Browsable stories by industry/service · Closing ask; filters optional), `docs/08-mock-site-build-instructions.md` §5.5 ("Mock with 3 entries: Furlong Painting, BERI, Study Village. All metrics are placeholders") and the approved homepage case study (`01-homepage`, section 6).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). Lots of white space, light-bordered cards, and one coral button per screen. Navy is used only in the hero and the closing CTA.

## The 5 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | Intro | Navy gradient | New |
| 3 | Proof & clients | Credibility (partner badge, stats, client logos) | White | Taken from **01 Homepage → section 3** |
| 4 | Client stories | Browsable stories by industry and service | Off-white `#FAFAFA` | New |
| 5 | Closing CTA & footer | Closing ask ("Book a free Health Check") | Navy → dark navy | Taken from **01 Homepage → section 9** |

The hero has no button. The page's only ask is the Health Check in the closing CTA, and each story card links to its full story (07 template).

## The 3 stories (mock entries from the build doc)
| Client | Industry | Service area | Headline | Result |
|---|---|---|---|---|
| Furlong Painting | Trades | Implement & Migrate · Integrate & Automate | How Furlong Painting streamlined quoting with Zoho CRM | [[X% faster quoting]] |
| BERI | [[industry]] | Customise & Develop | How BERI shaped Zoho CRM around its business processes | [[result metric]] |
| Study Village | Education | [[service]] | [[story headline]] | [[result metric]] |

- The Furlong headline and result are the same as on the approved homepage and the services pages.
- The BERI headline is drafted from its testimonial ("exceptional guidance and customised solutions to optimise our business processes").
- The rest needs IWW's input. Every number stays a placeholder until the client approves it in writing (`docs/08-mock-site-build-instructions.md`, open item 4).

## Images to attach per section
All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark |
| 3 — Proof & clients | — | nothing (taken from 01 Homepage) |
| 4 — Client stories | `04-client-stories` | Furlong Painting colour logo · BERI logo · Study Village logo |
| 5 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`. Sections 1, 3 and 5 are already in the folder.

**Lessons so far:**
- **Oversizing:** the generator keeps making headings, logos and icons too big. Every prompt repeats the sizes and says "do not enlarge". If a result is still oversized, ask for "about 35% smaller".
- **Heroes:** heroes sometimes come back with a white border around the navy. The hero prompt asks for the navy to fill the frame edge to edge.
- **Merges:** merges sometimes come back downscaled, squeezed or with side margins. The merge prompt sets the output size, padding and "no margins".
- **Placeholders:** placeholder tags sometimes lose their amber fill. Each prompt asks for amber tags in double brackets.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: Inner-page hero only (shorter than a homepage hero, no form, no button).
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 800px:
  • Breadcrumb (light grey, 14px): "Home › Case Studies".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Zoho CRM results for real businesses" — the words "real businesses" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "How trades, education and service businesses run better on Zoho CRM — set up and built by our own engineers."
MOBILE: same content stacked and centred; H1 on up to 3 lines.
RULES: NO buttons, no form, no screenshot, no logos, no stats row, no extra icons. H1 48px desktop / 32px mobile — do not enlarge.
```

### 3 — Proof & clients
Taken from **01 Homepage → section 3 (Proof & clients)**. No prompt needed: use `3 — Proof & clients.png` (already in this folder).

### 4 — Client stories
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Cards white, 16px radius, 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, editorial. Use attached logos exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Client stories. Background #FAFAFA.
- Left-aligned H2 (ink, Poppins 700, 40px): "Client stories".
- 24px space, then a filter row: on the left, 4 small pills (14px, 8px radius, 1px light border, white fill): "All" (selected: indigo border, very light indigo #EEEEF7 fill, indigo text) · "Trades" · "Education" · "Professional services". On the right, a small dropdown (white, 1px light border, 8px radius, 14px): "All services" with a chevron.
- 40px space, then ONE featured wide card (full 1120px width, padding 40px), two columns:
  • LEFT (55%): the attached Furlong Painting colour logo (36px tall, keep the gap in "FUR LONG"); 20px space; a small grey label line (13px, uppercase, letter-spaced) "TRADES · IMPLEMENT & MIGRATE"; title (ink, Poppins 600, 26px, max 2 lines) "How Furlong Painting streamlined quoting with Zoho CRM"; one line (grey, 16px) "Custom Zoho CRM implementation and automation for a growing painting business."; 24px space; the result as an amber tag [[X% faster quoting]] (slightly larger, 18px); 24px space; indigo text link (15px) "Read the full story →".
  • RIGHT (45%): a screenshot placeholder — very light grey #EEEEF2 panel, 12px radius, 16:10, with a small amber tag [[screenshot: quoting pipeline — demo data]] in the centre.
- 24px space, then 2 equal cards side by side (24px gap, padding 32px). Each card: logo (32px tall), 16px space, grey label line (13px, uppercase, letter-spaced), title (ink, Poppins 600, 20px, max 2 lines), 20px space, result as an amber tag (16px), 20px space, indigo text link (15px) "Read the full story →":
  1. attached BERI logo — label "[[INDUSTRY]] · CUSTOMISE & DEVELOP" (the industry as an amber tag) — title "How BERI shaped Zoho CRM around its business processes" — result [[result metric]]
  2. attached Study Village logo — label "EDUCATION · [[SERVICE]]" (the service as an amber tag) — title [[story headline]] — result [[result metric]]
MOBILE: H2, the filter pills in one horizontally scrolling row with the dropdown under them (full width), then the featured card stacked (logo, label, title, line, result, link, then the screenshot placeholder), then the 2 cards stacked full width, 16px apart.
RULES: exactly 3 stories, no coral buttons, no shadows, no invented numbers or headlines — only the amber tags. No real client screenshots. Logos as attached (BERI and Study Village are greyscale; keep them greyscale). H2 40px desktop / 28px mobile, logos 36px / 32px — do not enlarge.
```

### 5 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `5 — Closing CTA & footer.png` (already in this folder).

---

## Merge into one page
When section 2 and section 4 are approved, attach all 5 PNGs in order 1 → 5.

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`
- `exactly 1280px wide` → `390px page width rendered at 2x (780px wide image)`

```
Merge the 5 attached website section mocks into ONE full-length case studies page mock.

INPUT: 5 PNGs, attached in page order (1 → 5). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Proof & clients · 4 Client stories · 5 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Proof & clients white → Client stories #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer.
- IMPORTANT: "Client stories" must have a visible off-white #FAFAFA background, full width, even if its source mock looks white.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, the partner badge or client logos. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("X% faster quoting", "screenshot…", "industry", "service", "story headline", "result metric", "phone number") as they are.
- Do not add or remove any section, card, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders on the left or right.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `Case studies hub — desktop.png` and `Case studies hub — mobile.png`.

**Before you share them:** check that the client logos, the partner badge and the triangle mark weren't redrawn, that "Client stories" is really off-white, and that small text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- **Filters:** industry pills and the service dropdown filter the cards client-side, and the URL updates (`?industry=trades&service=implement`) so filtered views can be shared. With only 3 stories, the filters can be hidden until there are 6 or more. Keep the layout the same either way.
- **Featured story:** the newest or strongest story is featured. Every other story uses the small card.
- **Card links:** every card links to its story page (07 Case study detail template), for example `/case-studies/furlong-painting/`.
- **Results:** every result stays a placeholder until the client approves the number in writing. Never show an unapproved metric.
- **Screenshots:** use demo data only, never real client records.
- **Logos:** use real alt text, for example "Furlong Painting logo". The BERI and Study Village logos are greyscale in the repo. Use colour versions on the story pages if the clients provide them.
- **Proof strip:** it's the same component as the homepage. Mark the Case Studies nav item as the current page (indigo text and a thin amber underline).
- **Content to collect from IWW:** BERI's industry, Study Village's service area and headline, and a result metric with written approval for each client.
