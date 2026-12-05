# IWW Mock Website — Build Instructions

**Purpose:** build a clickable mock (prototype) of the redesigned Insta Web Works website. It turns the findings from the audit into a site we can review with the team before the real build.

**Built from:** [02-discovery-answers.md](02-discovery-answers.md) · [03-existing-website-analysis.md](03-existing-website-analysis.md) · [04-competitor-research.md](04-competitor-research.md) · [05-seo-organic-traffic.md](05-seo-organic-traffic.md) · [06-ux-ui-review.md](06-ux-ui-review.md) · [07-lead-generation-conversion.md](07-lead-generation-conversion.md)

> **Placeholder rule:** anything in `[[double brackets]]` is unconfirmed (numbers, prices, client results, names). Show it visibly as a placeholder in the mock, styled as a yellow highlight. Never invent real-looking client results.

---

## 1. Goal of the mock

| Item | Requirement |
|---|---|
| **Primary goal** | Every page pushes visitors to **book a free Zoho CRM Health Check or consultation** |
| **Secondary goal** | Install or trial an extension, then get offered custom work |
| **Tertiary goal** | Partner (white-label) enquiry, newsletter signup |
| **Main audiences** | 1) SMBs already on Zoho CRM who have outgrown the standard setup · 2) Zoho partners needing developers · 3) Microsoft 365, Dropbox or Google users needing integrations |
| **Positioning line** | "Zoho CRM engineered for how you actually work: custom development, integrations and Marketplace-proven extensions from a certified Zoho partner." |
| **Core proof** | Certified Zoho Partner · 7+ Marketplace extensions · 500+ active installs · 5.0★ rating · Melbourne HQ + in-house engineering team |

**What the mock must fix from today's site:**
- 12 equal service cards → **4 service pillars**
- No call to action after the hero → a **call to action in every section**, plus a "Book" button that stays visible in the menu
- A ~12-field contact form → a **2-step form** (3 fields first) with booking after submit
- No proof → **case studies, real stats and unique testimonials**
- "0+" counters, duplicate testimonials and filename text → **none of these**
- The "Zoho Products" reseller section → **removed**
- An 8.2 s mobile load → **lightweight build, target 90+ PageSpeed on mobile**

---

## 2. Tech setup (for the mock)

- **Static HTML + Tailwind CSS (or plain CSS) + minimal vanilla JS.** No page builder and no heavy plugins.
- One folder per page, with shared header and footer partials (or copy-paste in the mock).
- **Allowed JS:** mobile menu toggle, 2-step form step switch, FAQ accordion, calculator logic, tabs. Nothing else.
- **Fonts:** Poppins only (brand font), self-hosted, `font-display: swap`.
- **Images:**
  - Use WebP/SVG with `width` and `height` set and descriptive `alt` text.
  - Lazy-load everything except the hero.
  - Use neutral grey boxes as placeholders, labelled with what goes there.
- **Forms are not wired up in the mock.** Show success states with JS only. Note in a comment that the real build posts to **Zoho Forms/CRM**, with Bookings embedded.
- **Suggested folder structure:**
```
/mock
  index.html
  /services/ (index + 4 pillar pages)
  /extensions/ (index + 1 detail template, e.g. workdrive-for-zoho-crm)
  /industries/ (index + 1 template, e.g. trades-field-services)
  /case-studies/ (index + 1 template)
  /partners/index.html
  /health-check/index.html
  /tools/cost-estimator.html
  /resources/ (index + 1 article template)
  /about/index.html
  /contact/index.html
  /404.html
  /assets/css, /assets/js, /assets/img
  llms.txt, robots.txt, sitemap.xml
```

---

## 3. Design system

Define these as CSS variables and use **only** these values. No one-off colours or font sizes.

> **Brand rule:** the redesign may change layouts and components, but it **must keep the IWW brand colours and style**. These were taken from the logo and the live site (Nov 2026). The only change is to **clean up** the brand: the current site uses 42 colours and Elementor's untouched defaults (`#6EC1E4`, `#61CE70`, `#7A7A7A`). Those go, and only the brand colours below stay.

