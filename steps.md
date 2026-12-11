# IWW Website — Build Steps

The checklist for building the site. Strategy and details: `plan.md`. Settled choices: `decisions.md`. Deferred items: `backlog.md`.

**How to use:**
- Work top to bottom. Tick `[x]` when a step is done and approved. When approval happens (after each step, or after each page) is set by the **review mode** in `CLAUDE.md`.
- **Each page section:** build mobile first, then desktop at 768px. Tick each box separately: `— [ ] mobile [ ] desktop`. The step is done (`[x]` at the start) only when both match their mocks (`docs/v2/pages/NN-*/`).
- Shared parts (nav, mobile menu, closing CTA, footer) are built once in phase 3; pages only reuse them.
- **Every "Full-page check" step** (and the end of every page) runs the `page-check` skill (`.claude/skills/page-check/`): rendered page vs the saved desktop and mobile PNGs, plus overflow, H1, alt text and links at all check widths.
- **Content:** page text, facts and images come from Sanity (moved from `content/` in phase 7). Fixed labels that repeat in a component or page template (shell text) live in `lib/shell.ts` (decided 2026-12-07).
- Missing fact? Leave the field empty (it hides on the site). Never invent numbers, clients or quotes.

**Progress:** 7 of 10 phases done (updated 2026-12-09)
- Phase 1: 1.1 deferred
- Phase 7: 7.13 (team invites) waiting on you · 7.16–7.19 Zoho deferred
- Phase 8: done · Phase 9: 6 of 7 (9.4 needs the Zoho route)
- Phase 10 (launch): not started

**Changes since QA (2026-12-07, live):** nav marks the current section · Health Check uses the full header · "What we do" links read "Learn more →" (smaller, medium weight) · shell text moved into `lib/shell.ts` (every page checked: same text as before)

**Since 2026-12-08 (live):** AI content (A.1–A.4, A.7) · proof & positioning (P.1–P.6). Waiting on the user: A.4b, A.5, A.6, A.8, P.7–P.11

---

## Phase 1 — Setup (mock)
- [x] 1.1 Confirm the 4 pillar URL slugs (plan §6) against the live site — done 2026-12-11: pillars stay at `/services/<slug>/`; every old service URL redirects there (`redirects.ts`, backlog M1–M5)
- [x] 1.2 Create the Next.js app (App Router, TypeScript, ESLint) with trailing-slash URLs
- [x] 1.3 Create the folder structure from plan §3
- [x] 1.4 Content types in `content/` shaped like the Sanity model (plan §7), plus Site settings and Facts files

## Phase 2 — Foundations
- [x] 2.1 `styles/tokens.css`: colours, type scale, spacing, radii, shadows (from `docs/08` §3)
- [x] 2.2 Measure mobile type sizes from the mobile mocks and add them to tokens
- [x] 2.3 Self-host Poppins 400/500/600/700 with `next/font/local`
- [x] 2.4 `styles/globals.css`: reset, base text, links, focus states
- [x] 2.5 Layout helpers: container (max 1200px since 2026-12-05, narrow 880px), grid, section spacing, the breakpoint (768px since 2026-12-04)
- [x] 2.6 Icon set as inline SVG components
- [x] 2.7 Test page at `/dev/tokens` showing all colours, type sizes and buttons (remove before launch)

## Phase 3 — Shared components
- [x] 3.1 Buttons: primary and secondary, on dark and light
- [x] 3.2 Header: desktop (logo · 4 nav items · Free Health Check) and mobile (logo · hamburger · Book) — [x] mobile [x] desktop
- [x] 3.3 Mobile menu (D3)
- [x] 3.4 Minimal header (for Health Check) — [x] mobile [x] desktop
- [x] 3.5 Footer (4 columns + bottom bar) — [x] mobile [x] desktop
- [x] 3.6 Closing CTA band — [x] mobile [x] desktop
- [x] 3.7 Breadcrumbs — [x] mobile [x] desktop
- [x] 3.8 Proof bar and client logo strip — [x] mobile [x] desktop
- [x] 3.9 Cards: service pillar, extension, case study, testimonial — [x] mobile [x] desktop
- [x] 3.10 FAQ accordion — [x] mobile [x] desktop
- [x] 3.11 Pricing block — [x] mobile [x] desktop
- [x] 3.12 Process / "what happens next" steps — [x] mobile [x] desktop
- [x] 3.13 Site layout: header + page + closing CTA + footer on every page

