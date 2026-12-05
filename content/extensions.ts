import type { Extension } from "./types";

// Source: 04-extensions-hub section 3 (All extensions) and 01-homepage section 5.
// Only WorkDrive's price and rating appear in the approved mock; all other prices,
// ratings and Marketplace URLs are unconfirmed and stay empty (hidden).
// Slugs are placeholders until the live extension URLs are checked (backlog M8).
export const extensions: Extension[] = [
  {
    slug: "workdrive",
    shortName: "WorkDrive",
    bestIfYouUse: "Zoho WorkDrive",
    name: "WorkDrive for Zoho CRM",
    category: "file-storage",
    summary: "Auto folders and synced attachments in Zoho WorkDrive.",
    icon: { src: "/images/extensions/workdrive.png", alt: "WorkDrive for Zoho CRM icon", width: 66, height: 65 },
    initials: "WD",
    price: "From $10/month",
    rating: "5.0",
    // 05-extension-detail section 6 (Simple pricing). Currency still to confirm (backlog M10).
    plans: [
      { id: "monthly", label: "Monthly", price: "$10", period: "/month", note: "Billed monthly · cancel anytime" },
      { id: "yearly", label: "Yearly", price: "$100", period: "/year", note: "Two months free compared with monthly", badge: "Save 16%", highlight: true },
    ],
    planFeatures: [
      "All standard and custom modules",
      "Automatic folders and attachment sync",
      "Workflow actions",
      "Email support from the developers",
    ],
    // Links from the live page (instawebworks.com.au/workdrive-for-zoho-crm/).
    marketplaceUrl: "https://marketplace.zoho.com/app/crm/workdrive-for-zoho-crm",
    docsUrl:
      "https://learn.zohopublic.com/external/manual/easy-workdrive-for-zoho-crm/article/introduction?p=a2f823cb5781e01a7e1ba1f4f34c80fc6751a4b0b3e6fed3b2ad8b190e82e368",
    seo: {
      title: "WorkDrive for Zoho CRM — Auto Folders & File Sync | IWW",
      description:
        "Auto-create WorkDrive folders for every Zoho CRM record and sync attachments without leaving your CRM. Free 10-day trial.",
    },
    // 05-extension-detail (the approved template example).
    page: {
      hero: {
        highlight: "WorkDrive",
        text: "Auto-create folders and sync attachments between Zoho CRM and WorkDrive — without leaving your CRM.",
        trialLabel: "Start free 10-day trial",
        note: "No credit card required · Installs from Zoho Marketplace",
        // screenshot: [[screenshot: WorkDrive folder inside a CRM record]] — none yet (backlog M13)
      },
      problems: {
        heading: "Common document problems — and how we fix them",
        withoutLabel: "Without it",
        withLabel: "With WorkDrive for Zoho CRM",
        items: [
          { problem: "Files scattered everywhere, impossible to find", fix: "Every CRM record gets its own WorkDrive folder" },
          { problem: "Manual folder creation wastes hours every week", fix: "Folders are created automatically by workflow triggers" },
          { problem: "Constantly switching between CRM and WorkDrive", fix: "Manage files without leaving Zoho CRM" },
          { problem: "CRM storage limits hit fast, forcing file deletion", fix: "Files live in WorkDrive, not in your CRM storage" },
          { problem: "Messy, inconsistent folder structures across teams", fix: "The same folder template is applied to every record" },
          { problem: "Version chaos and lost file changes", fix: "WorkDrive’s version history, collaboration and secure sharing" },
        ],
      },
      demo: {
        heading: "See it in action",
        text: "Folders, attachments and search — all inside a Zoho CRM record.",
        // videoUrl: [[2-min demo video]] — none yet (backlog M13)
        stepsHeading: "Set up in 3 steps",
        // Steps 2 and 3 are inferred from the live FAQ; check against the real setup (backlog M13).
        steps: [
          { name: "Install from Zoho Marketplace", text: "Start the free 10-day trial. No credit card." },
          { name: "Connect WorkDrive", text: "Sign in once and pick your team folder." },
          { name: "Choose your modules", text: "Pick the modules and folder template to use." },
        ],
      },
      features: {
        heading: "Everything you need to manage CRM files",
        items: [
          { icon: "folder-plus", title: "Automatic folders", text: "A WorkDrive folder for every record, in standard and custom modules." },
          { icon: "refresh-cw", title: "Attachment sync", text: "Files attached in Zoho CRM are copied to the record’s WorkDrive folder." },
          { icon: "eye", title: "Preview without downloading", text: "Open images and PDFs right inside the CRM record." },
          { icon: "search", title: "Search from CRM", text: "Find any file or folder without switching to WorkDrive." },
          { icon: "settings", title: "Workflow actions", text: "Create, rename or delete folders automatically with your workflow rules." },
          { icon: "layers", title: "Folder templates", text: "Apply the same folder structure across every record and team." },
        ],
      },
      pricing: {
        heading: "Simple pricing",
        text: "Every feature on both plans. Start with a free 10-day trial.",
        note: "No credit card required",
        // currency: [[currency — confirm]] (backlog M10)
      },
      reviews: {
        heading: "What users say",
        ratingLabel: "average on Zoho Marketplace",
        ids: ["review-mark-leeder", "review-brian-dilks", "review-joe-hargrave"],
        allLinkLabel: "Read all reviews on Zoho Marketplace →",
      },
      faq: {
        heading: "WorkDrive for Zoho CRM questions",
        ids: ["workdrive-custom-modules", "workdrive-editions", "workdrive-storage", "workdrive-trial", "workdrive-cancel"],
      },
      customText: "We built it, so we can extend it — custom folder rules, extra modules or a different storage setup.",
    },
  },
  { slug: "sharepoint",
    shortName: "SharePoint",
    bestIfYouUse: "Microsoft 365 (team sites)", name: "SharePoint for Zoho CRM", category: "file-storage", summary: "Store and sync CRM files in Microsoft SharePoint.", initials: "SP" },
  {
    slug: "onedrive",
    shortName: "OneDrive",
    bestIfYouUse: "Microsoft 365 (personal files)",
    name: "OneDrive for Zoho CRM",
    category: "file-storage",
    summary: "Keep CRM files in sync with Microsoft OneDrive.",
    icon: { src: "/images/extensions/onedrive.png", alt: "OneDrive for Zoho CRM icon", width: 512, height: 328 },
    initials: "OD",
  },
  {
    slug: "dropbox",
    shortName: "Dropbox",
    bestIfYouUse: "Dropbox",
    name: "Dropbox for Zoho CRM",
    category: "file-storage",
    summary: "Keep CRM files in sync with Dropbox.",
    icon: { src: "/images/extensions/dropbox.png", alt: "Dropbox for Zoho CRM icon", width: 207, height: 181 },
    initials: "DB",
  },
  { slug: "de-duplicate", name: "De-Duplicate for Zoho CRM", category: "data-tools", summary: "Find and merge duplicate CRM records.", initials: "DD" },
  { slug: "google-address-toolkit", name: "Google Address Toolkit for Zoho CRM", category: "data-tools", summary: "Autocomplete and check addresses with Google Maps.", initials: "GA" },
  { slug: "easy-mysql-sync", name: "Easy MySQL Sync for Zoho CRM", category: "data-tools", summary: "Sync Zoho CRM data with your MySQL database.", initials: "MS", comingSoon: true },
  { slug: "deluge-code-backup", name: "Deluge Code Backup for Zoho CRM", category: "developer-partner-tools", summary: "Back up your Deluge code so it’s never lost.", initials: "DB" },
  { slug: "store-tracker", name: "Store Tracker for Zoho CRM", category: "developer-partner-tools", summary: "Track your Marketplace extensions. For Zoho Partners.", initials: "ST" },
  { slug: "easy-email", name: "Easy Email for Zoho CRM", category: "developer-partner-tools", summary: undefined, initials: "EE" },
];
