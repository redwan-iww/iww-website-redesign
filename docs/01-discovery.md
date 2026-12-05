# IWW Website Redesign — Discovery Answers & Direction

## Context
Insta Web Works (IWW) is redesigning its website. The inputs are the current IWW homepage copy, the Zenatta Consulting homepage as a benchmark competitor, and 7 discovery questions. Note: the third paste ("customerization") is an identical copy of Zenatta, so a second benchmark may be missing. The repo `iww-website-redesign` is empty. This plan drafts answers to the discovery questions, using only what the page copy shows, so stakeholders can confirm or correct them before any design or build work starts.

---

## 1. What is the primary goal of our website?
**Draft:** Generate qualified leads for Zoho CRM consulting and custom development. A secondary goal is to drive installs of IWW's Zoho Marketplace extensions.
- Today the site tries to do three jobs equally (consulting, extensions, Zoho product reseller) and none of them leads.
- Zenatta has one clear goal: book a consultation. A 2-step form sits in the hero and a "Book a Meeting" button stays in the header.

## 2. Who are our target customers?
**Draft (inferred):**
1. **SMBs (10–200 staff) already on Zoho CRM** who have outgrown the standard setup. Examples: Furlong Painting (trades), BERI, Study Village (education), Apollo International.
2. **Zoho Partners and agencies.** "Trusted by Zoho Partners worldwide", Store Tracker ("Only for Zoho Partners") and Deluge Code Backup all point to a white-label or dev-partner audience.
3. **Microsoft 365 / Google / Dropbox shops using Zoho CRM**, who find IWW through extension searches.
- Geography: Australia (HQ, Melbourne) and global, with delivery from Bangladesh.

## 3. What problems do we solve?
- Zoho CRM doesn't fit the business out of the box. We fix that with customization, Deluge, widgets and client portals.
- Data is split across tools. We integrate CRM with WorkDrive, SharePoint, OneDrive, Dropbox, Google Maps, email and MySQL.
- Teams lose time to manual work and bottlenecks. Automation fixes this, and the Furlong testimonial says so directly.
- Duplicate or dirty data, and the risk of losing Deluge code. The De-Duplicate and Code Backup extensions solve these.
- Partners lack in-house engineering capacity. IWW acts as their dev bench.

## 4. What makes us different from competitors?
**Real differentiators (currently under-sold):**
- **Engineering-first.** "Real engineering, not templates." IWW builds products, not just configurations.
- **7+ published Marketplace extensions, 500+ installs, 5.0 rating.** This is proof of product quality. Zenatta has a marketplace section but doesn't lead with it.
- **Cost-efficient delivery.** An AU headquarters plus a Bangladesh engineering team gives AU-standard accountability at offshore rates. This isn't stated anywhere today.
- **Partner-to-partner services.** A niche Zenatta doesn't target.

**Gaps vs Zenatta:**
- No headline credential. Zenatta has "USA Partner of the Year ×2", "Premium Partner" and "1,000+ implementations".
- No case studies, no industry pages, no pricing signals.
- No AI/MCP story. Zenatta leads with Claude/ChatGPT, MCP and Catalyst. The IWW hero says "AI-Powered" but nothing backs it up.
- The stat counters show "0+" (an animation bug that reads as zero). Testimonials repeat, and two of them share the same text.

## 5. Which services/products generate the most revenue?
**Unknown from public content. Must come from IWW's internal data (e.g. Zoho Books/CRM).** Working hypothesis to validate:
1. Custom development, customization and integration projects (the largest ticket size)
2. Support & maintenance retainers (recurring)
3. Extension subscriptions (scalable, lower per-unit value; WorkDrive, OneDrive and Dropbox are likely the leaders)
4. Training and Zoho licence resale (low)

## 6. What actions do we want visitors to take?
- **Primary:** Book a free Zoho consultation, using a short 2-step form like Zenatta's that routes straight into Zoho CRM.
- **Secondary:** Install or trial an extension (deep link to the Marketplace listing).
- **Tertiary:** Partner enquiry for white-label development, a newsletter or guide signup, or reading a case study.

## 7. Is our current website supporting our business goals?
**Partially. The main issues:**
- 12 equal-weight service cards bury the core offer. Group them into 3–4 pillars: Implement, Customize & Develop, Integrate & Automate, Support.
- The "Zoho Products" section (9 generic product blurbs) dilutes the positioning and doesn't convert.
- There's no proof of outcomes: no case studies, no metrics, and broken "0+" counters.
- Duplicated testimonials, generic process copy ("Discover / Strategize / Implement"), and alt-text leaking into visible copy ("extension_img_1", "Client Logo_Study Village").
- No CTA in the hero form, no persistent header CTA, and no industry or partner landing pages.
- The blog is entirely extension tutorials. That's good for extension SEO, but there's no consulting thought leadership.

---

## Proposed Redesign Direction (for approval)
**Positioning line:** "Zoho CRM engineered for how you actually work — custom development, integrations and Marketplace-proven extensions from a certified Zoho partner."

**Homepage order:**
1. Hero: value proposition, 2-step consult form, and a proof bar (Certified Partner · 7+ extensions · 500+ installs · 5.0★)
2. Client logos
3. 4 service pillars
4. Featured extensions (top 3 plus a "view all" link)
5. 2–3 case studies with metrics
6. AI-ready Zoho (Zia, MCP, Catalyst), only if IWW can actually deliver it
7. "For Zoho Partners" band
8. Process (made concrete: timelines and deliverables)
9. Unique testimonials
10. Insights
11. Final CTA

**Sitemap:** Home · Services (4 pillar pages) · Extensions (one page per extension) · Case Studies · Industries (start with 3–4 where IWW has clients: trades/field services, education, distribution) · For Partners · Resources/Blog · About · Contact/Book.

## Open questions for stakeholders
- Real revenue split by service/extension (Q5).
- Exact partner tier, and whether any awards exist.
- Can IWW deliver AI/MCP/Catalyst work today?
- Was a second competitor intended for the "customerization" paste?
- Tech stack for the rebuild (WordPress vs Next.js/static, etc.).

## Next steps & verification
1. Stakeholders review and correct these answers (especially Q2, Q5 and Q4 claims).
2. Once confirmed, produce a sitemap, wireframes and homepage copy in this repo.
3. Verify by checking each homepage section against the primary goal and CTA (every section should push toward booking or installing), and by tracking consult-form conversions after launch.
