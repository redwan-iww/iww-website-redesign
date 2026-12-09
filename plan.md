# IWW Website — Build Plan

How the approved mocks become the live site. The tasks to tick off live in `steps.md`; settled choices live in `decisions.md`.

## 1. Goal & scope
- Rebuild the IWW site so every page steers visitors to the **Free Health Check**.
- **Launch scope:** must-have pages 01–12 and dialogs D1–D3 (`docs/v2/pages-tracker.md`). Nice-to-haves 13–18 and D4–D6 come after launch.
- **Where sources disagree:** `decisions.md` wins, then the approved mocks, then `docs/08-mock-site-build-instructions.md`.
  Example: 08 lists Industries and Resources in the menu and a "Book a Free Consultation" button; decisions.md keeps 4 nav items and "Free Health Check".
- **Mock first (approved 2026-12-04):** build a running front-end version of all v2 pages first, run locally with `npm run dev`. Page text lives in local content files in `content/`, typed like the future Sanity documents, so components never hard-code text. The form shows all its states but sends nothing. Git, Sanity, Vercel and Zoho are connected afterwards (§12 step 7) by swapping the content files for Sanity queries; components stay the same.

## 2. Stack
| Part | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styles | Plain CSS with variables (`tokens.css`) + CSS Modules per component |
| CMS | Sanity, Studio embedded at `/studio` (until then: local content files in `content/`) |
| Hosting | Vercel (preview deploy per branch, production on the current domain) |
| Fonts | Poppins 400/500/600/700, self-hosted via `next/font/local` |
| Images | `next/image`; files in `public/` for the mock, Sanity image CDN later |
| Forms | Next.js route handler → Zoho CRM web-to-lead |
| Booking / chat | Zoho Bookings embed · Zoho SalesIQ script |

## 3. Project structure
```
app/
  (site)/              public pages (layout = header + footer + SalesIQ)
    page.tsx           01 Homepage
    services/          02 hub + [slug] pillar template
    extensions/        04 hub + [slug] detail template
    case-studies/      06 hub + [slug] detail template
    partners/ about/ contact/
  (landing)/           landing pages (layout = minimal header + footer)
    health-check/      09 Health Check
  not-found.tsx        12 404 (at the app root: only the root one catches unknown URLs)
  studio/[[...tool]]/  Sanity Studio            (phase 7)
  api/lead/            form submit → Zoho       (phase 7)
  api/revalidate/      Sanity webhook → refresh pages (phase 7)
  sitemap.ts robots.ts llms.txt/                (phase 8)
components/            shared UI (one folder per component)
sections/              page sections built from components
content/               mock phase: page content + types shaped like the Sanity documents
sanity/                                         (phase 7)
  schemas/             content types
  lib/                 client, queries, image helper
styles/
  tokens.css           all colours, fonts, spacing, radii, shadows
  globals.css
public/                logos, icons, static files (mock images in public/images/)
```

## 4. Design system
- All values from `docs/08` §3 go into `styles/tokens.css` as CSS variables. Components use tokens only; no hard-coded colours or sizes.
- **Colours:** indigo `#383B98`, coral `#F15A5A` (coral-600 `#C93B37` for small white text; **all primary buttons use `#C93B37`**, approved 2026-12-04), amber `#FDBD5C`, navy gradient `#2C3197 → #060611`, ink `#060611`, blue `#1C74D4`, grey `#656565`, surfaces `#FFFFFF` / `#FAFAFA`.
- **Type:** Poppins only. Buttons 16px, 500, uppercase. **One type scale site-wide** (decided 2026-12-05): the sizes measured from the approved homepage mock (section H2 42px, H1 48px, card/body text 16–20px) are used on every page, even where another page's PNG draws text larger. Each page still matches its PNG in layout, order, spacing and details.
- **Shape:** cards 16px radius, buttons/inputs 8px, tags 5px, soft shadows.
- **Layout:** content width 1200px (narrow sections 880px), 12-column grid, 16px mobile gutter. Section padding 112px desktop / 72px mobile; hero 128 / 80; footer 64 / 48. Width measured from the full-page mocks (2026-12-05; the section prompts said 1120px); padding from the prompts, which override `docs/08` (96 / 64).
- **One breakpoint, two layouts:** 768px and wider = desktop layout (mock: 1280px wide); below 768px = mobile layout (mock: 390px wide). Changed from 1024px on 2026-12-04 (Tailwind `md` width; plain CSS stays). Between 768 and ~1024px, tight desktop parts shrink with fluid `clamp()` tokens (header, footer, client logos) instead of a second breakpoint.
- **Check at:** 360 and 390 (phones), 767 (widest mobile), 768 (smallest desktop), 1024, 1280 (desktop mock) and 1440px.

