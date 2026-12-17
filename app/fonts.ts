import localFont from "next/font/local";

// Self-hosted from public/fonts (same woff2 files the old pages use).
export const jakarta = localFont({
  src: [
    { path: "../public/fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
  preload: true,
});

export const caveat = localFont({
  src: [
    { path: "../public/fonts/caveat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/caveat-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});