### Brand colours (from the logo's three triangles + live site)
| Token | Value | Source | Use |
|---|---|---|---|
| `--iww-indigo` | `#383B98` (alt `#3C4099`) | Logo, blue triangle | **Primary brand colour:** headings on light backgrounds, links, icons, secondary buttons, the button hover text |
| `--iww-coral` | `#F15A5A` (alt `#FC5454`) | Logo, red triangle; current button colour | **CTA colour:** all primary buttons ("Book my free Health Check"), key highlights |
| `--iww-coral-600` | `#C93B37` | Darker coral (added for contrast) | Coral buttons with **small white text** (contrast 5.0:1). `#F15A5A` with white text passes only at ≥19px bold (3.3:1) |
| `--iww-amber` | `#FDBD5C` | Logo, yellow triangle; current button hover | **Accent:** button hover background (with indigo text, as today), stars, badges, small highlights. Never use it as a text colour on white |
| `--iww-navy` | `#2C3197` → `#060611` | Current hero radial gradient | **Dark sections:** hero, CTA bands, footer. Keep the radial gradient (`radial-gradient(at bottom center, #2C3197 0%, #060611 100%)`) |
| `--iww-ink` | `#060611` / `#1C1A29` | Logo wordmark (black), site dark | Main text and headings on light backgrounds |
| `--iww-blue` | `#1C74D4` | Most-used colour in the homepage template | Secondary accent: inline links, info highlights, sparingly |
| `--iww-grey` | `#656565` | Current body grey | Secondary text (passes AA at 5.8:1). **Do not use** `#7A7A7A` |
| `--iww-surface` | `#FFFFFF` | — | Page background |
| `--iww-surface-alt` | `#FAFAFA` / `#F3F3F7` | Current section backgrounds | Alternate light sections, cards |
| `--placeholder` | `#FDE68A` | Mock only | `[[placeholder]]` highlight |

**How to combine the colours (keep the current brand look):**
- **Dark hero and CTA bands:** navy gradient background, white headline, coral button, amber hover with indigo text.
- **Light sections:** white or `#FAFAFA` background, ink or indigo headings, grey body text, coral CTA.
- **The three logo triangles** (indigo, coral, amber) can be used as a small decorative motif: section dividers, bullet markers, the corner of a card or an illustration accent. Use **all three together**, like the logo.
- **Ratio guide:** about 60% white/light, 25% navy/indigo, 10% coral, 5% amber.

### Typography (current brand font)
- **Poppins only** for headings and body. The live site already uses Poppins almost everywhere. Remove Inter and Outfit, which are barely used and slow the site down.
- **Weights:** 400 (body), 500 (buttons and labels), 600/700 (headings). Self-host them with `font-display: swap`.
- **Hero headline:** large and light on dark, as today (current: 44px, weight 400, white). Allow up to 48–56px on desktop, with 600 weight for key words if needed.
- **Buttons:** Poppins 500, **UPPERCASE**, 16px, as on the current site.
- **Scale:** 14 · 16 (body) · 18 · 22 · 28 · 36 · 44–56 (hero) px; 1.5–1.6 line height for body.
- **Rule:** one H1 per page, which must include the page's main keyword.

### Shape & style (current brand)
- **Card radius:** 16px (the most-used radius on the live site). Buttons and inputs: 8px. Small tags: 5px.
- **Shadows:** soft, e.g. `rgba(0,0,0,0.08–0.2)`.
- **Look:** clean, modern SaaS-style. Dark navy hero, white content sections, rounded cards and product screenshots. Keep this look in any redesign.

