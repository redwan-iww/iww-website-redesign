# IWW Extension Detail Template — Brief & Prompts

**Page goal:** start a free trial or install from Zoho Marketplace. Secondary: book custom work.
**URL:** `/extensions/workdrive-for-zoho-crm/`. This is the example; the same template is reused for every extension.
**Source:** `docs/09-section-by-section-instructions.md` §6 (D1–D9), `docs/08-mock-site-build-instructions.md` §5.3 (detail template) and `docs/07-lead-generation-conversion.md` §6 (extension call to action). Copy comes from the live WorkDrive page (`instawebworks.com.au/workdrive-for-zoho-crm/`, read 2 Dec 2026). The brief calls it "the strongest content on the site".
**Style:** same calm system as the approved homepage (`v2/pages/01-homepage`). Lots of white space, few boxes, and one coral button per screen. Navy is used only in the hero and the closing CTA.

## The 10 sections
| # | Section | Job (from the brief) | Background | Prompt |
|---|---|---|---|---|
| 1 | Navigation | Global header | White | Taken from **01 Homepage → section 1** |
| 2 | Hero | D1 Intro + install ask | Navy gradient | New |
| 3 | Problems & fixes | D2 Problem → solution | White | New |
| 4 | See it in action | D3 Demo + setup in 3 steps | Off-white `#FAFAFA` | New |
| 5 | Key features | D4 Six features | White | New |
| 6 | Pricing | D5 Plans + trial | Off-white `#FAFAFA` | New |
| 7 | Reviews | D6 Marketplace reviews | White | New |
| 8 | FAQ | D7 Objection handling | Off-white `#FAFAFA` | New |
| 9 | Custom work + related | D8 Custom-work offer + D9 related extensions | White | New |
| 10 | Closing CTA & footer | Closing ask | Navy → dark navy | Taken from **01 Homepage → section 9** |

The closing CTA is the same as on every other page, so it keeps the Health Check ask. The trial ask is covered by the hero and pricing sections.

## Copy decisions (from the live page)
- **Kept:** the 6 problem/fix pairs, the $10/month and $100/year prices, the 10-day trial with no credit card, the supported modules and editions, and the Marketplace and Documentation links.
- **Fixed:**
  - "Unlimited WorkDrive storage" now reads "Files live in WorkDrive, not in your CRM storage". The brief asks to qualify the unlimited-storage claim.
  - "Sync Zoho CRM Attachments" copied the image/PDF text, so it was rewritten.
  - "Intuitive Design" and "High Performance" are dropped as vague.
  - The empty "See How It Looks" section now has a real placeholder.
- **Placeholders:** the install count is [[installs]]. The live page says "1.4k+ teams" and the homepage says "500+", so IWW needs to confirm one number. Review quotes are [[review text]], to be copied from the Marketplace listing, and both prices are marked to confirm.

## Images to attach per section
All files are in `section-assets` next to this file. Attach the PNGs; the SVGs are for the real build.

| Section | Folder | Attach |
|---|---|---|
| 1 — Navigation | — | nothing (taken from 01 Homepage) |
| 2 — Hero | `02-hero` | IWW triangle mark · WorkDrive icon · star icon (amber) |
| 3 — Problems & fixes | `03-problems-and-fixes` | check icon |
| 4 — See it in action | `04-see-it-in-action` | nothing |
| 5 — Key features | `05-key-features` | folder-plus, refresh-cw, eye, search, settings, layers icons |
| 6 — Pricing | `06-pricing` | check icon |
| 7 — Reviews | `07-reviews` | filled star icon (`icon-star-filled.png`) |
| 8 — FAQ | `08-faq` | nothing |
| 9 — Custom work + related | `09-custom-work-and-related` | OneDrive and Dropbox icons · filled star icon (`icon-star-filled.png`) |
| 10 — Closing CTA & footer | — | nothing (taken from 01 Homepage) |

**Tip:** generate one section at a time, approve it, then move on. Save each approved PNG in this folder as `<#> — <Section>.png`.

**Lessons so far:**
- **Oversizing:** the generator keeps making headings, icons and initials circles too big. Every prompt below repeats the sizes and says "do not enlarge". If a result is still oversized, ask for "about 35% smaller".
- **Heroes:** heroes sometimes come back with a white border around the navy. The hero prompt asks for the navy to fill the frame edge to edge.
- **Merges:** merges sometimes come back downscaled or with side margins. The merge prompt sets the output size and asks for no margins.

---

### 1 — Navigation
Taken from **01 Homepage → section 1 (Navigation)**. No prompt needed: use `1 — Navigation.png` (already in this folder).

