# Lead Generation & Conversion Review — Insta Web Works

*Reviewed 28 November 2026. Sources: IWW's Zoho CRM (Leads and Deals, last 12 months, read-only), the live website's tracking setup, the contact form and the homepage.*

## Headline finding
> **In the last 12 months the CRM recorded 75 website leads. At least half of the recent ones are spam or sales pitches from other vendors. Not one lead was converted, and 74 of 75 have no status.** The few genuine enquiries came mostly through **live chat from visitors referred by the Zoho Marketplace**. In other words, our **extensions bring in our leads**, not our consulting pages.

---

## 1. How many visitors become leads?
**Leads: known. Visitors: not yet measured. So the conversion rate can't be calculated yet.**

**CRM numbers, 28 Nov 2025 – 28 Nov 2026:**

| Metric | Result |
|---|---|
| Leads created | **75** (about 6 a month) |
| Lead Source filled in | Only **13 of 75**. **62 (83%) have no source** |
| — Contact form ("easypluginz form") | 6 |
| — Chat (SalesIQ) | 5 |
| — Website visit | 2 |
| Lead Status set | **1 of 75** ("Contacted"). 74 are blank |
| Leads converted | **0** |
| Deals created (all sources) | 6 (3 Qualification, 1 Value Proposition, 1 Identify Decision Makers, 1 Proposal). Recorded value only **$1,311**, because most deals have no amount |

**Lead quality:** of the 30 most recent leads, **at least 15 are clearly spam or vendor solicitations**. These include mailing-list sellers, logo and web-design agencies, "magazine feature" offers and lead-list vendors. Some leads also have unusual codes ("idealista", "contact_to_professional_ad"), which suggests test data or leads from other tools. **The real number of genuine prospects is probably about 1–3 a month.**

**Visitor numbers:** the site runs **Google Tag Manager (GTM-T6XRJSK)**, **Microsoft Clarity** and **Zoho SalesIQ**, so visitor data exists. Pull sessions from GA4 (through GTM) or Clarity for the same 12 months, then:
> Conversion rate = genuine leads ÷ sessions. For a B2B services site a healthy rate is **1–3%**. With PageSpeed showing too little traffic for real-user data, we're likely in the low thousands of sessions a month, which means we're likely **well under 1%**. **[Confirm in GA4]**

**Note on the "Submission Not Allowed" concern in the UX review:** contact-form leads were still arriving on 27 Nov 2026, so the form *is* submitting. It mostly attracts spam, though.

## 2. Which pages generate the most inquiries?
**We can't fully tell. Page tracking is almost entirely missing.**
- Only **7 of 75 leads** have a "First Page Visited" value, and **6 of those 7 started on the homepage**.
- Their **referrers**:
  - **Zoho Marketplace** (marketplace.zoho.com, .eu and .com.au): **4**
  - zoho.com: 1
  - Our Zoho Desk support portal: 1
  - Unknown: 1
- Conclusion: **genuine enquiries come from extension users** who follow a Marketplace link to our homepage and then open the chat. Consulting service pages produced **no tracked leads**.

**Fix:** send these with every form submission into Zoho CRM:
- The page URL
- UTM source, medium and campaign
- The referrer
- The form name

Use SalesIQ visitor tracking (already installed) plus hidden fields in Zoho Forms. Then build a CRM report showing leads by landing page.

## 3. Are our contact forms too complicated?
**Yes, and they also let too much spam through.**
- The Contact page form has **about 12 fields** plus a **date and time picker** and a **CAPTCHA**. That's too much for a first enquiry.
- Despite the CAPTCHA, **most submissions are spam**. The CAPTCHA adds effort for real people without stopping vendors who fill the form in by hand.
- There's no qualifying question (e.g. "What do you need help with?" or "Do you use Zoho CRM already?"), so sales can't sort good leads from bad ones.

**Recommended form:**
| Step | Fields |
|---|---|
| **Step 1** (hero and all calls to action) | Name, work email, "What do you need?" (dropdown: Implementation · Customisation/Development · Integration · Extension support · Partner/White-label · Other) |
| **Step 2** | Company, Do you use Zoho CRM? (Yes / No / Evaluating), team size, timeline, budget range (optional), short message |
| **After submit** | Embedded Zoho Bookings calendar to book a call immediately |
| **Spam control** | Invisible honeypot field, block free-mail and known spam domains with Zoho CRM rules, and an "I'm not selling services" checkbox or a "Vendor enquiries → separate email" note |

## 4. Should we introduce a free consultation or assessment?
**Yes. Turn the generic "free consultation" into a specific, valuable offer.** Competitors already do this: A1CRM offers a "free assessment" and Smartmates a "free planning session".

| Offer | Who it's for | What they get |
|---|---|---|
| **Free Zoho CRM Health Check** *(lead offer)* | Businesses already on Zoho CRM | 30-min review plus a short report: unused features, automation opportunities, data quality, integration gaps |
| **Free Integration Assessment** | Microsoft 365, Dropbox or Google users | Review of how their files and data flow, with a recommended setup |
| **Free 30-min Strategy Call** | New to Zoho, or migrating | Scope, rough timeline and a budget range |
| **Partner Intro Call** | Zoho partners | White-label development capacity and rates |

Make the Health Check the **main offer**. It suits our best-fit customer (businesses already on Zoho CRM), is concrete, and naturally leads to paid work.

