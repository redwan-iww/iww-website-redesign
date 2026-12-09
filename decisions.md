# IWW Website — Build Decisions

Settle every item here before writing plan.md, steps.md and CLAUDE.md.
**Status key:** ✅ Decided · 🟡 Suggested (confirm or change) · ⬜ Open · ⏸️ Deferred (build without it; decide before launch)

## 1. Tech & hosting

| Status | #   | Decision                       | Options                                                               | Choice                                                                        |
| ------ | --- | ------------------------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ✅     | 1.1 | Site type                      | Plain HTML/CSS · Static generator (Astro / 11ty / Nextjs) · WordPress | Nextjs: shared nav/footer as components; pages pre-built for speed and SEO, refreshed automatically when content is published in the CMS |
| ✅     | 1.2 | CSS approach                   | Plain CSS with variables · Tailwind                                   | Plain CSS with variables, so design tokens live in one file                   |
| ✅     | 1.3 | Hosting                        | Netlify · Vercel · Cloudflare Pages · current host                    | Vercel                                                                        |
| ✅     | 1.4 | Domain & DNS                   | Keep the current domain; cut over at launch                           | Keep current domain                                                           |
| ✅     | 1.5 | Who edits content after launch | Developer only · Non-technical staff (needs a CMS)                    | Non-technical staff (needs a CMS)                                             |
| ✅     | 1.6 | Which CMS                      | Sanity · Payload · Storyblok · WordPress (headless)                   | Sanity: hosted (no database to run), easy editor for non-technical staff, free tier fits this site |

## 2. Navigation & wording

| Status | #   | Decision                    | Options                                                                   | Choice                                                                  |
| ------ | --- | --------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ✅     | 2.1 | Main nav items              | Services · Extensions · Case Studies · About (+ Industries? + Resources?) | Services · Extensions · Case Studies · About (as in the approved mocks) |
| ✅     | 2.2 | Nav button wording          | "Book a free consultation" · "Free Health Check"                          | "Free Health Check", to match every other CTA                           |
| ✅     | 2.3 | Primary CTA across the site | Free Health Check                                                         | Free Health Check                                                       |

## 3. Forms, booking & chat

| Status | #   | Decision                              | Options                                             | Choice                                                  |
| ------ | --- | ------------------------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| ✅     | 3.1 | Hero form (2 steps) sends to          | Zoho CRM web-to-lead · Zoho Forms · custom endpoint | Zoho CRM web-to-lead, so leads land straight in the CRM |
| ✅     | 3.2 | Booking calendar on the success state | Zoho Bookings · Calendly                            | Zoho Bookings, to stay inside Zoho                      |
| ✅     | 3.3 | Live chat                             | Zoho SalesIQ widget                                 | Zoho SalesIQ                                            |
| ⏸️     | 3.4 | Analytics                             | GA4 · Zoho PageSense · both                         |                                                         |

## 4. Scope for launch

| Status | #   | Decision                               | Options                                        | Choice                                                                 |
| ------ | --- | -------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------- |
| ✅     | 4.1 | Pages at launch                        | Must-haves 01–12 + D1–D3                       | Must-haves 01–12 + D1–D3                                               |
| ✅     | 4.2 | Nice-to-haves (13–18, D4–D6)           | Before launch · After launch                   | After launch                                                           |
| ⏸️     | 4.3 | Live `/zoho-crm-for-<trade>/` pages    | Keep · 301 to the relevant pillar or extension | 301 to the closest service pillar until the Industry template is built |
| ✅     | 4.4 | Unconfirmed facts (`[[placeholders]]`) | Launch with them hidden · Wait for real values | Each fact is a field in Sanity. Staff fill it in when confirmed; an empty field hides that item on the site. Never publish an invented number |

## 5. Source of truth

- Visual design: approved mocks in `docs/v2/pages/NN-*/` (desktop + mobile PNGs)
- Brand & copy rules: `docs/08-mock-site-build-instructions.md`, `docs/09-section-by-section-instructions.md`
- Page list & status: `docs/v2/pages-tracker.md`

## Change log

