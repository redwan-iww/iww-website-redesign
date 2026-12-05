# Merge Prompt — Section PNGs → Full Page

Use this after every section of a page is approved. It stacks the section mocks into one full-length page.

**How to run it**
- Run it **twice per page**: once with `DESKTOP`, once with `MOBILE`. A full page is about 1280×6000–7000px, which gets very cramped if both versions share one image.
- Attach the final approved section PNGs **in section order** (pages that reuse the homepage nav and footer attach `01-homepage/1 — Navigation.png` first and `01-homepage/9 — Closing CTA & footer.png` last).
- Fill in the `[brackets]` from the table under "Values per page".
- Save the results in the page's folder as `<Page> — desktop.png` and `<Page> — mobile.png`.

**Before you share the result**
- Image generators re-render everything they're given. With many inputs at once they can blur small text and quietly redraw logos. Check the logo, the IWW triangle mark and the icons in the merged result.
- Open the result at full size and check that the small text (menu, card text, footer links) is sharp.
- If the generator stops part-way (leaves the bottom blank or drops sections), run it again. The homepage needed 2 tries.

---

## Prompt
```
Merge the [N] attached website section mocks into ONE full-length [PAGE NAME] mock.

INPUT: [N] PNGs, attached in page order (1 → [N]). Each PNG shows the same section twice: a DESKTOP version on the left and a MOBILE version on the right.

OUTPUT: one tall PNG showing ONLY the [DESKTOP / MOBILE] version of every section, stacked top to bottom in the attached order:
[SECTION LIST]

HOW TO MERGE:
- Take each section's [DESKTOP / MOBILE] version only. Remove everything around it: the light-grey canvas, frame borders, rounded frame corners, labels like "DESKTOP (1280px)", phone bezels and drop shadows.
- Stack the sections edge to edge with NO gaps, lines, borders or shadows between them, as one continuous web page.
- Page width: [1280px for DESKTOP / 390px for MOBILE]. All sections the same width, left edges aligned.
- Backgrounds run full width and alternate exactly as in the mocks: [BACKGROUND ORDER].
- Trim empty space where frames left extra padding, so every section has even top/bottom spacing (about 112px desktop / 72px mobile[SPACING NOTE]).

DO NOT CHANGE ANYTHING ELSE:
- Copy every section exactly as provided: same text (word for word), same layout, colours, sizes, icons, logos and screenshots.
- Never redraw or rearrange logos, the IWW triangle mark, badges or icons. Use them exactly as they appear in the attached images.
- Keep the small amber placeholder tags ([PLACEHOLDER TAGS]) as they are.
- Do not add or remove any section, button, link or decoration.

Full resolution, sharp text.
```

---

## Values per page

### 01 — Homepage
| Placeholder | Value |
|---|---|
| `[N]` | 9 |
| `[PAGE NAME]` | homepage |
| `[SECTION LIST]` | 1 Navigation · 2 Hero · 3 Proof & clients · 4 What we do · 5 Extensions · 6 Featured case study · 7 Why IWW · 8 Testimonial · 9 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Proof white → What we do off-white #FAFAFA → Extensions white → Case study #FAFAFA → Why IWW white → Testimonial #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | ; the Proof strip is shorter |
| `[PLACEHOLDER TAGS]` | "approved photo", "placeholder", "phone number" |

### 02 — Services hub
| Placeholder | Value |
|---|---|
| `[N]` | 7 |
| `[PAGE NAME]` | Services page |
| `[SECTION LIST]` | 1 Navigation · 2 Hero · 3 Service areas · 4 Why us & proof · 5 Pricing · 6 FAQ · 7 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Service areas white → Why us #FAFAFA → Pricing white → FAQ #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | *(leave empty)* |
| `[PLACEHOLDER TAGS]` | "placeholder", "From $X", "From $X/month", "$X/hour", "$X", "phone number" |

### 03 — Service pillar
| Placeholder | Value |
|---|---|
| `[N]` | 8 |
| `[PAGE NAME]` | service page |
| `[SECTION LIST]` | 1 Navigation · 2 Hero · 3 Who it's for · 4 What's included · 5 Proof · 6 Process & pricing · 7 FAQ · 8 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Who it's for white → What's included #FAFAFA → Proof white → Process & pricing #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | *(leave empty)* |
| `[PLACEHOLDER TAGS]` | "placeholder", "approved photo", "within 48 hours", "typically 2–8 weeks", "$X", "phone number" |

*Add a block here for each new page when its sections are written.*

### 04 — Extensions hub
| Placeholder | Value |
|---|---|
| `[N]` | 5 |
| `[PAGE NAME]` | extensions page |
| `[SECTION LIST]` | 1 Navigation · 2 Hero · 3 All extensions · 4 Help me choose · 5 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → All extensions white → Help me choose #FAFAFA → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | *(leave empty)* |
| `[PLACEHOLDER TAGS]` | "$X", "rating", "one-line benefit", "phone number" (plus the grey "Coming soon" tag) |

### 09 — Free Health Check
| Placeholder | Value |
|---|---|
| `[N]` | 8 |
| `[PAGE NAME]` | landing page |
| `[SECTION LIST]` | 1 Minimal header · 2 Hero · 3 What you get · 4 Who it's for · 5 What happens next · 6 Testimonial · 7 FAQ · 8 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Header white → Hero navy gradient (its curved bottom edge flows into the white section below) → What you get white → Who it's for #FAFAFA → What happens next white → Testimonial #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | *(leave empty)* |
| `[PLACEHOLDER TAGS]` | "phone number", "within 2 business days", "approved photo", "consultant name" |

### 11 — Contact
| Placeholder | Value |
|---|---|
| `[N]` | 6 |
| `[PAGE NAME]` | contact page |
| `[SECTION LIST]` | 1 Navigation · 2 Hero · 3 Other ways to reach us · 4 What happens next · 5 FAQ · 6 Closing CTA & footer |
| `[BACKGROUND ORDER]` | Nav white → Hero navy gradient (its curved bottom edge flows into the white section below) → Other ways to reach us white → What happens next #FAFAFA → FAQ white → Closing CTA navy gradient flowing straight into the dark navy footer |
| `[SPACING NOTE]` | *(leave empty)* |
| `[PLACEHOLDER TAGS]` | "1 business day", "phone number", "Mon–Fri, 9 am–5 pm AEST", "map", "vendors@…", "within 1 business day", "within 48 hours", "approved photo", "consultant name" |