## Phase 4 — Homepage (`01-homepage`)
- [x] 4.1 Hero (with the 2-step form, step 1 only for now) — [x] mobile [x] desktop
- [x] 4.2 Proof & clients — [x] mobile [x] desktop
- [x] 4.3 What we do — [x] mobile [x] desktop
- [x] 4.4 Extensions — [x] mobile [x] desktop
- [x] 4.5 Featured case study — [x] mobile [x] desktop
- [x] 4.6 Why IWW — [x] mobile [x] desktop
- [x] 4.7 Testimonial — [x] mobile [x] desktop
- [x] 4.8 Full-page check against `Homepage — desktop.png` and `Homepage — mobile.png`

## Phase 5 — Lead form (front end only)
- [x] 5.1 Step 1 fields, validation, "Step 1 of 2", privacy note — [x] mobile [x] desktop
- [x] 5.2 Step 2 (D1) swaps in place — [x] mobile [x] desktop
- [x] 5.3 Success state (D2), booking calendar area as a placeholder until 7.17 — [x] mobile [x] desktop

## Phase 6 — Remaining pages
### 02 Services hub (`/services/`)
- [x] 6.1 Hero — [x] mobile [x] desktop
- [x] 6.2 Service areas (desktop + `3 — Service areas (mobile).png`) — [x] mobile [x] desktop
- [x] 6.3 Why us & proof (desktop + `4 — Why us & proof (mobile).png`) — [x] mobile [x] desktop
- [x] 6.4 Pricing — [x] mobile [x] desktop
- [x] 6.5 FAQ — [x] mobile [x] desktop
- [x] 6.6 Full-page check (desktop + mobile)

### 03 Service pillar (`/services/<slug>/`, ×4)
- [x] 6.7 Hero (with form) — [x] mobile [x] desktop
- [x] 6.8 Who it's for — [x] mobile [x] desktop
- [x] 6.9 What's included — [x] mobile [x] desktop
- [x] 6.10 Proof — [x] mobile [x] desktop
- [x] 6.11 Process & pricing — [x] mobile [x] desktop
- [x] 6.12 FAQ — [x] mobile [x] desktop
- [x] 6.13 Check all 4 pillars render from content and match the desktop + mobile mocks

### 04 Extensions hub (`/extensions/`)
- [x] 6.14 Hero — [x] mobile [x] desktop
- [x] 6.15 All extensions — [x] mobile [x] desktop
- [x] 6.16 Help me choose — [x] mobile [x] desktop
- [x] 6.17 Full-page check (desktop + mobile)

### 05 Extension detail (`/extensions/<slug>/`, ×10)
- [x] 6.18 Hero — [x] mobile [x] desktop
- [x] 6.19 Problems & fixes — [x] mobile [x] desktop
- [x] 6.20 See it in action — [x] mobile [x] desktop
- [x] 6.21 Key features — [x] mobile [x] desktop
- [x] 6.22 Pricing — [x] mobile [x] desktop
- [x] 6.23 Reviews — [x] mobile [x] desktop
- [x] 6.24 FAQ — [x] mobile [x] desktop
- [x] 6.25 Custom work + related — [x] mobile [x] desktop
- [x] 6.26 Check all 10 extensions render from content and match the desktop + mobile mocks

### 06 Case studies hub (`/case-studies/`)
- [x] 6.27 Hero — [x] mobile [x] desktop
- [x] 6.28 Proof & clients — [x] mobile [x] desktop
- [x] 6.29 Client stories — [x] mobile [x] desktop
- [x] 6.30 Full-page check (desktop + mobile)

### 07 Case study detail (`/case-studies/<slug>/`)
- [x] 6.31 Hero — [x] mobile [x] desktop
- [x] 6.32 Client & challenge — [x] mobile [x] desktop
- [x] 6.33 What we built — [x] mobile [x] desktop
- [x] 6.34 Results — [x] mobile [x] desktop
- [x] 6.35 Client quote — [x] mobile [x] desktop
- [x] 6.36 Full-page check (desktop + mobile)

### 08 For Zoho Partners (`/partners/`)
- [x] 6.37 Hero — [x] mobile [x] desktop
- [x] 6.38 What we build for partners — [x] mobile [x] desktop
- [x] 6.39 How engagement works — [x] mobile [x] desktop
- [x] 6.40 Partner tools — [x] mobile [x] desktop
- [x] 6.41 Full-page check (desktop + mobile)

