import type { StructureResolver } from "sanity/structure";

/**
 * Studio sidebar (step 7.8): Pages · Services · Extensions · Case studies · Library · Settings.
 * Singletons open their one document directly (fixed id = type name).
 */
const single = (S: Parameters<StructureResolver>[0], type: string, title: string) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              single(S, "homePage", "Homepage"),
              single(S, "servicesPage", "Services"),
              single(S, "extensionsPage", "Extensions"),
              single(S, "caseStudiesPage", "Case studies"),
              single(S, "partnersPage", "For Zoho Partners"),
              single(S, "healthCheckPage", "Health Check"),
              single(S, "aboutPage", "About"),
              single(S, "contactPage", "Contact"),
              S.divider(),
              S.documentTypeListItem("legalPage").title("Legal pages"),
            ]),
        ),
      S.documentTypeListItem("servicePillar").title("Services"),
      S.documentTypeListItem("extension").title("Extensions"),
      S.documentTypeListItem("caseStudy").title("Case studies"),
      S.listItem()
        .title("Blog")
        .child(
          S.list()
            .title("Blog")
            .items([
              single(S, "blogPage", "Blog page"),
              S.documentTypeListItem("blogPost").title("Posts"),
              S.documentTypeListItem("blogCategory").title("Categories"),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("Library")
        .child(
          S.list()
            .title("Library")
            .items([
              S.documentTypeListItem("testimonial").title("Testimonials & reviews"),
              S.documentTypeListItem("faq").title("FAQs"),
              S.documentTypeListItem("teamMember").title("Team"),
              S.documentTypeListItem("clientLogo").title("Client logos"),
            ]),
        ),
      S.listItem()
        .title("Settings")
        .child(S.list().title("Settings").items([single(S, "siteSettings", "Site settings"), single(S, "facts", "Facts")])),
    ]);
