# Website Redesign Workflow

The six steps used for the IWW redesign, and the files each step produced. Follow the same order for another website.

| Step | What you do | Files it produces |
|---|---|---|
| **1. Discovery** | Answer the 7 questions about the business | [01-discovery.md](01-discovery.md) (first draft)<br>[02-discovery-answers.md](02-discovery-answers.md) (confirmed answers)<br>[points.txt](points.txt) (your rough notes) |
| **2. Research** | Review 5–10 direct competitors and audit your own site (content, SEO, UX, leads) | [03-existing-website-analysis.md](03-existing-website-analysis.md)<br>[04-competitor-research.md](04-competitor-research.md)<br>[05-seo-organic-traffic.md](05-seo-organic-traffic.md)<br>[06-ux-ui-review.md](06-ux-ui-review.md)<br>[07-lead-generation-conversion.md](07-lead-generation-conversion.md) |
| **3. Spec** | Write the brand system, sitemap, page goals and section jobs | [08-mock-site-build-instructions.md](08-mock-site-build-instructions.md)<br>[09-section-by-section-instructions.md](09-section-by-section-instructions.md) |
| **4. Tracker** | List the pages and dialogs, split into must-have and nice-to-have, numbered | [v2/pages-tracker.md](v2/pages-tracker.md) |
| **5. Per page** | Split each page into sections → write a section prompt and collect assets for each → generate and approve **one section at a time** → merge (desktop + mobile)<br>• Do the homepage first. It sets the style, and the other pages reuse its nav and footer.<br>• Use `[[placeholders]]` for any fact that isn't confirmed. | Per page folder `v2/pages/NN-page/`:<br>• `<page>-prompts.md`<br>• `section-assets/`<br>• `<#> — <Section>.png`<br>• `<Page> — desktop.png` / `mobile.png`<br>Shared: [v2/pages/merge-prompt.md](v2/pages/merge-prompt.md) |
| **6. Build** | Turn the approved mocks into HTML | Not started yet |

Steps 1 and 3 keep the mocks focused on the business goal instead of copying what competitors do.
