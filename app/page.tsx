import type { Metadata } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { readFileSync } from "node:fs";
import path from "node:path";
import jsonLd from "@/legacy/home-jsonld.json";

const SITE = "https://dawood-portfolio.dawoodusman07.workers.dev";
const TITLE = "Muhammad Dawood Usman Farooq | Product Designer (UI/UX), Fintech & Insurance";
const DESCRIPTION =
  "Product designer (UI/UX) in Lahore, Pakistan, with 7+ years designing insurance marketplace journeys, design systems and conversion improvements for fintech.";
const OG_IMAGE = `${SITE}/images/og-image.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: `${SITE}/` },
  openGraph: {
    type: "website",
    siteName: "Muhammad Dawood Usman Farooq",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/`,
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Muhammad Dawood Usman Farooq, Product Designer (UI/UX)" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

/*
  Stage 0 of the React migration: the home page is today's markup, unchanged,
  read at build time from legacy/home-body.html and styled by the old CSS/JS.
  Each section moves into a React component in its own stage, starting with
  the hero (Stage 1). Read once at build time; nothing runs on a server.
*/
const legacyBody = readFileSync(path.join(process.cwd(), "legacy/home-body.html"), "utf8");

export default function HomePage() {
  preload("/images/dawood_portrait_640w.avif", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet:
      "/images/dawood_portrait_320w.avif 320w, /images/dawood_portrait_440w.avif 440w, /images/dawood_portrait_640w.avif 640w, /images/dawood_portrait_880w.avif 880w",
    imageSizes: "(max-width: 767px) calc(100vw - 80px), 420px",
  });

  return (
    <>
      <link rel="stylesheet" href="/css/site.css" precedence="legacy" />
      <link rel="stylesheet" href="/css/home.css" precedence="legacy" />
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: legacyBody }} />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/home.js" strategy="afterInteractive" />
    </>
  );
}
