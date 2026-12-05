# Customer Experience (UX/UI) Review — Insta Web Works

*Reviewed November 2026 from the live homepage, Contact page, menu structure, page code (WordPress 6.8 + Elementor 3.33), the site's design settings and the embedded Zoho contact form.*

> **PageSpeed Insights (mobile) results were added on 28 Nov 2026** (see section 2). A real-phone visual test has not been done yet. Items marked **[Verify]** still need a manual check.

---

## 1. Can customers easily find what they are looking for?
**Only if they're looking for an extension.** Everyone else has to scroll through a long page.

- **Extension users: easy.** The menu lists 5 extensions directly under "Zoho Extensions".
- **Businesses wanting consulting or development: hard.**
  - "Services" is a single item with no dropdown. Visitors can't jump to Integration, Customisation or Widget Development.
  - The homepage shows 12 service cards, 10 extensions, 9 Zoho products, a 3-step process, stats, testimonials and blog posts. That's about 8 long sections before the footer.
  - There are no case studies, industry pages, pricing or FAQ to find at all.
  - There's **no search** on the site.
- **Existing clients needing help:** "Support" is only a small footer link.
- **Zoho partners:** nothing speaks to them, so they can't see how to work with us.

## 2. Is the website mobile-friendly?
**The layout works on mobile, but the page loads slowly on phones.** Google PageSpeed Insights, mobile, homepage, 28 Nov 2026:

| Score | Result | |
|---|---|---|
| **Performance** | **61** | 🟠 Needs improvement |
| Accessibility | 97 | 🟢 |
| Best Practices | 92 | 🟢 |
| SEO | 92 | 🟢 |
| Agentic Browsing (AI agents) | **1 / 4** | 🔴 |

