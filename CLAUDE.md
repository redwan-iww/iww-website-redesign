# IWW Website — Build

Rebuild of the Insta Web Works (certified Zoho partner) website from approved mocks.
Goal: every page steers visitors to the **Free Health Check**.

@decisions.md

## Key files
- `plan.md` — how the site is built (structure, components, Sanity model, forms, SEO). Read before starting a new phase, page or component.
- `backlog.md` — deferred items: must do before launch / highly recommended. Add new findings there.
- `steps.md` — the checklist. Work in its order; tick boxes only after the user approves (when depends on the review mode below).
- `docs/v2/pages/NN-*/` — approved mocks: `<Page> — desktop.png`, `<Page> — mobile.png`, section PNGs, `*-prompts.md` (copy and intent).
- `docs/08-mock-site-build-instructions.md` — brand, components, forms, SEO and performance rules.
- `docs/v2/pages-tracker.md` — page list.
- `.claude/skills/page-check/` — mandatory render-vs-mock check after each page (output in `.page-check/`, git-ignored).

## Source of truth
1. `decisions.md`, 2. the approved mocks, 3. `docs/08`. If they disagree, follow the higher one and tell the user about the conflict.
- Desktop mock = layout at 768px and wider. Mobile mock = layout below 768px. Where the mobile mock rearranges or hides content, follow it; never just squash the desktop layout.

## Stack
- Next.js (App Router) + TypeScript, deployed on Vercel
- Plain CSS: variables in `styles/tokens.css`, CSS Modules per component. No Tailwind.
- Sanity CMS, Studio embedded at `/studio`
- Dev: `npm run dev` · Build: `npm run build` · Lint: `npm run lint`
- Secrets only in `.env.local` / Vercel env variables; never commit them.

## Design rules
- Use tokens only; no hard-coded colours, sizes or spacing.
- Colours: indigo `#383B98`, coral `#F15A5A` (`#C93B37` for small white text), amber `#FDBD5C`, navy gradient `#2C3197 → #060611`, ink `#060611`, grey `#656565`.
- Poppins only (400/500/600/700). Buttons: 16px, 500, uppercase. Cards 16px radius, buttons 8px.
- One breakpoint: 768px (Tailwind `md` width; still plain CSS). CSS is mobile-first. Where a desktop layout is tight between 768 and ~1024px, use fluid `clamp()` tokens, not a second breakpoint.
- Shared parts (header, mobile menu, footer, closing CTA, cards, FAQ, form) are built once in `components/` and reused.

## Content rules
- All page text, facts and images come from Sanity, not hard-coded in components. Exceptions: the 404 page, and **shell text** in `lib/shell.ts`: fixed labels that repeat wherever a component or page template is used (card and link labels such as "View details →", "Learn more"; template labels such as "Is this you?", "At a glance", "Related extensions"; proof-strip and comparison-table labels). Form text, accessibility labels, nav, footer and closing CTA stay in Sanity (decided 2026-12-07).
- Unconfirmed fact = empty Sanity field = hidden on the site. Never invent numbers, clients, ratings, quotes or prices.
- One H1 per page; alt text on every image; button labels start with a verb, never "Submit" or "Read more".
- Primary CTA wording everywhere: "Free Health Check".

## Code rules
- Server components by default; client components only for the form, mobile menu and FAQ accordion.
- Keep client JavaScript minimal; targets are PageSpeed mobile 90+ and LCP < 2.5s.
- Accessible by default: labels on fields, visible focus, AA contrast, 44px tap targets.

## How to work with me

**Review mode: `page`** ← current setting. The user switches it by saying "review mode: step" or "review mode: page"; update this line when they do.

| Mode | When I stop for approval |
|---|---|
| `step` | After every step in `steps.md` (each section: build mobile, then desktop, show it, wait for approval, then the next). |
| `page` | After a whole page (all its steps in `steps.md`, including its full-page check). Outside the page phases (5, 7–10), "page" means one phase. Show the finished page once, wait for approval, then tick all its steps and start the next page. |

- In both modes: work in `steps.md` order and don't jump ahead; still stop and ask straight away when a decision is needed (a conflict between sources, a missing fact, anything not in the mocks).
- **After each page is completed (both modes), before asking for approval:** run the `page-check` skill (`.claude/skills/page-check/`). It renders the page and puts it side by side with the saved mock PNGs (desktop + mobile), and checks overflow, H1, alt text and links at all check widths. Read every comparison image, fix real differences, re-run, then report the result in the reply.
- Reply with the result first, then short details.
- When writing an .md file, also show its full content in the reply.
- Don't add pages, sections or features that aren't in the mocks or `steps.md`. Ask instead.