## 5. Can we introduce interactive calculators or tools?
**Yes. These capture leads and work as good SEO and AI-search content.**

| Tool | How it works | Lead capture |
|---|---|---|
| **Zoho CRM Project Cost Estimator** | Pick services, number of modules, integrations and users → see an estimated price range | Email the detailed estimate |
| **Zoho CRM Health Check Quiz** | 10 questions → score out of 100 with tips | Email the full report and book a call |
| **Manual Work / Automation Savings Calculator** | Hours per week of manual tasks × hourly cost → yearly savings from automation | Email the results |
| **"Which file-storage extension is right for me?"** | WorkDrive vs SharePoint vs OneDrive vs Dropbox selector | Links to the extension with a trial, plus "Need custom setup?" |
| **Zoho One vs Zoho CRM Plus licence calculator** | Users and apps → cheapest licence option | Email the summary |
| **Free mini-tools** | Deluge code formatter, CRM field naming checker | Brand awareness and backlinks |

Build these as **Zoho Creator or Catalyst apps**, or as simple JavaScript, posting into Zoho CRM. That also shows off our development skills. Start with the **Cost Estimator** and the **Health Check Quiz**.

## 6. Are we giving visitors enough reasons to contact us?
**No.** Today we give one reason ("Get a Free Zoho Consultation") and little proof.

**Missing reasons to act:**
- **Proof:** case studies with numbers, extension install counts and ratings next to the call to action, and unique testimonials
- **A specific offer:** Health Check or Assessment instead of a generic consultation
- **Price signals:** "Projects from $X" or "Support plans from $X/month"
- **Speed and certainty:** "Reply within 1 business day" and "Fixed-price quote in 48 hours"
- **Low risk:** "No obligation", "Free 30 minutes", a satisfaction guarantee or a post-launch support window (Sunrise offers 8 weeks free)
- **People:** the consultant's photo and name, and a short "what happens next" in 3 steps
- **Context-specific calls to action:**
  - On extension pages: *"Need it customised? Talk to the developers who built it."*
  - On blog posts: *"Stuck on setup? Book a free 15-min fix call."*
  - For partners: *"Need extra Zoho developers? White-label with us."*
- **Visible on every page:** a "Book a Consultation" button that stays in the menu, plus a final call-to-action band before the footer

## 7. Can we automate lead collection and follow-ups?
**Yes. We already have the right tools: Zoho CRM, Forms, SalesIQ, Bookings and Campaigns.** At the moment almost nothing is automated, which is why 74 of 75 leads have no status.

**Recommended automation flow:**
1. **Capture:** every form, chat and booking creates a lead with Lead Source, landing page, UTM values, referrer and service interest filled in automatically.
2. **Filter spam:**
   - Use a CRM workflow or Deluge function to flag free-mail and known spam domains, and keywords such as "mailing list", "SEO services" and "guest post".
   - Set Lead Status to "Junk" and leave flagged leads unassigned.
3. **Score and route:**
   - Score leads on service interest, Zoho CRM user (Yes), team size and budget.
   - Use assignment rules to route consulting, extension and partner leads to different people.
4. **Respond instantly:**
   - Send an auto-reply email within 1 minute with the booking link and a relevant case study or guide.
   - Send an internal alert (Zoho Cliq or email) to the owner.
5. **Follow up:**
   - If no meeting is booked, run a Zoho Campaigns or CRM Cadence sequence: Day 1, 3, 7 and 14 (case study → Health Check offer → "still interested?").
   - Auto-create a follow-up task for the owner on Day 2.
6. **Book the meeting:** Zoho Bookings → CRM. Create a Deal at "Qualification" automatically and set Lead Status to "Meeting booked".
7. **Turn extension users into consulting leads:**
   - Marketplace installs or trial sign-ups get a short onboarding email series.
   - Day 10: *"Want it tailored to your workflow?"* → consulting offer.
8. **Report:**
   - A Zoho Analytics or CRM dashboard showing leads by source and page, genuine vs junk, speed to first response, meetings booked, deals and revenue.
   - Review it monthly.

**Data hygiene to do now:**
- Make Lead Source and Lead Status **mandatory**, or set them automatically.
- Clean up the 75 existing leads: mark junk, and follow up the genuine ones.
- Record an Amount on every Deal so the pipeline value is real.

---

## Summary
| Area | Now | Target |
|---|---|---|
| Genuine leads per month | ~1–3 (75 total, mostly spam) | 10+ qualified |
| Leads with source tracked | 17% | 100% |
| Leads with status | 1% | 100% |
| Lead → deal conversion | 0% | 20–30% of qualified leads |
| Contact form | ~12 fields + CAPTCHA | 2-step, 3 fields first |
| Main offer | Generic consultation | Free Zoho CRM Health Check |
| Follow-up | Manual or none | Auto-reply + 14-day sequence + tasks |
| Main lead source | Marketplace → homepage → chat | Marketplace + SEO pages + tools → form or booking |

## Data notes
- The CRM figures come from the *Leads* and *Deals* modules, filtered to records created from 28 Nov 2025 onwards.
- Spam was judged from company names on the 30 most recent leads. A full review of all 75 is recommended.
- The "Data Source" values (e.g. `c_35`, `cv_35`, `cmv_44-44`) are internal codes whose meaning wasn't confirmed.
- Visitor and session numbers must come from GA4 (via GTM-T6XRJSK) or Microsoft Clarity.
