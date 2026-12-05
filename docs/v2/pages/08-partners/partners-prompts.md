# IWW For Zoho Partners — Brief & Prompts

**Page goal:** book a partner intro call. This page is for other Zoho partners and agencies who need extra development capacity under their own brand.
**URL:** `/partners/`
**Source:** `docs/09-section-by-section-instructions.md` §10 (For Zoho Partners: Offer & ask · What we build for partners · How engagement works (NDA, white-label, rates `[[ ]]`) · Partner tools (Store Tracker, Deluge Code Backup) · Closing ask; partner testimonials optional), `docs/08-mock-site-build-instructions.md` §5.6, `docs/07-lead-generation-conversion.md` §3 and §6 ("Need extra Zoho developers? White-label with us.") and `docs/02-discovery-answers.md` (who partners are and why they'd pick IWW).
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). Lots of white space, few boxes, and one coral button per screen. Navy is used only in the hero and the closing CTA.

## The 6 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | Offer & ask ("Book a partner intro call") | Navy gradient | New |
| 3 | What we build for partners | Six kinds of work we take on | White | New |
| 4 | How engagement works | 3 steps + white-label, NDA and rates | Off-white `#FAFAFA` | New |
| 5 | Partner tools | Store Tracker and Deluge Code Backup | White | New |
| 6 | Closing CTA & footer | Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

**The partner ask:** the hero button "BOOK A PARTNER INTRO CALL" and the link at the end of section 4 both make the partner ask. The closing CTA is the same as on every other page, so it keeps the Health Check ask, the same choice as on page 05. If you'd rather the page end on the partner ask, the closing CTA can be an edit of the homepage section with new text.

## Images to attach per section
All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark |
| 3 — What we build for partners | `03-what-we-build` | users, monitor, layers, code, download, link icons |
| 4 — How engagement works | — | nothing (text only) |
| 5 — Partner tools | `05-partner-tools` | filled star icon (`icon-star-filled.png`) |
| 6 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`. Sections 1 and 6 are already in the folder.

**Lessons so far:**
- **Oversizing:** headings, icons, logos and the hero triangle mark keep coming out too big. Every prompt repeats the sizes; if a result is still oversized, ask for "about 35% smaller".
- **Condensed text:** long lines sometimes get squashed to fit. Prompts ask for normal letter spacing and allow wrapping.
- **Off-white and tags:** off-white sections sometimes come out white, and placeholder tags sometimes lose their amber fill.
- **Merges:** merges sometimes come back downscaled, stretched sideways, or with frame strips on the edges. The merge prompt covers all of these.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Partner page hero only (no form).
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px desktop / 40px mobile), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 800px:
  • Breadcrumb (light grey, 14px): "Home › For Zoho Partners".
  • Small amber label (13px, uppercase, letter-spaced): "FOR ZOHO PARTNERS & AGENCIES".
  • H1 (white, Poppins 700, 48px, max 2 lines): "White-label Zoho development for partners" — the words "for partners" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Need extra Zoho developers? Our Melbourne-led engineering team builds under your brand, so you can take on more work."
  • ONE coral button "BOOK A PARTNER INTRO CALL".
  • Under it, one small light-grey line (14px): "Your brand · NDA as standard · Rates from" + amber tag [[$/hr]].
MOBILE: same content stacked and centred; H1 on up to 3 lines; full-width button; the small line wraps to 2 lines if needed.
RULES: only ONE button, no form, no screenshot, no logos, no stats row, no extra icons. H1 48px desktop / 32px mobile — do not enlarge.
```

### 3 — What we build for partners
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes — icons and text sit directly on the background. Use attached icons exactly as provided; never redraw them.

SECTION: What we build for partners. White background.
- Left-aligned H2 (ink, Poppins 700, 36px): "What we build for partners".
- One line under it (grey, 17px): "Hand us the work you don't have capacity for. We deliver it as part of your team."
- 56px space, then a 3-column × 2-row grid, equal columns, 48px column gap, 56px row gap, no boxes, left-aligned. Each item: attached icon (indigo, 28px), 20px space, title (ink, Poppins 600, 18px), one line (grey, 16px, normal letter spacing, max 3 lines):
  1. users icon — "Overflow development" — "Extra Zoho developers when your own team is fully booked."
  2. monitor icon — "Widgets & client portals" — "Custom widgets and portals built to your client's spec."
  3. layers icon — "Marketplace extensions" — "Extensions built, published and supported for you."
  4. code icon — "Deluge development" — "Functions, workflows and integrations in Deluge."
  5. download icon — "Data migrations" — "Clean moves from spreadsheets and other CRMs into Zoho."
  6. link icon — "Integrations & APIs" — "Connect Zoho with the other tools your clients use."
