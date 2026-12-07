# Google Analytics (GA4) and Google Search Console: setup

## 1. GA4

For GA4 you provide one thing: the Measurement ID, which looks like `G-AB12CD34EF`. It isn't secret, so you can paste it here.

1. Go to **analytics.google.com** and sign in with the Google account IWW should own it under.
2. Click **Start measuring** (or **Admin → Create → Account**). Account name: `Insta Web Works`.
3. Create a **Property**: name `instawebworks.com.au`, time zone **Australia/Melbourne**, currency **AUD**.
4. Choose **Web** as the platform:
   - Website URL: `https://instawebworks.com.au`
   - Stream name: `Website`
   - Then **Create stream**.
5. Copy the **Measurement ID** at the top right of the stream page and send it to me.

I'll then add it to the site, loaded after the page is ready so speed stays at 90+, and set up the form submission as a conversion. I'll verify it on the live site before telling you it works.

> **Update 2026-12-07: the GA4 code is already built into the site** (`components/Analytics`, plus form events `form_start`, `form_step_1_complete` and `generate_lead`). To switch it on, only add `NEXT_PUBLIC_GA_ID` = `G-…` in Vercel → Settings → Environment Variables (Production) and redeploy. Then mark `generate_lead` as a key event in GA. The manual steps below are kept for reference.

### Adding GA4 by hand

GA4 needs a small code change, because the tag must be on every page. GA4 has no settings page where you can add the site without code. Done by hand:

**1. Create the GA4 property** (as above) and copy the **Measurement ID** (`G-…`).

**2. Install Next.js's official helper.** In a terminal in the project folder:

```
npm install @next/third-parties
```

**3. Add the tag to the two site layouts** (not the root layout, so it never loads in `/studio`; backlog M17). In both `app/(site)/layout.tsx` and `app/(landing)/layout.tsx`, add the import at the top:

```tsx
import { GoogleAnalytics } from "@next/third-parties/google";
```

and add this as the last line inside the `<> … </>`, after `<Footer />`:

```tsx
{process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
```

It loads after the page is interactive, so speed isn't affected.

**4. Store the ID in Vercel, not in the code.** In Vercel → your project → **Settings → Environment Variables**, add:
- Key `NEXT_PUBLIC_GA_ID`
- Value `G-…`
- Environment: **Production**

Also add it to `.env.local` if you want to test locally.

**5. Deploy:** commit, push to `main`, and Vercel rebuilds.

**6. Check it works:** open the live site, then in GA go to **Reports → Realtime**. You should appear as a visitor within about 30 seconds.

**Optional, counting form leads:** GA4 won't count Health Check submissions on its own, because our form doesn't reload the page. That needs one more line in `components/LeadForm/LeadFormClient.tsx`, at the point where the form reaches its success step:

```tsx
import { sendGAEvent } from "@next/third-parties/google";
// …when step 3 (success) is reached:
sendGAEvent("event", "generate_lead", { form_name: name });
```

Then in GA, go to **Admin → Events** and mark `generate_lead` as a **key event**.

The difference if I do it: the code part is the same, but I'd also test it on a preview build, run page-check and Lighthouse so nothing regresses, and confirm in the page code that the tag loads on site pages and not in `/studio`. Either way works; if you do it by hand, tell me afterwards and I'll run those checks.

## 2. Search Console

For Search Console you provide nothing. You do it yourself in about 5 minutes, because it's proof that you own the domain. It needs no code if you use the recommended DNS method, and you can verify it now, before launch.

### A. Add and verify the domain (once, about 5 minutes plus waiting)

1. Go to **https://search.google.com/search-console** and sign in with the Google account IWW should own it under (the same account as GA4).
2. Click **Add property** (top left) and choose **Domain**, the left box, not URL prefix. This covers www, non-www, http and https in one go.
3. Enter `instawebworks.com.au` with no `https://` and no `www`, then click **Continue**.
4. Google shows a **TXT record**, a value like `google-site-verification=AbC123…`. Copy it.
5. In another tab, log in where your domain's DNS is managed. That's usually the company you bought the domain from, or Cloudflare if you use it.
6. Open the DNS settings for `instawebworks.com.au` and **add a record**:
   - Type: `TXT`
   - Name / Host: `@` (some providers want it left blank, or `instawebworks.com.au`)
   - Value: paste the `google-site-verification=…` text
   - TTL: leave the default
7. Save, go back to Search Console, and click **Verify**. It can take a few minutes to a few hours; if it fails, wait 15–60 minutes and try again. Leave the TXT record in place permanently, because Google re-checks it.

### B. If you can't edit DNS, use the "URL prefix" method instead

It's verified with a tag on the website:

1. **Add property → URL prefix** → `https://instawebworks.com.au/` → **HTML tag**, then copy only the `content="…"` value.
2. Add it to the new site in `app/layout.tsx`, inside `metadata`:

   ```ts
   verification: { google: "THE_CONTENT_VALUE" },
   ```

3. Deploy, then click **Verify**. This only works once the domain points to the new site, so DNS (method A) is better: it works now, and covers www, non-www, http and https.

### C. After launch (step 10.5), when instawebworks.com.au shows the new site

Don't submit the sitemap before this.

1. Make sure `NEXT_PUBLIC_SITE_URL=https://instawebworks.com.au` is set in Vercel (backlog M19). Until then the site tells Google to stay away.
2. In Search Console, go to **Sitemaps**, enter `sitemap.xml` (the full address is `https://instawebworks.com.au/sitemap.xml`) and click **Submit**.
3. In **URL inspection**, paste the homepage address and click **Request indexing**. Do the same for the 4 service pages.
4. Over the next 2–4 weeks, check:
   - **Pages:** indexing errors, especially "Not found (404)", which mean an old address is missing a redirect.
   - **Performance:** search clicks and positions.

Doing step A now, before launch, is useful: you'll see how the current site performs in Google, which old pages get traffic, and which errors it has, and you'll have a baseline to compare against after the switch.