## 4b. Mobile layout
- **Every page has its own mobile mock**, and it is the source for the mobile layout. Don't just squash the desktop layout: where the mobile mock rearranges, hides or reorders content, follow it.
- **Mobile mock files** (in each `docs/v2/pages/NN-*/` folder):
  - `<Page> — mobile.png` for pages 01–12 (390px wide; some files are saved at 2× = 780px)
  - Extra section mocks in `02-services-hub`: `3 — Service areas (mobile).png`, `4 — Why us & proof (mobile).png`
  - `D3-mobile-menu/D3 — Mobile menu open.png`
- **Mobile header:** logo + hamburger + small "Book" button; the hamburger opens the D3 menu.
- **Type on mobile:** measure sizes from the mobile mocks and add them to `tokens.css` (expected around 32–36px hero, 24–28px section headings); body stays 16px.
- **Spacing:** 16px side gutter, 64px between sections.
- **Build order per section:** build the mobile layout first, then add the desktop layout at 768px (mobile-first CSS).
- **Check both:** a section is done only when it matches both its desktop and mobile mock.

## 5. Shared components (build once, reuse)
| Component | Used on |
|---|---|
| Header (sticky, logo · 4 nav items · Free Health Check button) | All pages except Health Check |
| Minimal header | Health Check landing |
| Mobile menu (D3) | All pages |
| Footer (4 columns + bottom bar) | All pages |
| Closing CTA band | All pages |
| Buttons (primary / secondary, dark and light) | Everywhere |
| 2-step lead form + step 2 (D1) + success with booking (D2) | Homepage, Contact, Health Check, pillar pages |
| Proof bar | Homepage, Case studies hub, About |
| Client logo strip | Homepage, Case studies hub |
| Service pillar card | Homepage, Services hub |
| Extension card | Homepage, Extensions hub, extension detail (related) |
| Case study card | Homepage, Case studies hub |
| Testimonial card | Homepage, Health Check, case study detail, extension reviews |
| FAQ accordion (+ FAQ schema) | Services hub, pillar, extension detail, Health Check, Contact |
| Pricing block | Services hub, pillar, extension detail |
| Process / "what happens next" steps | Pillar, Partners, Health Check, Contact |
| Breadcrumbs | Every page except the homepage |
| SalesIQ chat bubble | All pages (must not cover the mobile Book button) |

Section layout and copy for each page come from its mocks in `docs/v2/pages/NN-*/`: `<Page> — desktop.png` for 768px and wider, `<Page> — mobile.png` below 768px.

## 6. Pages, routes & content
| # | Page | Route | Mock folder | Content in Sanity |
|---|---|---|---|---|
| 01 | Homepage | `/` | `01-homepage` | `homePage` (singleton) |
| 02 | Services hub | `/services/` | `02-services-hub` | `servicesPage` (singleton) |
| 03 | Service pillar ×4 | `/services/<slug>/` | `03-service-pillar` | `servicePillar` (4 documents) |
| 04 | Extensions hub | `/extensions/` | `04-extensions-hub` | `extensionsPage` (singleton) |
| 05 | Extension detail ×10 | `/extensions/<slug>/` | `05-extension-detail` | `extension` (10 documents) |
| 06 | Case studies hub | `/case-studies/` | `06-case-studies-hub` | `caseStudiesPage` (singleton) |
| 07 | Case study detail | `/case-studies/<slug>/` | `07-case-study-detail` | `caseStudy` |
| 08 | For Zoho Partners | `/partners/` | `08-partners` | `partnersPage` (singleton) |
| 09 | Health Check | `/health-check/` | `09-health-check` | `healthCheckPage` (singleton) |
| 10 | About | `/about/` | `10-about` | `aboutPage` (singleton) + `teamMember` |
| 11 | Contact | `/contact/` | `11-contact` | `contactPage` (singleton) |
| 12 | 404 | any unknown URL | `12-404` | Fixed in code |

Pillar slugs: `implement-migrate`, `customize-develop` (was `customise-develop`; US spelling 2026-12-09), `integrate-automate`, `support-training`. URLs are lowercase, hyphenated, with a trailing slash.