MOBILE: 6 items stacked, icon on the left of the text, 32px apart.
RULES: no cards, no shadows, no buttons, exactly 6 items. Icons 28px and H2 36px desktop / 26px mobile — do not enlarge. Keep the icons' thin line weight as attached. Titles Poppins 600, not extra-bold. Never condense text.
```

### 4 — How engagement works
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards around the steps. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: How engagement works. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 36px): "How working with us works".
- 56px space, then a horizontal timeline across 1000px, centred: one thin indigo line (2px) with 3 small indigo dots (12px); the line starts at the first dot and ends exactly at the last dot. Each dot sits directly above the LEFT edge of its step's text. Under each dot: step name (ink, Poppins 600, 17px), timing (indigo, Poppins 500, 15px), one line (grey, 15px, max 2 lines):
  1. "Intro call & NDA" — "30 minutes" — "We learn how you work and sign your NDA before any client details are shared."
  2. "Scope & quote" — [[within 48 hours]] — "A fixed price per project, or a block of hours at your partner rate."
  3. "We build, you deliver" — "Your brand, your client" — "We work in your tools and your process. Your client only sees you."
- 56px space, then one centred row of 3 short facts, separated by thin vertical light lines (#ECECF2). Each: small grey label (13px, uppercase, letter-spaced) above a value (ink, Poppins 600, 16px):
  "BRANDING" White-label, under your name · "CONFIDENTIALITY" NDA as standard · "RATES" amber tag [[$/hr]]
- 40px space, then a centred indigo text link (15px, Poppins 600): "Book a partner intro call →".
MOBILE: H2, the steps as a vertical timeline (line on the left, dots beside each step), the 3 facts stacked with thin lines between them, then the link.
RULES: no numbered circles, no cards, no coral buttons, no invented numbers. H2 36px desktop / 26px mobile — do not enlarge.
```

### 5 — Partner tools
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Cards white, 16px radius, 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Partner tools. White background.
- Left-aligned H2 (ink, Poppins 700, 36px): "Tools we built for Zoho partners".
- One line under it (grey, 17px): "We use them on our own projects — and so can you."
- 48px space, then 2 equal cards side by side (24px gap, padding 32px). Each card: initials tile (48px rounded square, 12px radius, very light indigo #EEEEF7, indigo initials Poppins 600), 16px space, name (ink, Poppins 600, 18px), one line (grey, 15px, max 2 lines), then a bottom row: price as amber tag [[$X]] on the left, the attached filled star (amber, 14px) + amber tag [[rating]] on the right, then an indigo text link (15px) "View details →":
  1. "ST" — "Store Tracker for Zoho CRM" — "Track installs, reviews and revenue for your Marketplace extensions."
  2. "DB" — "Deluge Code Backup for Zoho CRM" — "Back up your clients' Deluge code automatically, so nothing is lost."
MOBILE: the 2 cards stack full width, 16px apart, initials tile on the left of the name.
RULES: exactly 2 cards, no coral buttons, no shadows, no invented prices, ratings or logos. Initials tiles 48px, H2 36px desktop / 26px mobile — do not enlarge.
```

### 6 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `6 — Closing CTA & footer.png` (already in this folder).

---

## Merge into one page
When sections 2–5 are approved, attach all 6 PNGs in order 1 → 6 (sections 1 and 6 are already in this folder).

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`
- `exactly 1280px wide` → `390px page width rendered at 2x (780px wide image)`

```
Merge the 6 attached website section mocks into ONE full-length partner page mock.

INPUT: 6 PNGs, attached in page order (1 → 6). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 What we build for partners · 4 How engagement works · 5 Partner tools · 6 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → What we build white → How engagement works #FAFAFA → Partner tools white → Closing CTA navy gradient flowing straight into the dark navy footer.
- IMPORTANT: "How engagement works" must have a visible off-white #FAFAFA background, full width, even if its source mock looks white.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and initials tiles.
- Never redraw or rearrange logos, the IWW triangle mark, the partner badge or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("$/hr", "within 48 hours", "$X", "rating", "phone number") as they are.
- Do not add or remove any section, card, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders, frame edges or light strips on the left, right or bottom — including the navy closing CTA and the dark footer. Every section's content keeps the same side margins (about 80px desktop / 16–20px mobile) and stays centred; content must not stretch towards either edge.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `Partners — desktop.png` and `Partners — mobile.png`.

**Before you share them:** check that the icons and the triangle mark weren't redrawn, that "How engagement works" is really off-white, that content is centred with even side margins, and that there are no light strips on the edges. If the generator stops part-way, run it again.

---

## Notes for the build
- **Form:** "BOOK A PARTNER INTRO CALL" and "Book a partner intro call →" open the shared 2-step form with "What do you need?" preset to "Partner/White-label", and the Zoho Bookings calendar uses the "Partner Intro Call" meeting type (`docs/07-lead-generation-conversion.md` §3). Set `form_name` to "partners" and route these leads to the partner owner with an assignment rule.
- **Rates:** [[$/hr]] stays a placeholder until IWW confirms a public partner rate. If IWW won't publish one, replace the fact with "Rates on request" and drop it from the hero line.
- **Turnaround:** [[within 48 hours]] for the scoped quote must match IWW's real turnaround.
- **Partner tools:** Store Tracker and Deluge Code Backup link to their extension detail pages (05 template). Prices and ratings must match the Marketplace listings exactly.
- **Optional extra:** a partner testimonial or a "partners we've worked with" logo row can go between sections 4 and 5 once IWW has a partner willing to be named. Don't use client logos here; partners and clients are different audiences.
- **NDA:** confirm that IWW will sign the partner's NDA as standard before launch.
- **Nav:** the page isn't in the simplified main nav. Link to it from the footer (Company column), the homepage "Partner with us" link and the services pages.
- **Mock differences to ignore in the build:** "Partner tools" (section 5) came out in a non-Poppins font with an oversized H2 (about 46px), initials tiles (about 80px) and tags after three attempts. Build it in Poppins with a 36px H2, 48px tiles and 14px tags. "What we build" (section 3) shows icons to the left of the titles on desktop; either icon-left or icon-on-top is fine. The hero button uses wide letter spacing; use the normal button style.
