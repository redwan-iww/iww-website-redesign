import localFont from "next/font/local";

// Poppins, self-hosted (latin subset, from @fontsource/poppins 5.3.0, OFL licence).

// The 4 brand weights: preloaded on every page.
export const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

// 400 italic, for the italic prompt lines in the mocks ("Best for: …").
// Not preloaded: the browser downloads it only on pages that show italic text.
export const poppinsItalic = localFont({
  src: [{ path: "./fonts/poppins-latin-400-italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-poppins-italic",
  display: "swap",
  preload: false,
});