### Components (build each once and reuse)
| Component | Spec |
|---|---|
| **Button – primary** | Coral fill (`--iww-coral`, or `--iww-coral-600` for small text), white text, Poppins 500 UPPERCASE, 8px radius, 48px min height. **Hover: amber background + indigo text** (the current brand behaviour). Label always starts with a verb ("Book my free Health Check") |
| **Button – secondary** | On dark: transparent with a white outline, white text, hover white fill + ink text (as today). On light: indigo outline + indigo text. Use for secondary actions ("View extensions") |
| **Sticky header** | Logo · nav · **[Book a Free Consultation]** primary button. On mobile: logo + hamburger + a small "Book" button |
| **Proof bar** | 4 items in a row: Certified Zoho Partner badge · 7+ Extensions · 500+ Installs · 5.0★ Marketplace. **Plain text numbers, never animated counters** |
| **Service pillar card** | Icon, title, 1-line outcome, 3 bullet capabilities, "Explore →" link |
| **Extension card** | Logo, name, 1-line benefit, "from $X/mo" price, ★ rating, [View] [Install on Marketplace] |
| **Case study card** | Client logo, industry tag, headline result (e.g. "[[Cut quote time by 60%]]"), "Read story →" |
| **Testimonial card** | Quote, photo, full name, role, company, logo. **Each quote appears once only** |
| **CTA band** | Full-width dark section: headline + 1 line + primary button + reassurance ("Reply within 1 business day · No obligation") |
| **2-step lead form** | See section 6 |
| **FAQ accordion** | Question/answer pairs, also marked up with FAQ schema |
| **Breadcrumbs** | Every page except the homepage |
| **Placeholder tag** | Yellow highlight for `[[unconfirmed]]` content |

### Layout
- 12-column grid, max width 1200px, 16px mobile gutter, no horizontal scroll
- Section spacing: 96px desktop / 64px mobile
- Mobile-first: test at 360, 768, 1024 and 1440px wide

---

## 4. Sitemap & navigation

### Main menu
```
Services ▾          Extensions ▾          Industries ▾     Case Studies   Resources   About   [Book a Free Consultation]
 ├ Implement & Migrate   ├ File Storage            ├ Trades & Field Services
 ├ Customise & Develop   │  WorkDrive · SharePoint ├ Education & Agencies
 ├ Integrate & Automate  │  OneDrive · Dropbox     ├ Distribution & Import
 ├ Support & Training    ├ Data Tools              └ Professional Services
 └ For Zoho Partners     │  De-Duplicate · Google Address Toolkit · Easy MySQL Sync (soon)
                         ├ Developer & Partner Tools
                         │  Deluge Code Backup · Store Tracker · Easy Email
                         └ All extensions →
```
- **Naming rule:** always "[Product] for Zoho CRM" with consistent capitalisation (not "DropBox", "ZOHO" or "SharePoint Zoho CRM Integration").
- **Removed:** the "Zoho Products" menu item and section.

### Footer (4 columns + bottom bar)
1. **Services:** the 4 pillars + For Partners + Health Check
2. **Extensions:** all 10, grouped
3. **Company:** About, Case Studies, Resources, Careers `[[if any]]`, Contact, Support portal
4. **Contact:**
   - Melbourne HQ address
   - Chattogram office address
   - Phone `[[number]]`
   - Email
   - "Reply within 1 business day"
   - Social icons
- **Bottom bar:** © 2026 Insta Web Works · Privacy · Terms · Certified Zoho Partner badge

---

## 5. Page-by-page instructions

### 5.1 Homepage (`/`)
Build these sections **in this order**. Every section ends with a call to action.