| Date       | Change                             |
| ---------- | ---------------------------------- |
| 2026-12-03 | First draft with suggested choices |
| 2026-12-05 | Nav marks the current section (desktop + mobile), as in the mocks' build notes; replaces the "no active state" choice in step 3.4 |
| 2026-12-05 | Health Check page uses the full site header instead of the mock's minimal header (no nav) |
| 2026-12-07 | Homepage "What we do" links read "Learn more →" instead of "Learn about … →"; screen readers still hear the service name. Departs from docs/08 "never Read more" by the user's choice |
| 2026-12-07 | Shell text moves from Sanity into code (`lib/shell.ts`): card & link labels and page-template labels. Form, accessibility, nav, footer and closing CTA text stay in Sanity |
| 2026-12-07 | Lead form fields show a visible label above each field (no placeholder-only fields), from the office UX review; the mocks showed placeholders. Dropdowns start with "Choose one" (Sanity) |
| 2026-12-07 | Homepage extension cards show the price and Marketplace rating (from Sanity), by the user's choice; the homepage mock said "no prices, no ratings" on these cards |
| 2026-12-07 | Extension prices and ratings are the real Zoho Marketplace values (US$; ratings with their count, shown from 3 ratings). No site-wide "Zoho Marketplace rating": the Marketplace has none |
| 2026-12-08 | AI on the site (user's choice, "option 1"): only delivered AI work is claimed (the AI meeting agent: Speak AI + Deluge → Zoho CRM). Integrate & Automate gets an "AI meeting agent" item; homepage hero line and "Why IWW" mention AI agents; the Health Check covers AI readiness. No separate AI service page yet; no MCP claims |
| 2026-12-08 | "What we build" lists with 5 or 6 items show 3 columns (3 + 2) instead of the mock's 4, so no item sits alone on a row (user's choice) |
| 2026-12-08 | Homepage gets a new navy "AI for Zoho CRM" band after the Extensions section (moved there from after "What we do" by the user, same day; not in the mock; user asked to move visitors' focus to AI). It shows the delivered meeting-agent flow (meeting → AI → Zoho CRM) and the Free Health Check button, which opens the form with "AI for my CRM" chosen. Integrate & Automate card line adds "and add AI" |
| 2026-12-08 | Homepage hero puts AI first (user's wording; mock: "Zoho CRM, engineered around how your business actually works"): headline "Smarter business starts with **Zoho and AI.**" (amber on "Zoho and AI."), line "As a Zoho Authorized Partner in Melbourne, we combine Zoho expertise, custom development and AI-powered automation to simplify your operations and help your business grow.", and an amber-outlined pill above it "✦ New: AI agents for Zoho CRM →" linking to the AI band. Homepage SEO description adds AI |
| 2026-12-08 | Homepage cards (not in the mock, user's choice): "What we do" items are white, left-aligned cards (the mock had plain, centred items): icon, small upright indigo question, ink title, grey line, "Learn more →"; the AI for Zoho CRM card sits second and is highlighted: light indigo with an indigo border and an amber "New" pill in its corner (Sanity pillar field "tag"; a pillar with a tag is highlighted, also on the Services page), and the WorkDrive extension card is highlighted the same way with a "Most popular" pill (Sanity tick box; at most one extension). The homepage extension cards use the same quieter type as the service cards; the section intro is one 18px line (mock: 26px) with "See all" on that line. WorkDrive is the most-installed extension on the Marketplace (1.5K+; no other has more than 200+). The other service cards stay equal |
| 2026-12-08 | AI becomes a separate 5th service, "AI for Zoho CRM" at /services/ai-for-zoho-crm/ (user's choice; replaces "no separate AI service page yet"). Same template as the other services; copy only from delivered work (the meeting agent) and the Health Check's AI readiness review; proof section hidden until the case study is confirmed. AI is listed second everywhere: homepage "What we do" (5 columns, AI highlighted), Services page (5 equal cards, 3 + 2 with the 2 centred; the mock had 2 × 2), footer Services list. Integrate & Automate goes back to its published copy (no AI item, no "and add AI"). The homepage AI band links to the new page |
| 2026-12-08 | Homepage "Why Insta Web Works" face-lift (user asked; mock: plain centred items, bold "step → step" line): the 3 reasons are left-aligned white cards (icon in a light indigo tile, ink title, grey line); the 4 steps become a numbered stepper in a light indigo panel labelled "How a project works" (shell label already used on the service pages); partner line becomes a solid indigo strip so it can't be missed (white text, amber label, people icon, outlined "Partner with us" button; "For Zoho partners" label, "White-label development, extensions and Deluge work under your brand." — wording from the Services page). The same strip (shared component PartnerStrip) replaces the partner line on the Services page; those are the only two pages with one. White-label is not a "What we do" card: that row is for businesses, partners have /partners/ (user agreed) |
| 2026-12-08 | Favicon = the logo's three-triangle mark (user's choice), redrawn as a crisp SVG in the brand colours (coral, amber, indigo): app/icon.svg, app/favicon.ico (16/32/48), app/apple-icon.png (180px on white) |
| 2026-12-08 | Homepage gets a "Common questions" FAQ above the closing CTA (user's choice; not in the mock), on white after the off-white testimonial, with FAQ schema. Questions are picked in Sanity (Homepage → FAQ); only answered ones show: Health Check free, cost, what we build, AI readiness check, AI with an existing CRM. "What happens on the free call?" and "Do you work with businesses outside Australia?" are listed but hidden until staff add answers |
| 2026-12-08 | "Back to top" button on every page (user's choice; not in the mocks): small round indigo button with a white border and an up arrow, fixed bottom-right (16px from the edge on mobile, 24px on desktop), 44px / 48px. Shows after about one screen of scrolling, without JavaScript (CSS scroll-driven animation; browsers without it don't show the button). Links to #main like the skip link, so focus moves to the top too. Label in Sanity (Site settings → Labels → "Back to top"); empty label = no button. In-page jumps scroll smoothly site-wide (back to top, “Book” buttons to the form, the AI pill); instant with reduced motion and when changing pages |
| 2026-12-08 | Homepage AI band restyled from the user's reference image, without its background shapes: amber-outlined pill, larger heading (homepage hero size on desktop), wider step cards with 56px white icon tiles and new icons (video → AI brain → database; picked in Sanity), titles on one line from ~1024px, proof line with an amber check. Wording, the Free Health Check button and the "Explore AI for Zoho CRM" link stay as they are (the reference had one "Explore AI automation" button; the site's primary CTA stays Free Health Check) |
| 2026-12-08 | Homepage AI band gets the user's new copy: pill "AI-powered Zoho CRM automation", heading "Less Admin. More Selling." + amber "Smarter Zoho CRM with AI.", numbered steps (01 / 02 / 03 above each title), a supporting line and a small tags line (Zoho CRM · AI Integration · Custom Workflows · Deluge Automation). User's choices on the conflicts: the coral button stays "Book a Free Health Check" (the paste said "Book a free consultation", second) and "Explore AI Automation" is the second, outlined button; step 3 says the CRM is updated automatically with the follow-up meeting (the paste said "after review and approval" and "follow-up tasks", which the delivered system doesn't do); "Already built and delivered for a client." stays |
| 2026-12-09 | The site is global, not Australia-centric (user: "global focused, mostly US, EU, Australia and others"). Marketing lines drop "in Melbourne" / "Australia": homepage hero line ("…serving businesses worldwide…"), Services hero ("Zoho CRM services **for businesses worldwide**"), SEO titles ("Zoho CRM Consultant & Developer | Insta Web Works") and descriptions, footer tagline, "Australian accountability" → "One accountable team", client strip "Trusted by growing businesses around the world". The FAQ "Do you work with businesses outside Australia?" becomes "Which countries do you work with?" (answer: worldwide, mainly the US, Europe and Australia). Office facts stay where people look for them (About, Contact, footer address, schema offices). Page language "en" (was en-AU); search data lists the US, Europe, Australia and worldwide. Spelling stays British/Australian ("customise") |
| 2026-12-09 | AI for Zoho CRM page gets a 4th FAQ, "Can you connect ChatGPT or Claude to our Zoho CRM?" (user's choice, after the competitor check: Zenatta and Smartmates name these tools). IWW hasn't delivered ChatGPT or Claude work yet, so the answer points to the delivered meeting agent and the Health Check's AI readiness review, not a service claim; no MCP claims. Sits third, before "What is the AI readiness check?" |
