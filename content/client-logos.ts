import type { ClientLogo } from "./types";

// Source: mock assets 01-homepage/section-assets/03-proof-and-clients (greyscale),
// trimmed of white padding. Order as in the mock. Client names already shown publicly (docs/08 §9).
export const clientLogos: ClientLogo[] = [
  { id: "furlong-painting", name: "Furlong Painting", logo: { src: "/images/clients/furlong-painting.png", alt: "Furlong Painting", width: 202, height: 85 } },
  { id: "citysight-australia", name: "Citysight Australia", logo: { src: "/images/clients/citysight-australia.png", alt: "Citysight Australia", width: 214, height: 70 } },
  { id: "beri", name: "BERI", logo: { src: "/images/clients/beri.png", alt: "BERI", width: 170, height: 38 } },
  { id: "apollo-international", name: "Apollo International", logo: { src: "/images/clients/apollo-international.png", alt: "Apollo International", width: 214, height: 61 } },
  { id: "study-village", name: "Study Village", logo: { src: "/images/clients/study-village.png", alt: "Study Village", width: 120, height: 78 } },
];