| # | Section | Content & instructions |
|---|---|---|
| 1 | **Hero** | **H1:** "Zoho CRM, engineered around how your business actually works" · **Sub:** "Certified Zoho Partner in Melbourne. We customise, integrate and automate Zoho CRM, and we build the Marketplace extensions 500+ businesses already use." · **Right side:** 2-step form, step 1 (Name, Work email, "What do you need?") · Button: **"Book my free Health Check"** · Under the form: "Free 30-min review · No obligation · Reply within 1 business day" · Secondary link: "Browse our extensions →" |
| 2 | **Proof bar** | Certified Zoho Partner · 7+ Extensions · 500+ Installs · 5.0★. Then a client logo strip: Furlong Painting, Citysight Australia, BERI, Apollo International, Study Village (greyscale, real alt text) |
| 3 | **Problems we solve** | 4 short "Sound familiar?" cards: "Zoho CRM doesn't fit your process" · "Files and data scattered across tools" · "Your team wastes hours on manual work" · "Duplicate, messy CRM data" → CTA "Get a free Health Check" |
| 4 | **4 service pillars** | Implement & Migrate · Customise & Develop · Integrate & Automate · Support & Training. Use pillar cards → each links to its pillar page |
| 5 | **Featured extensions** | 3 cards (WorkDrive, OneDrive, Dropbox for Zoho CRM) + "All 10 extensions →" · Banner: *"Need it customised? Talk to the developers who built it."* |
| 6 | **Case studies** | 3 cards with result headlines `[[metrics needed]]` → "All case studies →" |
| 7 | **Why IWW** | 4 points: Engineering, not templates · Proven products (Marketplace) · Australian accountability, efficient delivery (Melbourne + in-house team) · We also build for Zoho partners |
| 8 | **How we work** | 4 concrete steps with time frames: 1) Free Health Check (30 min) → 2) Fixed-price proposal (within 48 h) `[[confirm]]` → 3) Build & launch (`[[typical 2–8 weeks]]`) → 4) Support & improve. **Don't use** the old "Discover / Strategize / Implement" wording |
| 9 | **For Zoho Partners band** | "Need extra Zoho developers? White-label development, extensions and Deluge work for partners." → "Partner with us" |
| 10 | **Testimonials** | 2–3 **unique** quotes (Furlong Painting, Dr. Arif Jubaer of BERI). Each appears once, with a photo placeholder |
| 11 | **AI-ready Zoho** *(optional, hide if not offered)* | Zia, MCP and Catalyst, **only if IWW can deliver it**. Otherwise remove the "AI-Powered" claim entirely |
| 12 | **Resources** | 3 latest articles (mix consulting topics and extension guides) |
| 13 | **FAQ** | 5 Qs: How much does Zoho CRM customisation cost? · How long does a project take? · Do you work outside Australia? · Can you fix a setup another partner built? · Do you offer ongoing support? |
| 14 | **Final CTA band** | "Ready to make Zoho CRM work for you?" → **Book my free Health Check** |

### 5.2 Services hub (`/services/`) + 4 pillar pages
**Hub:** H1 "Zoho CRM Services in Australia". Show the 4 pillar cards, the "For Partners" card, and a CTA band.

**Each pillar page uses this template:**
1. Hero: H1 with keyword + outcome sub-line + CTA button
2. "Who this is for" (3 bullets)
3. What's included (capabilities list, mapped from the old 12 services; see below)
4. Example project (mini case study card)
5. Process and timeline for this service
6. Pricing signal: "Projects from `[[$X]]`" or "Book a call for a fixed quote"
7. FAQ (4–5 Qs) + CTA band

| Pillar page | URL | H1 | Absorbs these old services |
|---|---|---|---|
| Implement & Migrate | `/services/zoho-crm-implementation/` | Zoho CRM Implementation & Migration | Zoho Consulting, CRM Implementation, Business Process Analysis |
| Customise & Develop | `/services/zoho-crm-customisation-development/` | Zoho CRM Customisation & Development | Customization, Development, Widget Development, Client Portal Development |
| Integrate & Automate | `/services/zoho-crm-integration-automation/` | Zoho CRM Integration & Automation | Integration, Automation, Data Analytics & Reporting |
| Support & Training | `/services/zoho-crm-support-training/` | Zoho CRM Support & Training | Support & Maintenance, Training & User Adoption |

