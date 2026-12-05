# IWW Dialog D3 — Mobile menu open — Brief & Prompt

**Goal:** let a phone visitor reach any main page, or book, in one tap.
**What it is:** the full-screen menu that opens from the hamburger icon in the mobile header (`01-homepage/1 — Navigation.png`). It's mobile only, so the mock shows one phone frame.
**Source:** `docs/08-mock-site-build-instructions.md` §3 (sticky header: "logo + hamburger + a small Book button") and §4 (main menu), plus the simplified nav on the approved homepage.
**Style:** same calm system as the homepage. White screen, big tap targets, one coral button.

## Menu contents
| Part | Content |
|---|---|
| Top bar | Logo left, close "✕" right (same height as the normal mobile header) |
| Links | Services · Extensions · Case Studies · About · Contact |
| Ask | Full-width coral "BOOK A FREE HEALTH CHECK" |
| Proof | "5.0 ★ on Zoho Marketplace" |
| Contact | Email + [[phone number]] |

Contact is added to the 4 nav items because there's room on mobile and it's the page people look for in a menu.

## Images to attach
All files are in `section-assets/01-mobile-menu`.

| Attach | Why |
|---|---|
| `iww-logo.png` | Logo in the top bar |
| `icon-star.png` | Amber star in the rating line |

---

## Prompt
```
Create a website mock PNG: ONE MOBILE screen (390px phone frame, plain white frame with soft rounded corners — no phone body, no notch) centred on a light-grey canvas, full resolution.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, Grey #656565, Amber #FDBD5C, White #FFFFFF. Button 8px radius, coral, white UPPERCASE Poppins 500.
STYLE: calm, airy, lots of white space, no shadows. Use attached images exactly as provided; never redraw them. Text in [[double brackets]] must appear exactly as written in a small amber (#FDE68A) tag.

SCREEN: Mobile menu OPEN, covering the whole screen. White background.
- Top bar (64px tall): the attached Insta Web Works logo (40px tall) on the left; a thin ink "✕" close icon (24px) on the right. A 1px very light line (#ECECF2) under the bar.
- 32px space, then 5 menu links, left-aligned, 24px side padding, each row 56px tall with a thin light-grey line (#ECECF2) between rows: "Services", "Extensions", "Case Studies", "About", "Contact" (ink, Poppins 600, 20px). A small grey "›" at the right end of each row.
- 40px space, then a full-width coral button "BOOK A FREE HEALTH CHECK" (52px tall).
- 16px space, then one centred line (grey, 14px): "5.0" + the attached star icon (amber) + "on Zoho Marketplace".
- Bottom of the screen, centred, grey 14px, two lines: "admin@instawebworks.com.au" and the amber tag [[phone number]].
RULES: only ONE coral button, no dropdowns open, no sub-menus, no icons except the close icon, the "›" arrows and the star. No page content visible behind the menu.
```

---

## Notes for the build
- The hamburger toggles the menu; "✕" and the Esc key close it. Lock page scroll while it's open and move focus into the menu (first link) for keyboard and screen-reader users.
- Mark the current page's link in indigo with a thin amber underline, the same as the desktop nav's active state.
- The "BOOK" button in the normal mobile header stays visible when the menu is closed. SalesIQ's chat bubble must not cover it (`docs/08-mock-site-build-instructions.md` §6, Chat).
- [[phone number]] becomes a tap-to-call link once IWW confirms the number.
- Use a filled amber star in the rating line. The mock uses the outline star from the attached icon, and next to "5.0" an outline star reads as an empty rating.
- Make the button the same width as the link rows (24px side padding). In the mock it runs slightly wider than the dividers.