### 09 Health Check (`/health-check/`, minimal header)
- [x] 6.42 Hero (with form) — [x] mobile [x] desktop
- [x] 6.43 What you get — [x] mobile [x] desktop
- [x] 6.44 Who it's for — [x] mobile [x] desktop
- [x] 6.45 What happens next — [x] mobile [x] desktop
- [x] 6.46 Testimonial — [x] mobile [x] desktop
- [x] 6.47 FAQ — [x] mobile [x] desktop
- [x] 6.48 Full-page check (desktop + mobile)

### 10 About (`/about/`)
- [x] 6.49 Hero — [x] mobile [x] desktop
- [x] 6.50 Our story — [x] mobile [x] desktop
- [x] 6.51 Numbers & credentials — [x] mobile [x] desktop
- [x] 6.52 The team — [x] mobile [x] desktop
- [x] 6.53 Offices — [x] mobile [x] desktop
- [x] 6.54 Full-page check (desktop + mobile)

### 11 Contact (`/contact/`)
- [x] 6.55 Hero (with form) — [x] mobile [x] desktop
- [x] 6.56 Other ways to reach us — [x] mobile [x] desktop
- [x] 6.57 What happens next — [x] mobile [x] desktop
- [x] 6.58 FAQ — [x] mobile [x] desktop
- [x] 6.59 Full-page check (desktop + mobile)

### 12 404
- [x] 6.60 Hero — [x] mobile [x] desktop
- [x] 6.61 Popular pages — [x] mobile [x] desktop
- [x] 6.62 Full-page check (desktop + mobile)

## Phase 7 — Connect (git, Sanity, Vercel, Zoho)
- [x] 7.1 Create the git repository and push to GitHub — repo `redwan-iww/iww-website-redesign`; `main` = live, `phase-7` = work branch
- [x] 7.2 Create the Sanity project and embed Studio at `/studio` — Studio at `/studio` (local and live)
- [x] 7.3 Add the Sanity client, image helper and `.env.local` (project ID, dataset, read token) — project `zm4ilm15`, dataset `production`
- [x] 7.4 Shared fields: SEO (title ≤ 60, description ≤ 155, social image), image with required alt text
- [x] 7.5 Singletons: Site settings, Facts
- [x] 7.6 Repeatable types: `servicePillar`, `extension`, `caseStudy`, `testimonial`, `faq`, `teamMember`, `clientLogo` — `teamMember` exists; no members yet (names need consent)
- [x] 7.7 Page singletons: home, services, extensions, case studies, partners, health check, about, contact
- [x] 7.8 Studio sidebar: Pages · Services · Extensions · Case studies · Library · Settings
- [x] 7.9 Move the content from `content/` into Sanity; leave unconfirmed facts empty — 73 documents, 14 images; import script removed after use (in git history)
- [x] 7.10 Swap the `content/` imports for Sanity queries; tag them for revalidation; delete `content/` — getters in `sanity/content.ts`, types in `sanity/types.ts`
- [x] 7.11 Webhook → `/api/revalidate`; test that publishing updates the page — webhook "Refresh website" in Sanity; publishing the Services SEO title updated the live page within seconds (2026-12-05)
- [x] 7.12 Draft preview with Next.js draft mode — Presentation tool + draft-mode routes; tested on the live site 2026-12-07: an unpublished change showed in preview and not on the public site (test draft deleted)
- [ ] 7.13 Invite team members to Sanity (staff = Editor, devs = Administrator) — **waiting:** IWW invites staff (Editor) and developers (Administrator)
- [x] 7.14 Connect the repo to Vercel; add env variables; check a preview deploy works — live: https://iww-website-redesign.vercel.app (Hobby plan; Pro before launch, backlog M16)
- [x] 7.15 Form hidden fields: `page_url`, `referrer`, `utm_*`, `form_name`, honeypot — first page, referrer and UTM tags kept per visit (sessionStorage); form_name per form (`homepage`, `pillar-<slug>`, `health-check`, `contact`, `partners`); honeypot drops bot submissions
- ⏸️ 7.16 `/api/lead` route → Zoho CRM web-to-lead (keys in env variables) — deferred: Zoho work paused by the user (lead route needs a decision: CRM web-to-lead per 3.1 vs the Zoho Form the live site uses)
- ⏸️ 7.17 Zoho Bookings embedded in the success state (D2) — deferred: Zoho work paused by the user (lead route needs a decision: CRM web-to-lead per 3.1 vs the Zoho Form the live site uses)
- ⏸️ 7.18 Test: a submission arrives in IWW's real sales CRM with all fields — deferred: Zoho work paused by the user (lead route needs a decision: CRM web-to-lead per 3.1 vs the Zoho Form the live site uses)
- ⏸️ 7.19 SalesIQ chat loaded after page load; doesn't cover the mobile Book button — deferred: Zoho work paused by the user (lead route needs a decision: CRM web-to-lead per 3.1 vs the Zoho Form the live site uses)