| Speed metric | Result | Google target | Status |
|---|---|---|---|
| First Contentful Paint | **4.5 s** | under 1.8 s | 🔴 Slow |
| **Largest Contentful Paint** | **8.2 s** | under 2.5 s | 🔴 **Very slow**: the main hero content takes 8 seconds to appear |
| Speed Index | **6.6 s** | under 3.4 s | 🔴 Slow |
| Total Blocking Time | 10 ms | under 200 ms | 🟢 Good |
| Cumulative Layout Shift | 0.003 | under 0.1 | 🟢 Good (the layout doesn't jump) |

The real-user data (Chrome UX Report) shows **"No Data"**, which means the site has too little traffic for Google to report field data.

**What PageSpeed says is slowing it down:**
- **Render-blocking CSS and JS:** an estimated **4.76 s** could be saved. This is the biggest single problem, caused by the ~40 stylesheets and 34 scripts.
- **Unused CSS: 223 KiB** and **unused JavaScript: 240 KiB**. This comes from the 5 page-builder add-ons and 4 icon libraries.
- Font display: ~320 ms (3 fonts load before the text shows).
- Cache lifetimes could be longer (61 KiB), plus JS minification (19 KiB).
- The main hero image or text isn't found early (LCP request discovery), and the chain of files the page depends on is long.
- More than 4 `preconnect` hints are set (PageSpeed says to use at most 4).
- Images have no width and height set, some images are served at low resolution, and there are 3 long main-thread tasks.

**Other flags:**
- **Accessibility (97):** background and text colours don't have enough contrast (this confirms the grey-text issue in section 6). Some ARIA roles are used incorrectly, and identical links point to different places.
- **Best Practices (92):** errors appear in the browser console, and some images are served at low resolution. Security headers (CSP, HSTS, COOP, XFO) are missing.
- **SEO (92):** links don't have descriptive text, e.g. "Read More" and "Learn more".
- **Agentic Browsing (1/4):** the page structure isn't well-formed for AI agents, `llms.txt` doesn't follow the recommendations (it currently serves the homepage), and the agent discovery manifest is invalid. This matches the AI-visibility gap in the SEO review.

✅ **Good:**
- The responsive viewport tag is set.
- The Elementor theme is responsive.
- Images use lazy loading (53 of 58).
- The layout is stable (CLS 0.003).

⚠️ **Concerns found in the page code:**
- **Heavy page:**
  - The homepage loads **~40 stylesheets** and **34 scripts**.
  - It uses **5 different Elementor add-on plugins** (Essential Addons, ElementsKit, Jeg Kit, Addon Elements, JetSticky) and **4 icon-font libraries** (Font Awesome, eicons, ekiticons, jkiticon).
  - PageSpeed confirms this is the main cause of the slow load.
- **The contact form is an embedded iframe with a fixed 760px height.** On small screens this often produces a scroll box inside the page, cut-off fields, or extra white space.
- **Long sections of cards** (12 services, 10 extensions, 9 products) become very long stacks on a phone.
- **Animated stat counters show "0+"** if the JavaScript is slow or doesn't run, which is more likely on mobile.
- **A chat widget (Zoho SalesIQ) plus a WhatsApp link** can cover content and buttons on small screens. **[Verify]**
- **No tap-to-call:** there's no phone number anywhere on the Home or Contact page.

## 3. Is the navigation structure logical?
**Partly.** The current menu is Services · Zoho Extensions (5 sub-items) · Zoho Products · About Us · Contact Us.

**Problems:**
- **It doesn't reflect what we sell.** Extensions get 5 dropdown links while consulting, our main revenue, gets one flat link.
- **"Zoho Products" is confusing.** It makes us look like a reseller and sends visitors to Zoho's products instead of our services.
- **Inconsistent naming:** "SharePoint Zoho CRM Integration", "DropBox for Zoho CRM", "OneDrive for ZOHO CRM", "Google Address Toolkit for Zoho". The capitalisation and pattern change from item to item.
- **The menu lists 5 extensions, but the homepage shows 10.** De-Duplicate, Deluge Code Backup, Easy Email, Store Tracker and MySQL Sync are missing from the menu.
- **There's no "Book a Consultation" button** in the menu.
- **Missing sections:** Case Studies, Industries, Partners, Resources/Blog. The blog isn't in the main menu at all.

**Suggested menu:**
> **Services ▾** (Implement · Customise & Develop · Integrate & Automate · Support & Training) · **Extensions ▾** (all, grouped by File Storage / Data Tools / Partner Tools) · **Industries ▾** · **Case Studies** · **Resources** · **About** · **[Book a Free Consultation]** button

## 4. Are there unnecessary steps in the customer journey?
**Yes:**
- **The main button may go to the wrong place.** In the page code, the hero's "Get a Free Zoho Consultation" button appears to link to **`instawebworks.zohobookings.com/#/extensions`**, the *extensions* booking page, not a consulting one. A consulting lead might land somewhere that doesn't match what they asked for. **[Verify by clicking]**
- **Visitors leave the site to book.** Zoho Bookings opens in a new tab on a different domain, so there's an extra step and less trust.
- **Several ways to make contact, none of them clear:** hero button → Bookings, menu → Contact page → a long embedded form, a chat widget, and WhatsApp. Visitors have to choose, and some won't.
- **Service cards are dead ends.** There's no "Learn more" or call to action on each one. The Automation card links to a broken page (`/zoho-crm-automaiton/`), which just reloads the homepage.
- **Extension journey:** visitors click into an extension page and then have to find the Marketplace install link themselves. Some menu links go to `#`, so they lead nowhere.
- **No path from extensions to consulting.** Extension users never see an offer for custom work.

## 5. Is the contact process simple?
**No, it's longer than it needs to be.**
- The Contact page embeds a **Zoho Form with about 12 fields**: around 8 text fields plus email, phone, a message box, a **date and time picker** and a **CAPTCHA**. That's a lot to ask before a first conversation.
- The form page is very thin. There's no reassurance such as "We reply within 1 business day", what happens next, or who you'll speak to.
- The form code included the text "Submission Not Allowed". *Update: CRM data shows form leads still arriving as of 27 Nov 2026, so the form works. Most submissions are spam, though.*
- **No phone number** on the site, and **only one email address** (admin@…).
- **The booking calendar is on a separate site**, and the Contact page uses a different tool from the hero button.

**Recommended approach:**
1. A **2-step form**: name and email first, then company, need and budget.
2. Show the booking calendar **on our own page** after the form is submitted.
3. Add a visible phone number, a response-time promise, and a photo and name of the consultant.

## 6. Are the fonts, colors and layouts consistent?
**No, the design settings are messy, which produces small inconsistencies across pages.**

**Fonts:**
- **Three typefaces are loaded:** Poppins (used ~108 times), Inter and Outfit.
- One heading font and one body font is enough. Inter and Outfit are barely used but still slow the page down.

**Colours:**
- **42 different hex colours** are used in the page styles.
- The site's global palette still has **Elementor's default placeholder colours** (light blue `#6EC1E4`, green `#61CE70`, grey `#7A7A7A`) as its "primary", "accent" and "text" colours.
- Two near-identical blues (`#383B98` and `#3C4099`) and two reds (`#CE3F2F` and `#FC5454`) sit alongside them.
- The default text grey `#7A7A7A` on white is **low contrast** and fails accessibility guidelines for body text.

**Layout:**
- **Several page-builder add-ons** each bring their own card, button and spacing styles.
- **Mismatched icons**, e.g. a "Web Design" icon on the Zoho Consulting card, and services icons reused across different services.
- **Repeated testimonial cards** (the same two quotes appear twice).
- **Image labels showing as text** ("extension_img_1", "zoho authorized partner img").

**Fix:** set up a small design system before rebuilding:
- 1–2 fonts
- A brand palette of 1 primary colour, 1 accent, 2–3 neutrals and status colours
- One button style, one card style, and a spacing scale
- Lock these into Elementor's global settings, or the new build's theme

## 7. What might cause visitors to leave without taking action?
| Reason | Why it drives visitors away |
|---|---|
| **No clear next step** | Only one call to action in the hero, and it may point to the extensions booking page |
| **Too much, too generic** | 12 equal services plus a list of Zoho products. Visitors can't see what we're best at or whether we fit their business |
| **No proof** | No case studies or measured results, and the stats read "0+" |
| **Trust breakers** | Duplicate testimonials, filename text, a broken service link, mismatched icons |
| **Slow mobile loading** | The hero takes **8.2 s** to appear on mobile (Performance score 61). Many visitors give up after 3 s |
| **Long contact form** | About 12 fields, a date picker and a CAPTCHA before any conversation |
| **Leaving our site to book** | The booking calendar opens on a different domain in a new tab |
| **No pricing signals** | Visitors can't tell if we're affordable, so they leave to compare |
| **No reassurance** | No response time, no team faces, no phone number |
| **Possible form problem** | "Submission Not Allowed" found in the form code **[Verify]** |
| **Pop-ups and chat** | The SalesIQ widget plus WhatsApp may cover content on mobile |

---

## Priority fixes
| Priority | Action |
|---|---|
| 🔴 Now | Check where the hero call to action goes. *(Update: CRM data shows contact-form leads still arriving as of 27 Nov 2026, so the form submits. Most submissions are spam; see the lead-generation review.)* |
| 🔴 Now | Fix the `/zoho-crm-automaiton/` link, the `#` links, the "0+" counters and the duplicate testimonials |
| 🔴 Now | Speed up mobile (LCP 8.2 s → under 2.5 s): remove unused add-on plugins and icon libraries, defer non-critical CSS and JS, preload the hero image and font, cut fonts to 1–2, and set image sizes. Use a caching and optimisation plugin (e.g. WP Rocket or LiteSpeed Cache) in the meantime |
| 🔴 Now | Record the baseline (Performance 61, A11y 97, BP 92, SEO 92, Agentic 1/4) and do a real-phone test |
| 🟠 Redesign | Target Performance 90+ on mobile, LCP under 2.5 s, and a proper `llms.txt`. Fix contrast and add descriptive link text |
| 🟠 Redesign | New menu with a Services dropdown, all extensions grouped, Industries, Case Studies and a "Book a Consultation" button |
| 🟠 Redesign | A 2-step form on our own page, an embedded booking calendar, a phone number and a response-time promise |
| 🟠 Redesign | A design system: 1–2 fonts, a brand palette (replacing the Elementor defaults), one button and card style, accessible contrast |
| 🟠 Redesign | Reduce plugins: one Elementor add-on pack and one icon set, or move to a lighter build |
| 🟢 Then | A call to action on every service card and extension page, and a "Need custom work?" banner on extension pages |
| 🟢 Then | Track scroll depth, clicks and form drop-off (Zoho PageSense, Microsoft Clarity or Hotjar) to confirm where visitors leave |
