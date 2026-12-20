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
  /* "optional", not "swap" (stage 3.9): the fonts are preloaded, so they are
     normally ready before the first paint. If they are not (a slow first visit),
     the size-adjusted fallback stays for that page view instead of swapping a
     second later. A late swap re-wrapped tight headings (/process/ title fits
     with 1% to spare) and moved the whole page by about 75px (CLS 0.15-0.21). */
  display: "optional",
  preload: true,
  /* Stage 3.10 tested going back to "swap" with the fallback below: on a slow
     first visit (400 kbps) /motion/ at 390 still shifted by CLS 0.142, because a
     line that wraps one word differently moves everything under it. So "optional"
     stays; the fallback makes that slow first view look close to the final page.
     Our own metric-matched fallback (app/globals.css, "Jakarta Fallback"):
     one face per weight, regular weights on Arial, 600-800 on Arial Bold. */
  adjustFontFallback: false,
  fallback: ["Jakarta Fallback"],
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
