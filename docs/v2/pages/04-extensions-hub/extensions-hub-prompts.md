# IWW Extensions Hub — Brief & Prompts

**Page goal:** visitors find the right extension and install or trial it. Those who need more are routed to custom work.
**URL:** `/extensions/`
**Source:** `docs/09-section-by-section-instructions.md` §5 (X1–X4) and `docs/08-mock-site-build-instructions.md` §4 (extension groups and naming) and §5.3.
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`): lots of white space, light-bordered cards, one main button per screen, navy only in the hero and the closing CTA.

## The 5 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | X1 Intro + proof | Navy gradient | New |
| 3 | All extensions | X2 All 10, grouped, with benefit, price and rating | White | New |
| 4 | Help me choose + custom work | X3 Storage comparison + X4 Custom work offer | Off-white `#FAFAFA` | New |
| 5 | Closing CTA & footer | Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

X4 (custom work) is a closing line at the end of section 4 rather than its own banner, to keep the page calm. It's the same pattern as the approved homepage Extensions section.

## The 10 extensions (grouped as in the build doc)
| Group | Extension | Benefit line (draft — confirm with IWW) | Price | Rating |
|---|---|---|---|---|
| File Storage | WorkDrive for Zoho CRM | Auto folders and synced attachments in Zoho WorkDrive. | From $10/month | 5.0 |
| File Storage | SharePoint for Zoho CRM | Store and sync CRM files in Microsoft SharePoint. | [[$X]] | [[rating]] |
| File Storage | OneDrive for Zoho CRM | Keep CRM files in sync with Microsoft OneDrive. | [[$X]] | [[rating]] |
| File Storage | Dropbox for Zoho CRM | Keep CRM files in sync with Dropbox. | [[$X]] | [[rating]] |
| Data Tools | De-Duplicate for Zoho CRM | Find and merge duplicate CRM records. | [[$X]] | [[rating]] |
| Data Tools | Google Address Toolkit for Zoho CRM | Autocomplete and check addresses with Google Maps. | [[$X]] | [[rating]] |
| Data Tools | Easy MySQL Sync for Zoho CRM | Sync Zoho CRM data with your MySQL database. | Coming soon | — |
| Developer & Partner Tools | Deluge Code Backup for Zoho CRM | Back up your Deluge code so it's never lost. | [[$X]] | [[rating]] |
| Developer & Partner Tools | Store Tracker for Zoho CRM | Track your Marketplace extensions. For Zoho Partners. | [[$X]] | [[rating]] |
| Developer & Partner Tools | Easy Email for Zoho CRM | [[one-line benefit]] | [[$X]] | [[rating]] |

Only the WorkDrive price ($10/month, from the live site) and the 5.0 rating are confirmed. Everything else is a placeholder.

## Images to attach per section
All files are in `section-assets` next to this file. Sections taken from another page have no folder here.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark · star icon (amber) |
| 3 — All extensions | `03-all-extensions` | WorkDrive, OneDrive, Dropbox icons |
| 4 — Help me choose | `04-help-me-choose` | WorkDrive, OneDrive, Dropbox icons |
| 5 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Missing logos:** only 3 of the 10 logos are in the repo. The mock draws the other 7 as simple initials tiles. Before the build, download the real logos from each Zoho Marketplace listing into `03-all-extensions` (see the README there).

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`.

**Lessons so far:** the generator keeps making headings and icons too big, and sometimes adds browser bars or phone bodies. Every prompt below repeats the sizes, says "do not enlarge" and asks for plain frames. If a result still comes out oversized, ask for "about 35% smaller" rather than pixel values.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `v2/pages/01-homepage/1 — Navigation.png`.

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them.

SECTION: Inner-page hero only (shorter than a homepage hero, no form).
- Navy gradient background with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- Everything centred, max width 800px:
  • Breadcrumb (light grey, 14px): "Home › Extensions".
  • H1 (white, Poppins 700, 48px, max 2 lines): "Zoho CRM extensions by Insta Web Works" — the word "extensions" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "File storage, data and developer tools for Zoho CRM — built and supported by our own engineers."
  • One proof row (light grey, 15px, numbers white Poppins 600), separated by thin dots: "7+ Marketplace extensions" · "500+ active installs" · "5.0" + the attached star icon (amber) + "Zoho Marketplace rating".
  • ONE coral button "BROWSE ALL EXTENSIONS".
MOBILE: same content stacked and centred; the proof row wraps to 2 lines; full-width button.
RULES: only ONE button, no form, no screenshot, no extension logos, no extra icons. H1 48px desktop / 32px mobile — do not enlarge.
```