### 2 — Hero
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Navy radial gradient #2C3197 (bottom centre) → #060611, White #FFFFFF, Amber #FDBD5C, Coral #F15A5A, Ink #060611. Buttons 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 96px top/bottom desktop, 64px mobile.
STYLE: calm, airy, no drop-shadow clutter. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Extension detail hero only.
- Navy gradient background that fills the frame edge to edge (no white border or margin around it), with a smooth, gentle curved bottom edge into white.
- The attached IWW triangle mark, small (48px), near the top-right. Three separate flat triangles; do not redraw, rearrange or shade them.
- LEFT (55% width):
  • Breadcrumb (light grey, 14px): "Home › Extensions › WorkDrive for Zoho CRM".
  • The attached WorkDrive icon (56px, rounded corners as provided).
  • H1 (white, Poppins 700, 48px, max 2 lines): "WorkDrive for Zoho CRM" — the word "WorkDrive" in amber.
  • One sub-line (light grey, 18px, max 2 lines): "Auto-create folders and sync attachments between Zoho CRM and WorkDrive — without leaving your CRM."
  • One proof row (light grey, 15px, numbers white Poppins 600), separated by thin dots: "5.0" + the attached star icon (amber) + "on Zoho Marketplace" · amber tag [[installs]] · "From $10/month".
  • ONE coral button "START FREE 10-DAY TRIAL", and beside it a white text link (15px, Poppins 500) "Documentation →".
  • Under the button, small light-grey line (14px): "No credit card required · Installs from Zoho Marketplace".
- RIGHT (45% width): a product screenshot placeholder — a white rounded panel (16px radius, 16:10), very light grey #EEEEF2 inside, with a small amber tag [[screenshot: WorkDrive folder inside a CRM record]] in the centre. Slightly tilted is NOT allowed; keep it straight.
MOBILE: breadcrumb, icon, H1, sub-line, proof row (wraps to 2 lines, one item per line if needed, no dangling dots), full-width button, the Documentation link centred under it, the small line, then the screenshot placeholder.
RULES: only ONE coral button, no form, no extra icons, no fake screenshots or invented UI. H1 48px desktop / 32px mobile, icon 56px — do not enlarge.
```

### 3 — Problems & fixes
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes. Use attached icons exactly as provided; never redraw them.

SECTION: Problems and fixes. White background.
- Centred H2 (ink, Poppins 700, 40px): "Common document problems — and how we fix them".
- 56px space, then a two-column list using the full 1120px width, no boxes. Column headers (13px, uppercase, letter-spaced): left "WITHOUT IT" (grey), right "WITH WORKDRIVE FOR ZOHO CRM" (indigo).
- 6 rows, separated by thin light-grey lines (#ECECF2). In each row: left = a small grey dash "–" + the problem (grey, 16px); right = the attached check icon (indigo, 20px) + the fix (ink, Poppins 500, 16px).
  1. "Files scattered everywhere, impossible to find" → "Every CRM record gets its own WorkDrive folder"
  2. "Manual folder creation wastes hours every week" → "Folders are created automatically by workflow triggers"
  3. "Constantly switching between CRM and WorkDrive" → "Manage files without leaving Zoho CRM"
  4. "CRM storage limits hit fast, forcing file deletion" → "Files live in WorkDrive, not in your CRM storage"
  5. "Messy, inconsistent folder structures across teams" → "The same folder template is applied to every record"
  6. "Version chaos and lost file changes" → "WorkDrive's version history, collaboration and secure sharing"
MOBILE: each row stacks: the problem (grey, with dash) on top, the fix (with check icon) under it; rows separated by thin lines. Column headers are hidden on mobile.
RULES: no cards, no red crosses, no buttons, exactly 6 rows. Check icon 20px and H2 40px desktop / 28px mobile (2 lines allowed on mobile) — do not enlarge. Fix text Poppins 500, not bold.
```

### 4 — See it in action
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, no shadows. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: See it in action. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "See it in action".
- Centred sub-line (grey, 18px): "Folders, attachments and search — all inside a Zoho CRM record."
- 48px space, then ONE video placeholder, centred, 880px wide, 16:9, 16px radius, very light grey #EEEEF2 fill with a 1px light border (#E5E5EA). In the centre: a 64px white circle with a small indigo play triangle, and under it a small amber tag [[2-min demo video]].
- 64px space, then a small centred label (indigo, 13px, uppercase, letter-spaced): "SET UP IN 3 STEPS".
- 24px space, then a horizontal timeline across 880px: one thin indigo line (2px) with 3 small indigo dots (12px); the line starts at the first dot and ends exactly at the last dot. Each dot sits directly above the LEFT edge of its step's text. Under each dot: step name (ink, Poppins 600, 17px) and one line (grey, 15px, max 2 lines):
  1. "Install from Zoho Marketplace" — "Start the free 10-day trial. No credit card."
  2. "Connect WorkDrive" — "Sign in once and pick your team folder."
  3. "Choose your modules" — "Pick the modules and folder template to use."
