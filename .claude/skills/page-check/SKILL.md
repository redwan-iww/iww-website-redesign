---
name: page-check
description: Compare a finished page's rendered HTML with its approved mock PNGs (desktop + mobile), plus overflow, H1, alt-text and link checks at all check widths. Use after every page is completed and before asking the user to approve it (mandatory, see CLAUDE.md), or whenever the user asks whether a page matches its mock.
---

# Page check

Run this after a page is complete and **before** showing it to the user for approval.
A page is not finished until this check passes or every difference is explained.

## 1. Run the script

The dev server must be running (`npm run dev`, http://localhost:3000). From the project root:

```
node .claude/skills/page-check/scripts/page-check.mjs \
  --url http://localhost:3000/<route>/ \
  --desktop "docs/v2/pages/<NN-page>/<Page> — desktop.png" \
  --mobile  "docs/v2/pages/<NN-page>/<Page> — mobile.png" \
  --out .page-check/<NN-page>
```

To check unpublished Sanity drafts, add `--preview "<draft-mode enable URL>"` (a `/api/draft-mode/enable/?sanity-preview-secret=…` link); the script opens it first and sends the draft cookie with the link checks.

For template pages (pillar, extension, case study) check the page the mock shows
(e.g. `/services/customise-develop/`, `/extensions/workdrive/`), then run the width/link
part on the other instances too.

It prints a summary and writes to `--out`:
- `desktop-N.png`, `mobile-N.png`: **MOCK on the left | RENDER on the right**, top to bottom in chunks
- `render-1280.png`, `render-390.png`: full-page screenshots
- `report.json`: per width (360, 390, 767, 768, 1024, 1280, 1440): page width, H1 count, images without alt, overflowing elements; every link's status

## 2. Automatic checks (must all pass)

- No sideways scrolling at any width (`scrollWidth` = width). Elements inside a horizontal scroller (e.g. the client-logo row) are allowed.
- Exactly one H1; 0 images without `alt`.
- No broken internal links or missing `#anchors`. Links to pages not built yet are fine only if they return 200 (placeholder); known gaps go in `backlog.md`.

## 3. Visual comparison (read every chunk image)

Open **every** `desktop-N.png` and `mobile-N.png` with the Read tool. Do not claim a match without reading them all.
These chunks are half-size on desktop, so small differences (an edge, a border, alignment across columns, a few px of type) are easy to miss. **Also compare each section at full size:** crop the same section from the mock and from `render-1280.png` and stack them (mock above, render below), then read each one.
Go section by section, top to bottom, and check:

1. **Order and presence:** same sections in the same order; nothing missing, nothing extra.
2. **Layout:** columns, alignment (left/centred), what sits beside what; on mobile, the mobile mock's arrangement (not a squashed desktop).
3. **Sizes:** headings, text, icons, logos, buttons, spacing roughly the same (the mocks are AI-rendered, so ±10% is normal).
4. **Alignment across columns:** titles, lines and links in a row of cards/columns start at the same height when the mock shows that.
5. **Edges and details:** borders, rounded corners, badge and logo edges, image backgrounds (no stray white or tinted boxes), and anything in the mock that is missing in the render (e.g. an image on the right).
6. **Colours and backgrounds:** section backgrounds (white / #FAFAFA / navy), text colours, coral buttons, amber accents.
7. **Content:** same wording (except agreed changes), same links and labels.

Also check 768px (smallest desktop) for cramped columns or wrapping; use `--widths 768` with a quick screenshot if needed.

## 4. Expected differences (not failures, but list them)

- Unconfirmed facts hidden: `[[placeholder]]` tags in the mock are empty in the build (decision 4.4).
- Agreed wording changes (e.g. "Book a Free Health Check" instead of "Book a free consultation").
- Small width differences: content is 1200px wide (measured from the full-page mocks); individual mock sections sometimes start a little further in or out.
- Text size: one type scale site-wide (plan §4, decided 2026-12-05). Some page PNGs draw text 15–35% larger than the homepage; don't enlarge type to match them. Do match layout, order, spacing, alignment and details.
- Button colour `#C93B37` and 16px button text (design rules).

## 5. Fix, re-run, report

Fix real differences, then run the script again until clean. In the reply to the user, before asking for approval:
- **Page check: passed** (or what is still open), with the widths checked and links checked
- A short list of differences found and fixed
- A short list of expected differences (from section 4) and anything that needs the user's decision