### 5.3 Extensions hub (`/extensions/`) + detail template
**Hub:**
- H1 "Zoho CRM Extensions by Insta Web Works"
- Proof bar
- Filter tabs: All · File Storage · Data Tools · Partner Tools
- Grid of 10 extension cards. Easy MySQL Sync gets a "Coming soon" tag and a "Notify me" email field
- A "Which storage extension is right for me?" comparison table (WorkDrive vs SharePoint vs OneDrive vs Dropbox)
- Banner: "Need custom work? → Talk to the developers"

**Detail template** (build `workdrive-for-zoho-crm` as the example):
1. Hero: name, 1-line benefit, ★ rating + install count, **[Install on Zoho Marketplace]** + [Book a demo]
2. Feature grid (6 items, real alt text)
3. Screenshots or video placeholder. **No "[Embed video here]" text**
4. Pricing table (from $10/month `[[confirm tiers]]`)
5. Setup in 3 steps, linking to the setup guide
6. FAQ + reviews
7. **Custom-work banner:** *"Want it tailored to your workflow? We built it, so we can extend it."* → consultation

### 5.4 Industries hub + template (`/industries/trades-field-services/`)
- H1 "Zoho CRM for Trades & Field Service Businesses"
- Industry pain points → how we set up Zoho → featured case study (Furlong Painting) → recommended extensions → FAQ → CTA band
- Hub lists 4 industries. The existing `/zoho-crm-for-<trade>/` pages become sub-pages, or merge into this one

### 5.5 Case studies hub + template
- **Hub:** filter by industry and service. Cards show the headline result
- **Template:** Client & industry · Challenge · Solution (with tech used: Deluge, widgets, APIs, extensions) · **Results with numbers `[[needed]]`** · Quote · "Have a similar problem? → Book a Health Check"
- **Mock with 3 entries:** Furlong Painting, BERI, Study Village. All metrics are placeholders

### 5.6 For Zoho Partners (`/partners/`)
- H1 "White-Label Zoho Development for Partners"
- What we do for partners: overflow development, widgets, extensions, Deluge, data migrations
- How engagement works (rates `[[$/hr]]`, NDA, your brand)
- Partner tools: Store Tracker, Deluge Code Backup
- CTA: **"Book a partner intro call"**

### 5.7 Free Health Check landing page (`/health-check/`)
- Single-purpose page with **no main nav** (logo + phone only)
- H1 "Free Zoho CRM Health Check"
- What you get (report contents: unused features, automation opportunities, data quality, integration gaps)
- Who it's for · 3-step "what happens next" · consultant photo and name `[[name]]`
- 2-step form → booking calendar · 1 testimonial · FAQ

### 5.8 Cost Estimator tool (`/tools/cost-estimator.html`)
- **Inputs:** services needed (checkboxes) · number of users · number of modules to customise · number of integrations · migration (yes/no) · timeline
- **Output:** estimated range `[[$X–$Y]]` (use placeholder formula constants in JS, clearly commented)
- **Lead capture:** "Email me the detailed estimate" (name + email) → success state + "Book a call to confirm"

### 5.9 Resources (`/resources/`) + article template
- **Hub categories:** Zoho CRM Guides · Integrations · Comparisons · Extension Guides · News
- **Article template:** breadcrumb · H1 · author + date · table of contents · body · inline CTA box ("Stuck on setup? Book a free 15-min fix call") · related extensions · related articles · newsletter signup
- **Mock 1 article:** "How to Connect OneDrive to Zoho CRM (2026 Setup Guide)"

### 5.10 About (`/about/`)
- Story (Melbourne HQ + Chattogram engineering team) · numbers (`[[years]]`, `[[projects]]`, 500+ installs)
- Certifications and Zoho partner badge · team grid (photo placeholders, names `[[]]`) · offices · CTA

### 5.11 Contact (`/contact/`)
- H1 "Book a Free Zoho Consultation"
- **Left:** 2-step form → booking calendar after submit
- **Right:** phone `[[number]]` (tap-to-call), email, both offices with maps placeholder, "Reply within 1 business day", support portal link for existing clients
- Note: *"Selling services to us? Please email [[vendors@...]] instead."* (to cut down spam)