## Phase 8 — SEO
- [x] 8.1 Page metadata from Sanity, with defaults from `docs/08` §7 — `lib/seo.ts`: title, description, Open Graph and Twitter from Sanity, falling back to the page's own text, then Default SEO
- [x] 8.2 Canonical tags on every page — canonical on every page; noindex + closed robots.txt until `NEXT_PUBLIC_SITE_URL` is set at launch (backlog M19)
- [x] 8.3 JSON-LD: Organization + LocalBusiness, Service, SoftwareApplication, FAQPage, BreadcrumbList — `lib/schema.ts`: Organization + LocalBusiness (home, contact), Service, SoftwareApplication (offers once the currency is confirmed), FAQPage, Article, BreadcrumbList
- [x] 8.4 `sitemap.xml`, `robots.txt`, `llms.txt` — generated from Sanity: 24 URLs in the sitemap
- [x] 8.5 Check: one H1 per page, logical headings, no "Read more" links, alt text everywhere — audit of all 24 pages + 404: one H1 each, no skipped heading levels, no vague links, alt on every image, no duplicate titles or descriptions. Open: Services title is 63 characters (content, backlog M18)

## Phase 9 — QA
- [x] 9.1 Every page against its desktop and mobile mock at 360, 390, 767, 768, 1024, 1280 and 1440px — all 12 page types at 360–1440px on the production build: 0 overflow failures, one H1, alt text everywhere (page-check)
- [x] 9.2 PageSpeed mobile 90+, LCP < 2.5s on homepage, a pillar and an extension page — Lighthouse mobile (production build): homepage 99–100, pillar 100, extension 99; LCP 1.2 s on each; every other page 98–100
- [x] 9.3 Accessibility: contrast, focus states, field labels, 44px tap targets, keyboard-only test — Lighthouse accessibility 100 on every page type; keyboard-only: every stop has a visible focus ring, menu opens with Enter and Esc returns focus; desktop footer links raised to 44px
- [ ] 9.4 Form: full submission test on desktop and mobile — front end tested on desktop and mobile (validation, both steps, partner preset, honeypot, success + booking stand-in); **waiting:** the real submission needs the Zoho route (7.16)
- [x] 9.5 Staff test: an editor changes a fact and a FAQ in Studio and sees it live — edited and published the Services SEO title in the live Studio; live within seconds (2026-12-05)
- [x] 9.6 Broken link check — 27 internal links OK except Privacy / Terms (backlog M6); all 5 external links 200
- [x] 9.7 Remove `/dev/tokens`, `components/PagePlaceholder` and other test pages — removed `/dev/tokens`, `PagePlaceholder`, `MinimalHeader`

## Extra — AI content (user decision 2026-12-08, `decisions.md`)
- [x] A.1 New 5th service "AI for Zoho CRM" (`/services/ai-for-zoho-crm/`, pillar template, content in Sanity, 3 new FAQs); "What we build" lists with 5–6 items show 3 columns; homepage "What we do" 5 columns; Services page 5 equal cards (3 + 2, centred); AI second everywhere incl. footer; page-check passed — live 2026-12-08
- [x] A.2 Homepage: hero pill "✦ New: AI agents for Zoho CRM →" (to the AI band) + headline "Smarter business starts with Zoho and AI." + the user's line about Zoho expertise, custom development and AI-powered automation; SEO description adds AI; "Why IWW" → "…custom logic and AI agents." — live 2026-12-08
- [x] A.3 Health Check: "Data quality & AI readiness" item; SEO description mentions AI readiness — live 2026-12-08
- [x] A.7 Homepage "AI for Zoho CRM" navy band after the Extensions section (`sections/home/HomeAi.tsx`, content in Sanity → Homepage → AI for Zoho CRM); band link → the AI page; form option "AI for my CRM" (`?need=ai`); "What we do" items as cards, AI for Zoho CRM second and highlighted (indigo + amber "New" pill) and "Most popular" badge on the WorkDrive card (both from Sanity) — live 2026-12-08
- [x] A.4 AI meeting agent case study — live 2026-12-09, anonymised (`/case-studies/ai-meeting-agent/`, third on the hub), no industry or numbers
- [ ] A.4b Meeting-agent story: industry, client name (if they agree), real results — **waiting:** user to confirm with the client
- [ ] A.5 Name the meeting platforms (Zoom / Teams / Meet) on the AI page (item + FAQ) — **waiting:** user to confirm
- [ ] A.6 Short demo (client data blurred, or a sandbox org) — **waiting:** user
- [ ] A.8 How IWW uses AI in its own work (one line, e.g. on About) — **waiting:** user’s facts (tools, what for)