- 32px space, then a centred indigo text link (15px): "Read the setup guide →".
MOBILE: H2, sub-line, the video placeholder full width, then the steps as a vertical timeline (line on the left, dots beside each step), then the link.
RULES: no fake screenshots or invented UI, no numbered circles, no buttons. H2 40px desktop / 28px mobile, play circle 64px — do not enlarge.
```

### 5 — Key features
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, White #FFFFFF. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm, airy, NO cards or boxes — icons and text sit directly on the background. Use attached icons exactly as provided; never redraw them.

SECTION: Key features. White background.
- Left-aligned H2 (ink, Poppins 700, 40px): "Everything you need to manage CRM files".
- 56px space, then a 3-column × 2-row grid, equal columns, 48px column gap, 56px row gap, no boxes, left-aligned. Each item: attached icon (indigo, 32px), 20px space, title (ink, Poppins 600, 18px), one line (grey, 16px, max 3 lines):
  1. folder-plus icon — "Automatic folders" — "A WorkDrive folder for every record, in standard and custom modules."
  2. refresh-cw icon — "Attachment sync" — "Files attached in Zoho CRM are copied to the record's WorkDrive folder."
  3. eye icon — "Preview without downloading" — "Open images and PDFs right inside the CRM record."
  4. search icon — "Search from CRM" — "Find any file or folder without switching to WorkDrive."
  5. settings icon — "Workflow actions" — "Create, rename or delete folders automatically with your workflow rules."
  6. layers icon — "Folder templates" — "Apply the same folder structure across every record and team."
MOBILE: 6 items stacked, icon on the left of the text, 32px apart.
RULES: no cards, no shadows, no buttons, exactly 6 items. Icons 32px and H2 40px desktop / 28px mobile (2 lines allowed on mobile) — do not enlarge. Keep the icons' thin line weight as attached. Titles Poppins 600, not extra-bold.
```