### 5.12 404 page
- Friendly message + search + links to Services, Extensions and Contact. **It must return a real 404**, not the homepage.

---

## 6. Lead capture & forms

### 2-step form (used in the hero, Contact, Health Check and pillar pages)
| Step | Fields | Button |
|---|---|---|
| **1** | First name · Work email · What do you need? (Implementation / Customisation & Development / Integration / Extension support / Partner – white-label / Other) | "Continue →" |
| **2** | Company · Do you use Zoho CRM? (Yes / No / Evaluating) · Team size · Timeline · Budget range (optional) · Message (optional) | "Book my free Health Check" |
| **After** | Success message + embedded booking calendar placeholder ("Pick a time that suits you") | — |

- **Hidden fields** (comment them in the HTML for the real build): `page_url`, `referrer`, `utm_source`, `utm_medium`, `utm_campaign`, `form_name`, `honeypot`
- No CAPTCHA in step 1. Use an invisible honeypot field instead.
- Show progress ("Step 1 of 2") and the privacy note under the button.

### Call-to-action rules
- A "Book" button in the sticky header on **every** page
- **At least one** call to action per section, and a final CTA band on every page
- Context-specific calls to action:
  - Extension pages → custom work
  - Articles → 15-min fix call
  - Partners → intro call
- **Button labels:** action + benefit ("Book my free Health Check"). Never "Submit" or "Read More"

### Chat
- Show a placeholder for the SalesIQ chat bubble in the bottom-right corner. It must not cover the sticky "Book" button on mobile. **Remove the separate WhatsApp bubble.**

---

## 7. SEO requirements (build into the mock)

| Page | `<title>` (≤ 60 chars) | Meta description (≤ 155 chars) |
|---|---|---|
| Home | Zoho CRM Consultant & Developer Australia \| Insta Web Works | Certified Zoho Partner in Melbourne. Zoho CRM customisation, integration & automation, plus 7+ Marketplace extensions. Book a free Health Check. |
| Services | Zoho CRM Services — Implementation, Customisation & Integration | Implement, customise, integrate and support Zoho CRM with a certified Australian Zoho partner. Fixed-price proposals. |
| Customise & Develop | Zoho CRM Customisation & Development \| IWW | Custom modules, Deluge, widgets and client portals for Zoho CRM, built by the team behind 7+ Marketplace extensions. |
| Extensions | Zoho CRM Extensions — WorkDrive, OneDrive, Dropbox & more | 10 Zoho CRM extensions for file storage, data quality and developers. 500+ installs, 5.0★ on Zoho Marketplace. |
| Partners | White-Label Zoho Development for Partners \| IWW | Extra Zoho developers for partners: widgets, extensions, Deluge and migrations under your brand. |
| Health Check | Free Zoho CRM Health Check \| Insta Web Works | A free 30-minute review of your Zoho CRM: automation gaps, data quality and integrations. No obligation. |

**On every page:**
- One H1 with the keyword
- A logical H2/H3 structure
- Descriptive link text, never "Read more"
- Descriptive `alt` text, never filenames
- Lowercase, hyphenated URLs with no typos
- A canonical tag
- Breadcrumbs

**Schema (JSON-LD):**
- `Organization` + `LocalBusiness` (home, contact)
- `Service` (pillar pages)
- `SoftwareApplication` with `offers` + `aggregateRating` (extension pages)
- `FAQPage`
- `Article`
- `BreadcrumbList`

**Files:**
- `robots.txt` (allow all, with the sitemap URL using the **same host** as the site)
- `sitemap.xml` (no thank-you pages, no duplicates)
- `llms.txt`: a plain-text summary of who IWW is, its services, extensions, locations and key URLs

**Future landing pages:** mock a template only, and list these in a comment:
- Zoho CRM Consultant Melbourne
- Zoho Partner Australia
- Zoho CRM Developer Australia
- Zoho CRM Widget Development
- Deluge Developer
- Zoho CRM + SharePoint Integration
- Zoho CRM vs HubSpot
- Zoho CRM Implementation Cost Australia

