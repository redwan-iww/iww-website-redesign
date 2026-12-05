# IWW Mock Site — Section-by-Section Instructions

## How to use this document

**The new site does not have to follow the old site's structure or layout, but it must follow the IWW brand colours and style** (see *Brand* in section 1). The designer is free to choose:
- the layout, grid, imagery, animation style and component designs, **within the brand palette, typography and shape rules**
- the order of sections (except where marked **🔒 Fixed position**)
- whether to **merge** sections (e.g. proof + logos in one band) or **split** them, as long as every *Required* job is still done
- new section ideas that serve the page's goal better

**What is fixed:** each page has a **goal**, and each section has a **job** and **must-include content**. The design passes if every *Required* section's job is done and the rules in section 1 are met. *How* it looks is up to the designer.

The **old site is a content library, not a template.** For each section, the "From old site" line says what can be reused:

| Tag | Meaning |
|---|---|
| ♻️ **Reuse** | The content is good. Use it (restyle freely) |
| ✏️ **Rewrite** | The idea is right, but the copy, assets or structure must be redone |
| 🗑️ **Drop** | Don't carry it over |
| 🆕 **New** | Nothing usable exists. Create it (use `[[placeholders]]` for unconfirmed facts) |

**Priority of each section:**
- **Required:** must exist on the page
- **Recommended:** include unless the design has a better way to do the job
- **Optional:** the designer's call

Use this document together with [08-mock-site-build-instructions.md](08-mock-site-build-instructions.md) for the sitemap, form fields, SEO, performance targets and the **brand colour, type and shape tokens (section 3). Those tokens are mandatory.**

---

## 1. Site-wide rules (apply to any design)

| Rule | Requirement |
|---|---|
| **Brand** | Use only the brand palette from the logo and live site: **indigo `#383B98`**, **coral `#F15A5A`** (CTAs), **amber `#FDBD5C`** (hover and accents), **navy gradient `#2C3197 → #060611`** (dark sections), ink `#060611`, grey `#656565`, and white/`#FAFAFA` surfaces. **Poppins only**, UPPERCASE buttons, 16px card radius. Use the three-triangle logo motif as an accent. No Elementor default colours |
| **One goal per page** | Every page has one primary action (usually *Book a free Health Check or consultation*). Everything else is secondary |
| **Always-available CTA** | A "Book a consultation" action is reachable at all times (sticky header, floating button, or similar, as the design prefers) |
| **CTA rhythm** | The visitor is never more than about one screen away from a call to action. Every page ends with a closing CTA |
| **Proof near asks** | Some proof (rating, installs, a logo or a quote) appears close to each main CTA |
| **No fake or broken signals** | No animated counters that can show "0". No duplicated testimonials. No filename-style labels. No draft text such as "[Embed …]". No `#` links |
| **Honest claims** | No "AI-Powered", awards or partner tier unless confirmed. Unconfirmed facts are shown as `[[placeholders]]` |
| **Naming** | Extensions are always "[Product] for Zoho CRM", with consistent capitalisation |
| **Accessibility** | WCAG AA contrast, visible focus states, labelled form fields, tap targets of 44px or more |
| **Performance** | At most 2 font families, one icon set, no heavy page-builder add-ons. Target PageSpeed mobile 90+ and LCP under 2.5 s |
| **Responsive** | Works from 360px wide with no horizontal scroll |
| **Global chrome** | The header gives access to: Services · Extensions · Industries · Case Studies · Resources · About · Book. The footer gives access to all services, all extensions, company pages, both offices, a phone number `[[ ]]`, email and the legal links. Any layout is fine |
| **Chat** | One chat entry point (SalesIQ). It must not cover the main CTA on mobile |

---

## 2. Homepage

**Page goal:** a visitor understands within 5 seconds what IWW does and for whom, believes we're credible, and books a Health Check. Extension users find their way to extensions and see that we do custom work.