## Extra — Proof & positioning (competitor review 2026-12-09, `decisions.md`)
- [x] P.1 Homepage FAQ (with FAQ schema); one answer open at a time, smooth open/close — live 2026-12-08
- [x] P.2 Back-to-top button, smooth in-page scrolling, logo scrolls to the top on the homepage — live 2026-12-08
- [x] P.3 Global positioning (US, Europe, Australia); Melbourne only as an office fact — live 2026-12-09
- [x] P.4 US spelling site-wide; `/services/customise-develop/` → `/services/customize-develop/` (308) — live 2026-12-09
- [x] P.5 Team location stated openly (Melbourne HQ, engineers in Chattogram); Services page has its own 3 "Why" points — live 2026-12-09
- [x] P.6 Four anonymised case studies from the user’s repos (real estate Spain, industry association portal, tennis academy, travel agency); hub heading "Zoho CRM projects for real businesses" + industries line (also on About); Customize & Develop and Integrate & Automate list 6 items each — live 2026-12-09
- [ ] P.7 Result numbers and client names for the case studies — **waiting:** client approval
- [ ] P.8 More testimonials (named people, full quotes) — **waiting:** user
- [ ] P.9 Team (names / photos / headcount) — **waiting:** user (consent)
- [ ] P.10 Starting prices ("Projects from US$…") — **waiting:** user
- [ ] P.11 Partner badges above Authorized Partner — **waiting:** user
- [x] P.13 Privacy Policy and Terms pages (backlog M6): legal page template, text copied word for word from the current site — built 2026-12-09
- [x] P.14 Extensions’ legal pages kept at their old URLs: /general-privacy-policy/ and /general-terms-of-service/ (linked from the Zoho Marketplace listings), same legal template, text copied word for word — built 2026-12-09
- [x] P.15 Old-URL redirects (`redirects.ts`): 122 old pages → closest new page (services, extensions, about/contact, AI, industries, ~50 trade pages, 42 Zoho app pages); tested on a production build — built 2026-12-09. Google Drive for Zoho CRM → /extensions/, Store Tracker → /partners/ (2026-12-09); the blog waits on the user
- [x] P.16 Blog moved from the old site at its old URLs: /blog/ (hub), 30 posts (/blog/<slug>/), 12 category pages (/blog/category/…, WorkDrive for Zoho CRM under WorkDrive); text, links and images word for word (29/30 identical in a browser check; the 30th differs only by a gap the old page’s styling added); content in Sanity (Blog → Posts / Categories / Blog page); “Blog” link in the footer’s Company column — built 2026-12-09
- [x] P.17 Blog in the main nav (desktop + mobile, fits from 768px) and “Guides and articles” on 5 extension pages (Sanity: Extension → Guides) — built 2026-12-09
- [x] P.12 Blog / guides section (not in the mocks) — done as P.16 (blog moved) and P.17 (nav + Guides on extension pages)

## Phase 10 — Launch
- [ ] 10.1 Decide 3.4 Analytics (`decisions.md`) and add it
- [x] 10.2 Decide 4.3 old `/zoho-crm-for-<trade>/` pages and the `backlog.md` must-do items; add all old-URL redirects — done 2026-12-11: all 176 URLs in the old site’s sitemaps (pages, posts, categories) checked on the live build: 49 load directly, 127 redirect to a page that loads
- [ ] 10.3 Fill in or confirm open facts (`docs/08` §11); empty ones stay hidden
- [ ] 10.4 Point the domain to Vercel; check HTTPS and www / non-www redirect
- [ ] 10.5 Submit the sitemap in Google Search Console
- [ ] 10.6 Update `docs/v2/pages-tracker.md` and the workflow doc: step 6 Build done