---

## 8. Performance & accessibility targets

| Metric | Today (mobile) | Target for the mock |
|---|---|---|
| PageSpeed Performance | 61 | **90+** |
| Largest Contentful Paint | 8.2 s | **< 2.5 s** |
| First Contentful Paint | 4.5 s | **< 1.8 s** |
| Accessibility | 97 | **100** |
| Best Practices / SEO | 92 / 92 | **100 / 100** |
| Agentic Browsing | 1/4 | **4/4** (valid `llms.txt`, clean structure) |

**How to hit them:**
- No render-blocking third-party CSS
- One icon set, as inline SVG
- 2 self-hosted fonts, preloaded
- Preload the hero image
- Set image dimensions
- JS under 30 KB
- Text contrast AA or better
- Visible focus states
- Form labels on every field
- Tap targets 44px or larger

---

## 9. Content rules

- **Write about outcomes, not tasks:** "Cut manual data entry" beats "Workflow configuration".
- **Australian spelling:** customise, optimise, organisation.
- **No duplicates:** each testimonial, stat and claim appears once per page.
- **Numbers are static text**, not animated counters.
- **Don't claim** "AI-Powered", awards or a partner tier that isn't confirmed.
- **Use placeholders** `[[ ]]` for: client metrics, prices, phone number, team names, years in business, number of projects, partner tier, response-time promise.
- **Keep these real facts:**
  - Certified Zoho Partner
  - 7+ extensions, 500+ installs, 5.0★
  - Melbourne address (12 Dimboola Rd, Broadmeadows VIC 3047)
  - Chattogram address (A K Tower, 3rd Floor, 599 Ramjoy Mahajon Lane, Khatungonj)
  - admin@instawebworks.com.au
  - Client names already shown publicly

---

## 10. Acceptance checklist (the mock is done when…)

**Structure**
- [ ] All pages in section 2's folder list exist and link to each other with no broken links
- [ ] The menu matches section 4, and every extension name follows "[Product] for Zoho CRM"
- [ ] There's no "Zoho Products" section and no "AI-Powered" claim (unless confirmed)

**Conversion**
- [ ] A "Book" button stays visible on every page (desktop and mobile)
- [ ] The 2-step form works (step switch + success state + booking placeholder) in the hero, Contact, Health Check and pillar pages
- [ ] Every section on the homepage ends with a call to action, and every page ends with a CTA band
- [ ] Extension pages include the custom-work banner
- [ ] The cost estimator calculates a range and shows the email-capture success state

**Trust**
- [ ] The proof bar shows real static numbers, with no "0+" anywhere
- [ ] No duplicated testimonials, no filename alt text, no "[Embed …]" text left in
- [ ] All unconfirmed content is highlighted as `[[placeholder]]`

**Quality**
- [ ] Only the design-system tokens are used (no stray colours or fonts)
- [ ] Works at 360 / 768 / 1024 / 1440 px with no horizontal scroll
- [ ] PageSpeed (mobile): Performance ≥ 90, Accessibility 100, SEO 100
- [ ] Each page has a unique title, meta description and one H1, plus schema, sitemap, robots and `llms.txt`
- [ ] `/404.html` exists, and the real build returns HTTP 404

---

## 11. Open items to confirm before the real build
1. Is the Zoho CRM data used in the lead review IWW's real sales CRM, or a dev/test account?
2. Partner tier, awards and the response-time promise
3. Pricing: hourly rate, "projects from", support plan prices, extension price tiers
4. Case study metrics for Furlong Painting, BERI and Study Village (written client approval needed)
5. Whether IWW offers AI, MCP or Catalyst services (yes → keep homepage section 11)
6. Phone number, team photos and names, and the consultant shown on the Health Check page
7. Final platform: stay on WordPress (lightweight theme, no Elementor add-on stack) or move to a static or headless build