| # | Section (job) | Priority | Must include | From old site | Don'ts | Flexibility |
|---|---|---|---|---|---|---|
| H1 | **Value proposition & first ask**: say who we help, what result they get, and offer the first step | Required · 🔒 Top of page | One-line outcome headline · supporting line naming Zoho CRM + Certified Partner + Melbourne · primary CTA to Book a Health Check (form step 1 *or* a button that opens it) · secondary path to Extensions · a reassurance line (free, no obligation, reply time `[[ ]]`) | ✏️ Rewrite. ♻️ Keep the phrase *"real engineering, not templates"*. 🗑️ Drop the "AI-Powered" tag | No stock "handshake" imagery. No carousel/slider hero | Form can be inline, in a modal or on a separate page. Visual could be a product UI, an illustration or a photo |
| H2 | **Instant credibility**: prove we're legitimate | Required · within the first screen or right after it | Certified Zoho Partner · 7+ extensions · 500+ installs · 5.0★ Marketplace (static text) · 3–5 client logos | ♻️ Reuse the facts and client logos (Furlong Painting, Citysight Australia, BERI, Apollo International, Study Village). ✏️ Rewrite the messy badge cluster and alt text | No counters. Don't mix "6+" and "7+" | Can be one band, part of the hero, or a logo marquee |
| H3 | **Problems we solve**: help visitors recognise their own situation | Recommended | 3–5 specific pains (CRM doesn't fit the process · scattered files/data · manual work · messy data · no in-house Zoho developer) → a CTA | 🆕 New | No jargon-only headings | Cards, a list, tabs, before/after, or a quiz-style "Which describes you?" |
| H4 | **What we do**: show the offer clearly | Required | The 4 service areas (Implement & Migrate · Customise & Develop · Integrate & Automate · Support & Training), each with an outcome + link to its page | ✏️ Rewrite. 🗑️ Drop the 12 equal service cards and their one-liners | Don't list 12 services at equal weight | Any layout. Can be combined with H3 ("problem → service") |
| H5 | **Our products**: show extensions as proof of engineering, and route extension users | Required | At least 3 extensions with benefit, price, rating and link · "All extensions" link · a line offering custom work ("We built them, so we can build for you") | ♻️ Reuse the extension names, logos and the WorkDrive description. 🗑️ Drop the bare logo grid with filename labels | Don't show "Coming soon" items as featured | Carousel, grid, tabs by category, or an interactive selector |
| H6 | **Proof of results**: show outcomes, not claims | Required | 2–3 case study teasers with a measurable result `[[metric]]` and the client name | 🆕 New (no case studies exist) | No results without a source. Use placeholders until approved | Cards, a featured story, or a stat-led layout |
| H7 | **Why IWW**: differentiate from other Zoho partners | Recommended | Engineering, not templates · proven Marketplace products · Australian accountability with an in-house engineering team · we also build for Zoho partners | ✏️ Rewrite the "At a Glance" intro. 🗑️ Drop the "0+" counters | No generic "Tailored solutions / Collaborative approach" bullets | Can merge with H2 or H4 |
| H8 | **How it works**: reduce uncertainty about engaging | Recommended | 3–4 concrete steps starting with the free Health Check, with time frames `[[ ]]` | ✏️ Rewrite. 🗑️ Drop the "Discover / Strategize / Implement" copy and images | No long paragraphs | Timeline, numbered steps, or an accordion |
| H9 | **Partner offer**: speak to Zoho partners | Recommended | One clear message + CTA to the Partners page | 🆕 New. The old line "Trusted by … Zoho Partners worldwide" hints at it | — | A slim band is enough |
| H10 | **Social proof**: let clients speak | Required | 2–3 **unique** testimonials with name, role and company (photo `[[ ]]`) | ♻️ Reuse the Furlong Painting and Dr. Arif Jubaer (BERI) quotes, each **once**. ✏️ Ask clients for quotes that include a result | No duplicate quotes | Slider, grid, or quotes woven into other sections |
| H11 | **Expertise content**: show depth, support SEO | Optional | 3 recent resources across topics (consulting, comparison, extension guide) | ♻️ Reuse the existing blog posts. ✏️ Use descriptive link text instead of "Read More" | Not all extension how-tos | — |
| H12 | **Objection handling** | Recommended | 4–6 FAQs (cost, timeline, location and time zone, fixing another partner's work, support) | 🆕 New | — | Accordion or two-column list |
| H13 | **Closing ask** | Required · 🔒 Last before footer | A strong CTA to Book a Health Check + reassurance | 🆕 New | — | Any style |
| — | **Zoho products catalogue** | 🗑️ Not included | — | 🗑️ Drop the "Core Zoho Applications" section | Don't promote Zoho's products as if we were a reseller | Mention Zoho One apps in one line on a service page if needed |

---

## 3. Services: hub page

**Page goal:** visitors find the service that matches their need and enquire.

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| S1 | **Intro & ask** | Required · 🔒 Top | H1 "Zoho CRM Services in Australia" (or similar, keyword-led) · one outcome line · CTA | ✏️ Rewrite the old hero ("Transforming Businesses with Zoho" duplicates the About page) | Free layout |
| S2 | **Service areas**: help visitors self-select | Required | 4 service areas + Partners, each linking to its page, each with "who it's for" | ✏️ Rewrite. The old 12 services become capabilities inside the 4 areas. 🗑️ Drop the wrong and reused icons and the typo link | Cards, tabs, a selector ("I need to…"), or a comparison |
| S3 | **Why us + proof** | Required | Specific proof (installs, rating, team, approach), 1 case study or quote | ✏️ Rewrite the old "Why Choose Insta Web Works?" bullets with specifics | Can merge with S2 |
| S4 | **Pricing signal** | Recommended | "Projects from `[[$X]]`" or engagement models (fixed price, hourly, retainer) | 🆕 New | Table, cards, or one line |
| S5 | **FAQ + closing ask** | Required | 3–5 Qs + CTA | 🆕 New | — |

## 4. Service pillar pages (×4)

**Page goal:** convince a visitor with this specific need, then get the enquiry.

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| P1 | **Intro & ask** | Required · 🔒 Top | Keyword-led H1 · outcome line · CTA · a trust cue | 🆕 New | Free |
| P2 | **Who it's for / problems** | Required | 3–5 situations this service fixes | 🆕 New | Free |
| P3 | **What's included** | Required | The capabilities, taken from the old 12 services (see the mapping in the build instructions, 5.2) | ✏️ Rewrite the old one-line service descriptions into specifics | List, icons, tabs |
| P4 | **Example / proof** | Required | 1 case study or project example + a testimonial | 🆕 New | Free |
| P5 | **Process & timeline** | Recommended | Steps + typical duration `[[ ]]` | 🆕 New | Free |
| P6 | **Pricing signal** | Recommended | "From `[[$X]]`" or "Fixed quote after a free call" | 🆕 New | Free |
| P7 | **Related extensions / tools** | Optional | Relevant extensions (e.g. integration → storage extensions) | ♻️ Reuse extension info | Free |
| P8 | **FAQ + closing ask** | Required | 4–5 Qs + CTA | 🆕 New | — |

---

## 5. Extensions: hub page

**Page goal:** visitors find the right extension and install or trial it. Those who need more are routed to custom work.

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| X1 | **Intro + proof** | Required · 🔒 Top | H1 · 7+ extensions / 500+ installs / 5.0★ | ♻️ Reuse the facts | Free |
| X2 | **Browse all extensions** | Required | All 10, grouped (File Storage · Data Tools · Developer & Partner Tools), each with benefit, price and rating. Mark Easy MySQL Sync as "coming soon" with a notify option | ♻️ Reuse names and logos. ✏️ Rewrite the benefit lines and fix the naming | Grid, filters, tabs, or search |
| X3 | **Help me choose** | Recommended | A comparison or selector for WorkDrive vs SharePoint vs OneDrive vs Dropbox | 🆕 New | Table, quiz, or decision tree |
| X4 | **Custom work offer** | Required | "Need something custom? We built these." → consultation | 🆕 New | Banner or card |

## 6. Extension detail pages (template: WorkDrive for Zoho CRM)

**Page goal:** start a trial or install. Secondary: book custom work.
*The old WorkDrive page has the strongest content on the site. Reuse most of it, in any new design.*

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| D1 | **Intro & install ask** | Required · 🔒 Top | H1 benefit headline · rating + installs · **Install/Start free trial** (Marketplace) · Documentation link | ♻️ Reuse "Automate File Management with WorkDrive Zoho CRM Integration" and the trial and docs links. ✏️ Fix the image alt | Free |
| D2 | **Problem → solution** | Required | User struggles vs how the extension fixes them | ♻️ **Reuse** "Common Document Problems — And How We Fix Them" (the best section on the site). ✏️ Qualify "unlimited storage" | Two columns, toggle, or a list |
| D3 | **See it in action** | Required | Demo video or screenshots | ✏️ Rewrite. The old "See How It Looks" section is **empty**. Never leave an empty section | Video, carousel, or GIFs |
| D4 | **Key features** | Required | 4–6 specific features with benefits | ✏️ Rewrite. Merge the 6 old feature blocks, remove the 2 word-for-word duplicates and vague items ("Intuitive Design", "High Performance"), and fix the alt text | Alternating rows, grid, or tabs |
| D5 | **Pricing** | Required | Plans ($10/mo, $100/yr `[[confirm]]`), savings shown as text, trial CTA | ♻️ Reuse the prices. ✏️ Rebuild the toggle (old one linked to `#`) and drop the discount image | Free |
| D6 | **Reviews** | Required | 3–4 Marketplace reviews with stars + link to all | ♻️ Reuse the real reviews | Free |
| D7 | **FAQ** | Recommended | 5–6 Qs incl. security, cancellation and supported editions | ♻️ Reuse the useful Qs. 🗑️ Drop the "Can I get support?" filler | Accordion |
| D8 | **Custom work offer** | Required | "We built it, so we can extend it." → consultation | 🆕 New | Banner |
| D9 | **Closing ask + related** | Required | Trial CTA with one confirmed install number · 2–3 related extensions | ✏️ Rewrite. The old "Join 1.4k+ teams" conflicts with 500+ | Free |

---

## 7. About page

**Page goal:** build trust in the people and the company, then lead to a consultation.

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| A1 | **Who we are** | Required · 🔒 Top | H1 · short story: Melbourne HQ + Chattogram engineering team, founded `[[year]]`, "engineering, not templates" | ✏️ Rewrite. The old intro duplicates the Services heading | Free |
| A2 | **What we focus on & believe** | Recommended | Focus areas + values, concise | ✏️ Rewrite the old "Our Focus" / "Our Values" paragraphs into short points. 🗑️ Drop the favicon images | Free |
| A3 | **Numbers & credentials** | Required | Partner badge, certifications, static stats `[[ ]]` | 🆕 New | Free |
| A4 | **The team** | Required | People with photos, names and roles `[[ ]]` | 🆕 New | Grid, carousel, or a featured leaders section |
| A5 | **Offices** | Recommended | Melbourne + Chattogram | ♻️ Reuse the addresses (fix the typos) | Free |
| A6 | **Closing ask** | Required | CTA | 🆕 New | — |

## 8. Contact / Book page

**Page goal:** turn intent into a booked call with as little friction as possible.

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| C1 | **Ask** | Required · 🔒 Top | H1 "Book a Free Zoho Consultation" (or similar) + reply-time promise `[[ ]]` | ✏️ Rewrite "We're here to assist you" | Free |
| C2 | **Lead form → booking** | Required | 2-step form (3 fields first), then an embedded booking calendar. Hidden source and UTM fields. Honeypot spam protection | 🗑️ Drop the ~12-field embedded form with CAPTCHA and its fixed-height iframe | Inline, multi-step, or conversational |
| C3 | **Other ways to reach us** | Required | Phone `[[ ]]`, email, both offices, hours (AEST), support portal for existing clients | ♻️ Reuse the addresses and email | Free |
| C4 | **What happens next** | Recommended | 3 steps + consultant photo and name `[[ ]]` | 🆕 New | Free |
| C5 | **Vendor note** | Optional | "Selling services? Email `[[vendors@]]`" (to reduce spam) | 🆕 New | Small text |

---

## 9. Resource / article template

**Page goal:** answer the question fully, then offer help (call or extension).
*The old OneDrive guide is well structured. Reuse its content in the new design.*

| # | Section (job) | Priority | Must include | From old site | Flexibility |
|---|---|---|---|---|---|
| R1 | **Title & quick answer** | Required · 🔒 Top | H1 · author, date, read time · 2–3 line summary answer | ♻️ Reuse the H1 and intro summary | Free |
| R2 | **Navigation** | Recommended (long posts) | Table of contents with labels that match the headings | ♻️ Reuse. ✏️ Fix the mismatched labels | Sticky, collapsible, or inline |
| R3 | **Body** | Required | Steps, tips, troubleshooting, best practices | ♻️ Reuse the content. ✏️ Use one product name ("OneDrive for Zoho CRM", not "Easy OneDrive…"). 🗑️ Remove "[Embed 5-minute setup video here]" | Free |
| R4 | **FAQ** | Recommended | Qs with FAQ schema | ♻️ Reuse the 8 Qs | Accordion |
| R5 | **Help offer** | Required | "Book a free 15-min setup call" + trial/install | ✏️ Rewrite the old "Need Help With Setup?" (its button didn't match) | Inline box and/or the end of the article |
| R6 | **Related** | Recommended | 2–3 related extensions (correct links) + 3 related articles | ✏️ Fix the broken `/work-drive-for-zoho-crm/` link. Include OneDrive itself | Free |
| R7 | **Newsletter** | Optional | Email signup | 🆕 New | Free |

---

## 10. New pages: required sections (any design)

| Page | Goal | Required section jobs | Optional |
|---|---|---|---|
| **Free Health Check** (landing) | Book the Health Check | Offer & ask (top) · What you get · Who it's for · What happens next · Form → booking · One proof element | FAQ, consultant intro. Keep navigation minimal |
| **For Zoho Partners** | Partner intro call | Offer & ask · What we build for partners · How engagement works (NDA, white-label, rates `[[ ]]`) · Partner tools (Store Tracker, Deluge Code Backup) · Closing ask | Partner testimonials |
| **Case studies hub** | Prove results, lead to an enquiry | Intro · Browsable stories (by industry/service) · Closing ask | Filters |
| **Case study story** | Prove one result | Client & context · Challenge · Solution (tech used) · Results `[[metrics]]` · Quote · Closing ask | Screenshots |
| **Industry page** (e.g. Trades) | Make visitors feel understood | Intro & ask · Industry pains · How we set up Zoho for them · Proof (case study) · Recommended extensions · Closing ask | FAQ |
| **Cost Estimator** | Capture leads with value | Inputs · Live estimate range `[[formula]]` · Email capture · Book-a-call ask | Explanation of the factors |
| **404** | Recover lost visitors | Friendly message · Search or key links · Book CTA | — |

---

## 11. Old-site content library: quick reference

| Old content | Decision | Where it goes in the new site |
|---|---|---|
| "Real engineering, not templates" | ♻️ Reuse | Homepage value proposition |
| Certified Partner, 7+ extensions, 500+ installs, 5.0★ | ♻️ Reuse (fix the 6+/7+/1.4k+ conflicts) | Proof everywhere |
| Client logos | ♻️ Reuse | Homepage, Services |
| Furlong and BERI testimonials | ♻️ Reuse once each | Homepage, case studies |
| 12 service names | ✏️ Rewrite into 4 service areas | Services hub and pillar pages |
| "Why Choose Insta Web Works?" bullets | ✏️ Rewrite with specifics | Services / Why IWW |
| Work process (Discover/Strategize/Implement) | 🗑️ Drop the copy, keep the idea | "How it works" |
| "0+" counters | 🗑️ Drop | — |
| "AI-Powered" tag | 🗑️ Drop (unless confirmed) | — |
| Core Zoho Applications + Zoho Products page (30 apps) | 🗑️ Drop | One line on the Integrate service page. Redirect the old URLs |
| Extension names, logos, WorkDrive copy, problem/solution lists, pricing, reviews, FAQs | ♻️ Reuse (fix duplicates, alt text and naming) | Extensions hub and detail pages |
| About focus and values text | ✏️ Rewrite shorter | About |
| Contact form (~12 fields) | 🗑️ Drop | Replaced by the 2-step form + booking |
| Office addresses, email | ♻️ Reuse (fix typos) | Footer, Contact, About |
| Blog articles | ♻️ Reuse (remove draft text, fix links) | Resources |

---

## 12. Design acceptance (layout-independent)

A design passes if:
- [ ] Every **Required** section job exists on each page (merged or split is fine)
- [ ] 🔒 Fixed-position sections are in place (intro and ask at the top, closing ask at the end)
- [ ] Each page has one clear primary action, reachable at all times
- [ ] Proof appears near every main ask
- [ ] No 🗑️ dropped content appears
- [ ] All `[[placeholders]]` are visible and unconfirmed facts aren't presented as real
- [ ] The site-wide rules in section 1 are met (accessibility, performance, naming, no fake signals)
