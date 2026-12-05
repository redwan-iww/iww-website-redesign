import type { Testimonial } from "./types";

// Quotes are word-for-word from the approved mocks. Unconfirmed parts stay empty:
// a testimonial without a quote is hidden; a missing name or photo is simply left out.
export const testimonials: Testimonial[] = [
  {
    id: "beri-arif-jubaer",
    quote: "…exceptional guidance and customised solutions to optimise our business processes.",
    name: "Dr. Arif Jubaer",
    role: "Co-Founder",
    company: "BERI",
  },
  {
    id: "furlong-director",
    quote: "…practical automation and workflow improvements that simplified how we manage projects and reporting.",
    role: "Director",
    company: "Furlong Painting",
    logo: { src: "/images/clients/furlong-painting-colour.png", alt: "Furlong Painting", width: 986, height: 217 },
  },
  // WorkDrive Marketplace reviews (05-extension-detail section 7): review text not yet copied in.
  { id: "review-mark-leeder", name: "Mark Leeder", stars: 5, source: "Zoho Marketplace review · Jan 2026" },
  { id: "review-brian-dilks", name: "Brian Dilks", stars: 5, source: "Zoho Marketplace review · Jan 2026" },
  { id: "review-joe-hargrave", name: "Joe Hargrave", stars: 5, source: "Zoho Marketplace review · Aug 2025" },
];