## 7. Sanity content model
- **Site settings (singleton):** nav labels, footer columns, office addresses, phone, email, social links, default SEO.
- **Facts (singleton):** installs, rating, extension count, clients served, years, response time and other numbers. An empty field hides that item on the site (decision 4.4). Never fill in a guess.
- **Repeatable types:** `servicePillar`, `extension`, `caseStudy`, `testimonial`, `faq`, `teamMember`, `clientLogo`.
- **Page singletons:** one per page in §6, holding that page's section text and picking which testimonials, FAQs and case studies appear.
- **Shell text is not in Sanity:** fixed labels repeated by a component or page template (card/link labels, pillar/extension/case-study template labels, proof-strip and comparison-table labels) live in `lib/shell.ts` (decided 2026-12-07).
- **SEO fields on every page and document:** title, meta description, social image.
- **Rules in the schema:** required fields, title ≤ 60 chars, description ≤ 155 chars, alt text required on every image.
- **Roles:** staff = Editor, developers = Administrator.

## 8. Forms & integrations
- **2-step form:** step 1 and step 2 fields as in `docs/08` §6. Both steps stay in the browser; one submit at the end goes to `/api/lead`.
- **`/api/lead`:** checks the honeypot, validates fields, adds hidden fields (`page_url`, `referrer`, `utm_*`, `form_name`) and posts to Zoho CRM web-to-lead. Returns success, and the form swaps to D2.
- **D2 success:** Zoho Bookings embedded ("Pick a time that suits you").
- **SalesIQ:** loaded after the page is interactive so it doesn't slow the first paint. No WhatsApp bubble.
- **Secrets:** Zoho form keys, Sanity tokens and the webhook secret live in Vercel environment variables, never in code.

## 9. Publishing flow
1. Staff publish in Sanity Studio.
2. A Sanity webhook calls `/api/revalidate` with a secret.
3. Next.js refreshes only the affected pages (tag-based revalidation). Live in seconds, no redeploy.
- Draft preview: Next.js draft mode, so staff can see unpublished changes before they go live.

## 10. SEO
- Titles and descriptions from Sanity, with defaults from `docs/08` §7.
- One H1 per page with the main keyword; logical H2/H3; descriptive links and alt text.
- Canonical tag and breadcrumbs on every page.
- JSON-LD: `Organization` + `LocalBusiness` (home, contact), `Service` (pillars), `SoftwareApplication` with offers + rating (extensions), `FAQPage`, `BreadcrumbList`.
- Generated `sitemap.xml`, `robots.txt` (same host as the site) and `llms.txt`.
- Redirects from old live URLs in `next.config` (full list is part of decision 4.3, deferred).

## 11. Performance & accessibility
- Targets from `docs/08` §8: PageSpeed mobile 90+, LCP < 2.5s, accessibility 100, SEO 100.
- Pages are server components by default; only the form, mobile menu and FAQ accordion run JavaScript in the browser.
- Preload the hero image and fonts; set image sizes; inline SVG icons from one set.
- AA contrast, visible focus states, labels on every field, 44px tap targets.
- **Note:** 08's "JS under 30 KB" isn't achievable with Next.js, whose own runtime is larger. Aim for the smallest possible client JS and judge by the PageSpeed and LCP targets instead.

## 12. Build order
Steps 1–6 make the running mock; step 7 connects the real services.
1. **Setup:** Next.js project, folder structure, local content files and their types.
2. **Foundations:** tokens, fonts, globals, layout grid.
3. **Shared components:** header, mobile menu, footer, CTA band, buttons, cards, FAQ, breadcrumbs.
4. **Homepage (01)** first; it sets the pattern for the rest.
5. **Lead form + D1 + D2**, front end only (no submit to Zoho yet).
6. **Remaining pages** in tracker order: 02 → 03 → 04 → 05 → 06 → 07 → 08 → 09 → 10 → 11 → 12.
7. **Connect:** git + GitHub, Sanity (schemas, Studio, move content in), Vercel, Zoho route, Bookings, SalesIQ.
8. **SEO layer:** metadata, schema, sitemap, robots, llms.txt.
9. **QA:** every page against its desktop and mobile mock, PageSpeed, accessibility, form test into Zoho.
10. **Launch:** decide the deferred items (`backlog.md`, `decisions.md`), redirects, domain cutover, Search Console.

## 13. Before launch
- **Deferred decisions:** 3.4 Analytics and 4.3 old `/zoho-crm-for-<trade>/` pages (`decisions.md`).
- **Open facts from `docs/08` §11:** pricing, case study metrics (with client approval), phone number, team photos, partner tier and awards. Missing ones stay empty in Sanity and stay hidden.
- Confirm that web-to-lead posts into IWW's real sales CRM, not a test account.
