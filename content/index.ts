import { caseStudies } from "./case-studies";
import { clientLogos } from "./client-logos";
import { extensions } from "./extensions";
import { caseStudiesPage } from "./case-studies-page";
import { extensionsPage } from "./extensions-page";
import { aboutPage } from "./about-page";
import { contactPage } from "./contact-page";
import { healthCheckPage } from "./health-check-page";
import { partnersPage } from "./partners-page";
import { faqs } from "./faqs";
import { homePage } from "./home-page";
import { facts } from "./facts";
import { servicePricing } from "./pricing";
import { contactSteps, healthCheckSteps, partnerSteps, projectSteps } from "./process";
import { servicePillars } from "./service-pillars";
import { servicesPage } from "./services-page";
import { siteSettings } from "./site-settings";
import { testimonials } from "./testimonials";
import type {
  CaseStudiesPage,
  CaseStudy,
  ClientLogo,
  Extension,
  ExtensionsPage,
  PartnersPage,
  HealthCheckPage,
  AboutPage,
  ContactPage,
  Facts,
  Faq,
  HomePage,
  PriceTier,
  ProcessStep,
  ServicePillar,
  ServicesPage,
  SiteSettings,
  Testimonial,
} from "./types";

/**
 * The only way components read content. In phase 7 these bodies become
 * Sanity queries (tagged for revalidation); their names and return types stay.
 */

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings;
}

export async function getFacts(): Promise<Facts> {
  return facts;
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  return clientLogos;
}

export async function getServicePillars(): Promise<ServicePillar[]> {
  return servicePillars;
}

export async function getExtensions(): Promise<Extension[]> {
  return extensions;
}

/** Only stories with a confirmed title are shown. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  return caseStudies.filter((story) => story.title);
}

/** Only testimonials with a confirmed quote are shown. */
export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials.filter((t) => t.quote);
}

/** FAQs by id, in the order given. Questions without an answer are left out. */
export async function getFaqs(ids: string[]): Promise<Faq[]> {
  return ids
    .map((id) => faqs.find((faq) => faq.id === id))
    .filter((faq): faq is Faq => Boolean(faq?.answer));
}

export async function getServicePricing(): Promise<PriceTier[]> {
  return servicePricing;
}

export type ProcessName = "project" | "partner" | "healthCheck" | "contact";

export async function getProcessSteps(name: ProcessName): Promise<ProcessStep[]> {
  return { project: projectSteps, partner: partnerSteps, healthCheck: healthCheckSteps, contact: contactSteps }[name];
}

export async function getHomePage(): Promise<HomePage> {
  return homePage;
}

/**
 * Fill {extensions}, {installs}, {rating} … in a text from Facts.
 * Returns undefined if any fact it needs is empty (so the caller can hide or fall back;
 * never shows a half-filled sentence).
 */
export function fillFacts(text: string, facts: Facts): string | undefined {
  const map: Record<string, string | undefined> = {
    extensions: facts.extensionCount,
    installs: facts.activeInstalls,
    rating: facts.marketplaceRating,
    clients: facts.clientsServed,
    years: facts.yearsInBusiness,
    projects: facts.projectsDelivered,
    response: facts.responseTime,
    founded: facts.foundedYear,
  };
  let missing = false;
  const out = text.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = map[key];
    if (!value) missing = true;
    return value ?? "";
  });
  return missing ? undefined : out;
}

export async function getServicesPage(): Promise<ServicesPage> {
  return servicesPage;
}

export async function getExtensionsPage(): Promise<ExtensionsPage> {
  return extensionsPage;
}

export async function getCaseStudiesPage(): Promise<CaseStudiesPage> {
  return caseStudiesPage;
}

export async function getPartnersPage(): Promise<PartnersPage> {
  return partnersPage;
}

export async function getHealthCheckPage(): Promise<HealthCheckPage> {
  return healthCheckPage;
}

export async function getAboutPage(): Promise<AboutPage> {
  return aboutPage;
}

export async function getContactPage(): Promise<ContactPage> {
  return contactPage;
}