### 6 — Pricing
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Coral #F15A5A, Amber #FDBD5C, Off-white #FAFAFA, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no shadow. Button 8px radius, coral, white UPPERCASE Poppins 500. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and simple. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Pricing. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px): "Simple pricing".
- Centred sub-line (grey, 18px): "Every feature on both plans. Start with a free 10-day trial."
- 48px space, then 2 white cards side by side, centred, each 360px wide, 24px gap, padding 32px:
  • Card 1: label "MONTHLY" (grey, 13px, uppercase, letter-spaced); price "$10" (ink, Poppins 700, 40px) + "/month" (grey, 16px); small grey line "Billed monthly · cancel anytime".
  • Card 2: label "YEARLY" (grey, 13px, uppercase) with a small light-indigo pill "Save 16%" (indigo text, #EEEEF7 fill) on the right; price "$100" (ink, Poppins 700, 40px) + "/year" (grey, 16px); small grey line "Two months free compared with monthly". This card has a 2px indigo border instead of the light border.
  • In BOTH cards, under a thin light line: 4 rows, each the attached check icon (indigo, 18px) + text (ink, 15px): "All standard and custom modules" · "Automatic folders and attachment sync" · "Workflow actions" · "Email support from the developers".
- 40px space, then ONE centred coral button "START FREE 10-DAY TRIAL", and under it a small grey line (14px): "No credit card required · Prices in" + amber tag [[currency — confirm]].
MOBILE: the 2 cards stack (Yearly first), full width, then the button full width and the small line.
RULES: only ONE coral button (none inside the cards), no third plan, no discount image, no crossed-out prices. H2 40px desktop / 28px mobile, prices 40px — do not enlarge.
```

### 7 — Reviews
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Reviews. White background.
- Centred H2 (ink, Poppins 700, 40px): "What users say".
- Centred line (grey, 16px): "5.0" (ink, Poppins 600) + the attached star icon (amber) + "average on Zoho Marketplace".
- 48px space, then 3 equal cards in a row (24px gap, padding 28px). Each card: 5 small FILLED amber stars in a row (the attached filled star icon, 16px), 16px space, the amber tag [[review text]] (stands in for a 2–3 line quote), 20px space, reviewer name (ink, Poppins 600, 15px) and below it a small grey line (14px):
  1. "Mark Leeder" — "Zoho Marketplace review · Jan 2026"
  2. "Brian Dilks" — "Zoho Marketplace review · Jan 2026"
  3. "Joe Hargrave" — "Zoho Marketplace review · Aug 2025"
- 40px space, then a centred indigo text link (15px): "Read all reviews on Zoho Marketplace →".
MOBILE: the 3 cards stack, full width, 16px apart, then the link.
RULES: no photos, no avatars, no logos, no invented quotes — only the [[review text]] tags. No buttons. Stars 16px and H2 40px desktop / 28px mobile — do not enlarge.
```

### 8 — FAQ
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Off-white #FAFAFA. Content width 880px (narrow, centred). Padding 112px desktop / 72px mobile.
STYLE: calm, minimal, no boxes.

SECTION: FAQ accordion. Background #FAFAFA.
- Centred H2 (ink, Poppins 700, 40px desktop, 28px mobile on one line): "WorkDrive for Zoho CRM questions".
- 48px space, then 5 rows separated by thin light-grey lines (#E5E5EA), no cards. Each row: question (ink, Poppins 600, 18px) on the left, an indigo "+" on the right. Only the FIRST row is open: it shows "−" instead of "+" and an answer below (grey, 16px, max 2 lines).
  1. (open) "Does it work with custom modules?" — answer: "Yes. It supports Leads, Contacts, Accounts, Deals and Campaigns, plus any custom module you add."
  2. "Which Zoho CRM editions are supported?"
  3. "Where are my files stored, and who can see them?"
  4. "What happens when the free trial ends?"
  5. "Can I cancel or switch plans anytime?"
MOBILE: same, full width, questions wrap to 2 lines if needed.
RULES: no cards, no buttons, no icons except + and −, only the first answer shown. H2 40px desktop / 28px mobile — do not enlarge. Questions Poppins 600, not extra-bold.
```

### 9 — Custom work + related extensions
```
Create a website section mock PNG: DESKTOP (1280px frame) left, MOBILE (390px phone frame) right, light-grey canvas, full resolution. Plain white frames with soft rounded corners — no browser bar, no phone body.

BRAND (mandatory): Poppins only. Indigo #383B98, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Cards 16px radius with a 1px light border (#ECECF2), no shadow. Content width 1120px. Padding 112px desktop / 72px mobile.
STYLE: calm and minimal. Use attached icons exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SECTION: Custom work offer + related extensions. White background.
- PART 1 — custom-work banner: a full-width panel (1120px, 16px radius, very light indigo #EEEEF7 fill, no border, padding 40px 48px). Left: title (ink, Poppins 600, 24px) "Want it tailored to your workflow?" and under it one line (grey, 16px) "We built it, so we can extend it — custom folder rules, extra modules or a different storage setup." Right, vertically centred: an indigo text link (16px, Poppins 600) "Talk to the developers →".
- 80px space.
- PART 2 — left-aligned H3 (ink, Poppins 700, 28px): "Related extensions".
- 32px space, then 3 equal cards in a row (24px gap, padding 24px). Each card: icon (48px), 16px space, name (ink, Poppins 600, 17px), one line (grey, 15px, max 2 lines), then a bottom row: price (ink, 14px) left, the attached filled star (amber, 14px) + rating (ink, 14px) right, then an indigo text link (14px) "View details →":
  1. attached OneDrive icon — "OneDrive for Zoho CRM" — "Keep CRM files in sync with Microsoft OneDrive." — [[$X]] — [[rating]]
  2. initials tile "SP" (48px rounded square, 12px radius, very light indigo #EEEEF7, indigo initials Poppins 600) — "SharePoint for Zoho CRM" — "Store and sync CRM files in Microsoft SharePoint." — [[$X]] — [[rating]]
  3. attached Dropbox icon (blue outline box, exactly as provided) — "Dropbox for Zoho CRM" — "Keep CRM files in sync with Dropbox." — [[$X]] — [[rating]]
MOBILE: the banner stacks (title, line, then the link); the 3 cards stack full width, 16px apart, icon on the left of the name.
RULES: no coral buttons, no shadows, no invented prices, ratings or logos. Do not use the Dropbox diamond logo. Icons 48px, banner title 24px and H3 28px — do not enlarge.
```

### 10 — Closing CTA & footer
Taken from **01 Homepage → section 9 (Closing CTA & footer)**. No prompt needed: use `10 — Closing CTA & footer.png` (already in this folder).

---

## Merge into one page
When sections 2–9 are approved, attach all 10 PNGs in order 1 → 10 (sections 1 and 10 are already in this folder).

Run the prompt **twice**: once as written (DESKTOP), then once for MOBILE with these changes:
- `ONLY the DESKTOP version` → `ONLY the MOBILE version`
- `each section's DESKTOP version` → `each section's MOBILE version`
- `Page width: 1280px` → `Page width: 390px`
- `exactly 1280px wide` → `390px page width rendered at 2x (780px wide image)`

```
Merge the 10 attached website section mocks into ONE full-length extension detail page mock.

INPUT: 10 PNGs, attached in page order (1 → 10). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the DESKTOP version of every section, stacked top to bottom in the attached order:
1 Navigation · 2 Hero · 3 Problems & fixes · 4 See it in action · 5 Key features · 6 Pricing · 7 Reviews · 8 FAQ · 9 Custom work + related · 10 Closing CTA & footer

HOW TO MERGE:
- Take each section's DESKTOP version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: 1280px. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as listed: Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Problems & fixes white → See it in action #FAFAFA → Key features white → Pricing #FAFAFA → Reviews white → FAQ #FAFAFA → Custom work + related white → Closing CTA navy gradient flowing straight into the dark navy footer.
- IMPORTANT: every #FAFAFA section must have a visible off-white background, full width, even if its source mock looks white.
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges, extension icons, initials tiles or feature icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ("installs", "screenshot…", "2-min demo video", "currency — confirm", "review text", "$X", "rating", "phone number") as they are.
- Do not add or remove any section, card, button, link or decoration.

Full resolution, sharp text.
OUTPUT SIZE (mandatory): exactly 1280px wide, full height. Do not shrink or downscale the page.
NO MARGINS: every section stays full width, edge to edge; no white borders on the left or right.
SPACING: every section keeps its full top and bottom padding; the Closing CTA must have the same padding above its heading as the other sections. Do not compress sections vertically to fit.
```

Save the results as `Extension detail — desktop.png` and `Extension detail — mobile.png`.

**Before you share them:** check that the logos, extension icons, feature icons and the triangle mark weren't redrawn, that every off-white section is really off-white, and that small text is sharp at full size. If the generator stops part-way, run it again.

---

## Notes for the build
- **Template:** build `workdrive-for-zoho-crm` first, then reuse the template for every live extension. Copy and screenshots change per extension; the section order stays the same.
- **Install links:** "START FREE 10-DAY TRIAL" links to the Marketplace listing (`marketplace.zoho.com/app/crm/workdrive-for-zoho-crm`) and opens in a new tab. "Documentation →" and "Read the setup guide →" link to the Zoho Learn manual linked from the live page.
- **Install count:** [[installs]] stays a placeholder until IWW confirms one number. The live page says "1.4k+ teams" for WorkDrive; the homepage and hub say "500+ active installs" across all extensions. Don't show both.
- **Prices:** confirm $10/month and $100/year, and the currency, before launch. "Save 16%" is ($120 − $100) ÷ $120, rounded down. Recalculate it if the prices change.
- **Reviews:** copy 3 real review quotes word for word from the Marketplace listing, with permission where needed, and link to the full listing. Show star counts only if the Marketplace shows them.
- **Setup steps:** steps 2 and 3 are inferred from the live FAQ ("After installation and authentication"). Check them against the real setup flow.
- **FAQ answers:**
  - Q1 reuses the live page.
  - Q2 lists the editions from the live page: Standard, Professional, Enterprise, CRM Plus, Zoho One and Ultimate.
  - Q3 to Q5 need real copy from IWW: security and where files are stored, what happens after the trial, and cancellation.
  - The live "Can I get support?" filler is dropped, as the brief asks.
  - Mark up the FAQ with `FAQPage` schema.
- **Schema:** add `SoftwareApplication` with `offers` (both plans) and `aggregateRating` (5.0, review count) once the values are confirmed.
- **Video:** use the real demo video when it exists (lazy-loaded, with captions). Until then, show 2–3 real screenshots. Never ship an empty "See it in action" section.
- **Custom-work link:** "Talk to the developers →" goes to Contact with "What do you need?" preset to "Extension support".
- **Related extensions:** show 3 extensions from the same group. For WorkDrive, that's the other storage extensions.
- **Small fixes carried over:** use the filled star (`icon-star-filled.svg`, added for section 7) everywhere a rating is shown, not the outline `icon-star.png`. Stack the mobile proof row one item per line, with no dangling dots.