### 3 — All extensions
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: All extensions. White background.
- Left-aligned H2 (ink, Poppins 700, 40px): "All extensions".
- Then 3 groups, 64px apart. Each group: a small indigo label (13px, uppercase, letter-spaced), 24px space, then cards in a 4-column grid (24px gaps; a group with 3 cards leaves the 4th slot empty).
- Every card (padding 24px): icon (48px), 16px space, name (ink, Poppins 600, 17px, max 2 lines), one line (grey, 15px, max 2 lines), then a bottom row: price (ink, 14px) on the left, "★" (amber) + rating (ink, 14px) on the right, then an indigo text link (14px) "View details →".
- For extensions WITHOUT an attached icon: a 48px rounded square (12px radius) in very light indigo #EEEEF7 with the extension's initials in indigo Poppins 600 (e.g. "SP"). Do NOT invent logos.

  GROUP "FILE STORAGE":
  1. attached "wzc" WorkDrive icon — "WorkDrive for Zoho CRM" — "Auto folders and synced attachments in Zoho WorkDrive." — "From $10/month" — ★ "5.0"
  2. initials tile "SP" — "SharePoint for Zoho CRM" — "Store and sync CRM files in Microsoft SharePoint." — [[$X]] — ★ [[rating]]
  3. attached cloud OneDrive icon — "OneDrive for Zoho CRM" — "Keep CRM files in sync with Microsoft OneDrive." — [[$X]] — ★ [[rating]]
  4. attached box Dropbox icon — "Dropbox for Zoho CRM" — "Keep CRM files in sync with Dropbox." — [[$X]] — ★ [[rating]]
  GROUP "DATA TOOLS":
  5. initials tile "DD" — "De-Duplicate for Zoho CRM" — "Find and merge duplicate CRM records." — [[$X]] — ★ [[rating]]
  6. initials tile "GA" — "Google Address Toolkit for Zoho CRM" — "Autocomplete and check addresses with Google Maps." — [[$X]] — ★ [[rating]]
  7. initials tile "MS" — "Easy MySQL Sync for Zoho CRM" — "Sync Zoho CRM data with your MySQL database." — instead of price/rating: a small grey tag "Coming soon" (light grey #F0F0F4 fill, grey text); instead of the link: a small inline email field "Your email" with an indigo text button "Notify me".
  GROUP "DEVELOPER & PARTNER TOOLS":
  8. initials tile "DB" — "Deluge Code Backup for Zoho CRM" — "Back up your Deluge code so it's never lost." — [[$X]] — ★ [[rating]]
  9. initials tile "ST" — "Store Tracker for Zoho CRM" — "Track your Marketplace extensions. For Zoho Partners." — [[$X]] — ★ [[rating]]
  10. initials tile "EE" — "Easy Email for Zoho CRM" — [[one-line benefit]] — [[$X]] — ★ [[rating]]
MOBILE: group labels stay; cards stack in one column, full width, 16px apart; icon on the left of the name.
RULES: exactly 10 cards in these 3 groups, no coral buttons, no filter tabs, no shadows, no invented prices, ratings or logos. Name every extension exactly as written ("[Product] for Zoho CRM"). Icons 48px and H2 40px desktop / 28px mobile — do not enlarge.
```

### 4 — Help me choose + custom work
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, no heavy table borders. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Which storage extension is right for me? Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "Which storage extension is right for you?"
- Centred sub-line (grey, 18px): "Pick the one that matches where your team already keeps its files."
- 56px space, then a simple comparison table on a white panel (16px radius, 1px light border #ECECF2, no shadow). 4 product columns plus a narrow label column on the left. Thin light-grey lines (#ECECF2) between rows only, no vertical lines.
  • Header row: each column shows the icon (32px) and name (ink, Poppins 600, 15px): attached WorkDrive icon "WorkDrive" · initials tile "SP" (very light indigo square, indigo initials) "SharePoint" · attached OneDrive icon "OneDrive" · attached Dropbox icon "Dropbox".
  • Row "Best if you use" (label grey 14px): "Zoho WorkDrive" · "Microsoft 365 (team sites)" · "Microsoft 365 (personal files)" · "Dropbox".
  • Row "Price": "From $10/month" · [[$X]] · [[$X]] · [[$X]].
  • Row "Rating": "★ 5.0" (amber star) · [[rating]] · [[rating]] · [[rating]].
  • Last row: an indigo text link (14px) in each column: "View details →".
- 56px space, then one centred line (grey, 17px): "Need something custom? We built these — we can build yours." followed by an indigo text link "Talk to the developers →".
MOBILE: the table becomes 4 stacked mini-cards (white, 16px radius, light border), one per product, each listing the same 3 rows as label + value, then the link; then the custom-work line and link.
RULES: no coral buttons, no ticks or crosses, no extra rows, no invented prices or ratings. H2 40px desktop / 28px mobile (2 lines allowed on mobile) — do not enlarge.
```

### 5 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `v2/pages/01-homepage/9 — Closing CTA & footer.png`.

---

## Merge into one page
When sections 2–4 are approved, copy homepage `1 — Navigation.png` and `9 — Closing CTA & footer.png` into this folder as `1 — Navigation.png` and `5 — Closing CTA & footer.png`, then attach all 5 PNGs in order 1 → 5.

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these 3 changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`

```
Merge the 5 attached website section mocks into ONE full-length extensions page mock.

INPUT: 5 PNGs, attached in page order (1 → 5). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 All extensions · 4 Help me choose · 5 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as in the mocks: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → All extensions white → Help me choose #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges, extension icons or initials tiles. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("$X", "rating", "one-line benefit", "phone number") and the "Coming soon" tag as they are.
- Do not add or remove any section, card, button, link or decoration.

Full resolution, sharp text.
```

Save the results as `Extensions hub — desktop.png` and `Extensions hub — mobile.png`.

**Before you share them:** check that the 3 extension logos, the initials tiles and the triangle mark weren't redrawn, and that small card text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- The reused nav has no active state. In the build, mark "Extensions" as the current page (indigo text + a thin amber underline).
- **Proof numbers:** the page lists 10 extensions (9 live + Easy MySQL Sync coming soon) but the proof row says "7+". Confirm the live count with IWW and use one number everywhere (`docs/09-section-by-section-instructions.md` §11 flags the 6+/7+ conflict).
- Replace the 7 initials tiles with the real Marketplace logos (alt text: "[Product] for Zoho CRM logo").
- Benefit lines are drafts; the Easy Email line and all prices/ratings except WorkDrive need IWW's input. Prices and ratings should match the Marketplace listings exactly.
- "View details →" goes to each extension's detail page (05 template). The "Notify me" field posts to a Zoho Campaigns list.
- "BROWSE ALL EXTENSIONS" scrolls to section 3. "Talk to the developers →" goes to Contact with "What do you need?" preset to "Extension support".
- Hero proof row: use a filled amber star (the mock shows the outline from `icon-star.png`). On mobile, stack the 3 proof items one per line with no dots, as in the approved mock.
- All extensions, mobile: card names 15px, benefit lines 14px, price/rating/"View details →" 13px (the mock is smaller); cards can grow taller. Take card copy from the prompt, not the mock: the mock misspells "Autocomplete" in the Google Address card.
- Mark up each extension with `SoftwareApplication` schema (name, price, rating) once the values are confirmed.
