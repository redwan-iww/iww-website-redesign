type Redirect = { source: string; destination: string; permanent: boolean };

/**
 * Old live-site URLs (instawebworks.com.au sitemap, checked 2026-12-09) → the closest new page,
 * so links and Google rankings carry over at the domain switch (backlog M2, decision 4.3).
 * All permanent (308, which Google treats like a 301). The legal pages kept their old URLs.
 * The blog kept its URLs (/blog/<slug>/, /blog/category/…); only its empty categories and
 * old page-2/3 lists redirect.
 */

const S = {
  implement: "/services/implement-migrate/",
  ai: "/services/ai-for-zoho-crm/",
  customize: "/services/customize-develop/",
  integrate: "/services/integrate-automate/",
  support: "/services/support-training/",
};

const map: Record<string, string> = {
  // Site pages
  "/about-us/": "/about/",
  "/contact-us/": "/contact/",
  "/thank-you/": "/",

  // US spelling (decision 2026-12-09)
  "/services/customise-develop/": S.customize,

  // Services
  "/zoho-crm/": S.implement,
  "/zoho-crm-implementation/": S.implement,
  "/zoho-consulting/": S.implement,
  "/zoho-crm-consultation-and-strategy/": S.implement,
  "/business-process-analysis/": S.implement,
  "/zoho-crm-customization/": S.customize,
  "/zoho-crm-development/": S.customize,
  "/zoho-crm-widget-development/": S.customize,
  "/zoho-crm-customer-portal-development/": S.customize,
  "/zoho-crm-integration/": S.integrate,
  "/zoho-crm-automation/": S.integrate,
  "/zoho-crm-automaiton/": S.integrate, // misspelled URL linked from the old homepage
  "/zoho-crm-data-analytics-and-reporting/": S.integrate,
  "/zoho-crm-support-and-maintenance/": S.support,
  "/zoho-crm-training-and-user-adoption/": S.support,
  "/ai-solutions-for-zoho-crm/": S.ai,
  "/ai-growth-scan-for-businesses/": "/health-check/", // the Health Check includes the AI readiness review

  // Extensions
  "/dropbox-for-zoho-crm/": "/extensions/dropbox/",
  "/onedrive-for-zoho-crm/": "/extensions/onedrive/",
  "/sharepoint-for-zoho-crm/": "/extensions/sharepoint/",
  "/workdrive-for-zoho-crm/": "/extensions/workdrive/",
  "/google-address-toolkit-for-zoho/": "/extensions/google-address-toolkit/",
  "/zoho-workdrive/": "/extensions/workdrive/",
  // Removed from the Zoho Marketplace (its listing is "not found", checked 2026-12-09) → the extensions hub
  "/google-drive-for-zoho-crm/": "/extensions/",
  // Partners-only tool, installed by a private link (no public listing) → For Zoho Partners
  "/zoho-store-tracker-for-zoho-partners-only/": "/partners/",

  // Industries
  "/industries/": "/case-studies/",
  "/industries/real-estate/": "/case-studies/real-estate-agency-spain/",

  // Blog: categories with no posts on the old site, and its paged lists (the new hub shows all posts)
  "/blog/category/beauty-and-hair/": "/blog/",
  "/blog/category/ecommerce/": "/blog/",
  "/blog/category/education/": "/blog/",
  "/blog/category/customer-relationships/": "/blog/",
  "/blog/category/uncategorized/": "/blog/",
  "/blog/category/zoho-books/": "/blog/",

  // Zoho overview pages
  "/why-zoho/": "/services/",
  "/zoho-products/": "/services/",
};

// Zoho app pages (/zoho-books/ …): IWW connects these to Zoho CRM → Integrate & Automate.
const zohoApps = [
  "analytics", "assist", "automation", "backstage", "bigin", "books", "bookings", "campaigns", "checkout", "cliq",
  "commerce", "connect", "contracts", "creator", "dataprep", "desk", "expense", "flow", "forms", "inventory",
  "invoice", "lens", "mail", "marketing", "meeting-2", "notebook", "pagesense", "people", "projects", "recruit",
  "salesiq", "sheet", "show", "showtime", "sign", "sites", "social", "sprints", "subscriptions", "survey",
  "vault", "writer",
];
for (const app of zohoApps) map[`/zoho-${app}/`] = S.integrate;

export const oldUrlRedirects: Redirect[] = [
  ...Object.entries(map).map(([source, destination]) => ({ source, destination, permanent: true })),
  { source: "/blog/page/:n/", destination: "/blog/", permanent: true },
  { source: "/blog/category/:path*/page/:n/", destination: "/blog/category/:path*/", permanent: true },
  // About 50 trade pages (/zoho-crm-for-plumbers/ …) → Implement & Migrate (decision 4.3)
  { source: "/zoho-crm-for-:trade/", destination: S.implement, permanent: true },
];
