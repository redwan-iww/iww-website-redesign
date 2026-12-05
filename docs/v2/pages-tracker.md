# IWW Website — Pages & Dialogs Tracker

**Total:** 18 pages + 6 dialogs/states. Source: `docs/08-mock-site-build-instructions.md` (sections 2, 5 and 6).
**Progress:** 15 of 24 done · 0 in progress. All 12 must-have pages and 3 must-have dialogs are done.

**Status key:** ✅ Done · 🟡 In progress · ⬜ Not started
**Numbering:** pages are `01`–`18`, dialogs are `D1`–`D6`. Each page's folder in `v2/pages/` starts with its number, so the folders sort in the same order as this list.

## Must have: 12 pages + 3 dialogs
| # | Item | Type | Status | Folder (`v2/pages/`) | Why it's a must |
|---|---|---|---|---|---|
| 01 | Homepage | Page | ✅ Done | `01-homepage` | The main entry point and the first impression |
| 02 | Services hub | Page | ✅ Done | `02-services-hub` | It's in the nav |
| 03 | Service pillar template | Page | ✅ Done | `03-service-pillar` | The 4 "Learn about…" links on the homepage go here. One template, reused for all 4 pillars |
| 04 | Extensions hub | Page | ✅ Done | `04-extensions-hub` | It's in the nav, and the homepage links to "See all 10 extensions" |
| 05 | Extension detail | Page | ✅ Done | `05-extension-detail` | The extension cards link here, and these pages already bring in search traffic |
| 06 | Case studies hub | Page | ✅ Done | `06-case-studies-hub` | It's in the nav, and the homepage links to "More case studies" |
| 07 | Case study detail | Page | ✅ Done | `07-case-study-detail` | The homepage links to "Read the full story", and the current site has almost no proof |
| 08 | For Zoho Partners | Page | ✅ Done | `08-partners` | The homepage links to "Partner with us", and partner work is one of IWW's differentiators |
| 09 | Free Health Check landing | Page | ✅ Done | `09-health-check` | Every call to action leads to the Health Check, and this page also works for ads |
| 10 | About | Page | ✅ Done | `10-about` | It's in the nav |
| 11 | Contact | Page | ✅ Done | `11-contact` | It's in the nav, and it now holds the FAQ and the Chattogram address |
| 12 | 404 | Page | ✅ Done | `12-404` | Every site needs one. A build-only version without a mock is fine |
| D1 | Form step 2 | Dialog | ✅ Done | `D1-form-step-2` | The hero form's CONTINUE button leads here |
| D2 | Form success + booking calendar | Dialog | ✅ Done | `D2-form-success` | This is where a lead actually converts |
| D3 | Mobile menu open | Dialog | ✅ Done | `D3-mobile-menu` | The hamburger icon is on every page |

## Nice to have: 6 pages + 3 dialogs
| # | Item | Type | Status | Folder (`v2/pages/`) | Why it can wait |
|---|---|---|---|---|---|
| 13 | Industries hub | Page | ⬜ Not started | `13-industries-hub` | Not in the simplified nav |
| 14 | Industry template | Page | ⬜ Not started | `14-industry-detail` | Not in the nav. Redirect the live `/zoho-crm-for-<trade>/` pages before launch |
| 15 | Resources hub | Page | ⬜ Not started | `15-resources-hub` | Not in the nav, and it only pays off once articles are published regularly |
| 16 | Article template | Page | ⬜ Not started | `16-article` | Same as the Resources hub |
| 17 | Cost Estimator | Page | ⬜ Not started | `17-cost-estimator` | Needs real pricing figures, which are still placeholders |
| 18 | SEO landing template | Page | ⬜ Not started | `18-seo-landing` | The brief already marks it as a future template |
| D4 | Desktop dropdown menus | Dialog | ⬜ Not started | `D4-desktop-dropdowns` | With only 4 nav items, plain links work fine |
| D5 | Chat bubble | Dialog | ⬜ Not started | `D5-chat-bubble` | SalesIQ provides its own widget, so it only needs a placement check |
| D6 | Cost Estimator result | Dialog | ⬜ Not started | `D6-cost-estimator-result` | Only needed if the estimator gets built |

## Notes
- **Updating:** when work starts on an item, create its folder using the name above and set it to 🟡 In progress. When it's finished, set it to ✅ Done and update the progress count at the top.
- **Form step 2 and form success** can be designed either as a pop-up or as content that swaps in place inside the form card. The brief describes the in-place version, so these are really states rather than pop-ups.
- **Open decision:** the simplified homepage nav has Services · Extensions · Case Studies · About. The build doc's menu also has Industries and Resources. If either goes back into the main menu, its hub and template pages move to "Must have" (keep their numbers).
- **Open decision:** the nav button says "BOOK A FREE CONSULTATION", but every other call to action says "Health Check". Pick one wording for the whole site; the build can change the nav button.
- **Suggested order:** every must-have mock is done. Next: the nice-to-haves (13–18, D4–D6), or start the build.
