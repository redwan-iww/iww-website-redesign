# IWW Dialog D1 — Form step 2 — Brief & Prompt

**Goal:** collect the qualifying details after step 1, without scaring the lead off.
**What it is:** not a pop-up. After CONTINUE, the hero form card swaps its contents in place to step 2. The rest of the hero stays the same.
**Source:** `docs/08-mock-site-build-instructions.md` §6 (2-step form) and `docs/07-lead-generation-conversion.md` §3.
**Context in the mock:** the approved homepage hero (copied to `section-assets/01-form-step-2/homepage-hero.png`). The same card is reused in the Contact, Health Check and pillar pages, so one mock covers all of them.
**Style:** same calm system as the homepage. One coral button, light borders, no shadow clutter.

## Step 2 fields (from the brief)
| Field | Type | Required |
|---|---|---|
| Company | Text input | Yes |
| Do you use Zoho CRM? | 3 options: Yes · No · Evaluating | Yes |
| Team size | Dropdown | Yes |
| Timeline | Dropdown | Yes |
| Budget range | Dropdown | Optional |
| Message | Text area | Optional |
| Button | "BOOK MY FREE HEALTH CHECK" | — |

The brief also asks for progress ("Step 2 of 2") and a privacy note under the button.

## Images to attach
The file is in `section-assets` next to this file.

| Folder | Attach | Why |
|---|---|---|
| `01-form-step-2` | `homepage-hero.png` | Copy of the approved homepage hero (`01-homepage/2 — Hero.png`). Only the form card changes |

Everything else (pills, dropdown chevrons, back arrow) is drawn by the mock tool.

---

## Prompt
```
Edit the attached website hero mock (DESKTOP on the left, MOBILE on the right). Keep everything EXACTLY as it is — background, curve, triangle mark, headline, sub-line, link, reassurance line, frames and canvas. Change ONLY the contents of the white form card, on both desktop and mobile. The card may grow taller; extend the navy hero to fit it and keep the curved bottom edge.

BRAND (mandatory): Poppins only. Indigo #383B98, Coral #F15A5A, Ink #060611, Grey #656565, White #FFFFFF. Inputs 8px radius with a 1px light border (#E5E5EA). Button 8px radius, coral, white UPPERCASE Poppins 500. Card 16px radius, no heavy shadow.
STYLE: calm, airy, same as the current card. Do not enlarge anything.

NEW FORM CARD CONTENTS (step 2 of the form), top to bottom:
- Top row: small grey text link "← Back" on the left, small grey "Step 2 of 2" on the right (both 13px).
- Title (ink, Poppins 600, 20px): "Almost done — tell us a bit more".
- Input "Company".
- Label (ink, 14px) "Do you use Zoho CRM?", then 3 equal pill options in one row: "Yes" · "No" · "Evaluating". "Yes" is selected (indigo border, very light indigo fill, indigo text); the others have a light grey border.
- Two dropdowns side by side: "Team size" and "Timeline".
- Dropdown "Budget range (optional)".
- Text area, 3 lines tall: "Message (optional)".
- Full-width coral button "BOOK MY FREE HEALTH CHECK".
- Under it, small grey line (13px, centred): "We only use your details to arrange your Health Check."
Field text is grey placeholder text, 15px, same size as the current inputs.

MOBILE: same card contents, full width; the two dropdowns stack. Keep the mobile headline, sub-line, reassurance line and link exactly as they are.
RULES: only ONE coral button, no CAPTCHA, no checkboxes, no icons except the dropdown chevrons and the back arrow. Do not change anything outside the card.
```

---

## Notes for the build
- Step 1 should also show "Step 1 of 2" in the same top-right spot. The approved homepage card doesn't show it, so add it in the build rather than regenerating the hero.
- Dropdown values: Team size (1–5 · 6–20 · 21–50 · 51–200 · 200+), Timeline (ASAP · 1–3 months · 3–6 months · Just exploring), Budget range ([[placeholder ranges]] until IWW confirms).
- "← Back" returns to step 1 with the entered values kept.
- Hidden fields (`page_url`, `referrer`, `utm_source`, `utm_medium`, `utm_campaign`, `form_name`) and an invisible honeypot. No CAPTCHA.
- In the mock build, submit switches to D2 (success + booking calendar) with JS only. The real build posts to Zoho Forms/CRM.
