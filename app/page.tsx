import type { Metadata } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import { readFileSync } from "node:fs";
import path from "node:path";
import jsonLd from "@/legacy/home-jsonld.json";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { SiteHeader } from "@/components/site-header";
import { Marquee } from "@/components/home/marquee";
import { Work } from "@/components/home/work";
import { HomeReveal } from "@/components/home/reveal";
import { Capabilities } from "@/components/home/capabilities";
import { ProcessStory } from "@/components/home/process-story";
import { Experience } from "@/components/home/experience";
import { About } from "@/components/home/about";
import { WaysFaq } from "@/components/home/ways-faq";
import { FAQ_JSONLD } from "@/components/home/faq-data";
import { ScrollVars } from "@/components/home/scroll-vars";
import "@/components/home/home.css";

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
  The home page is moving to React section by section. The header, hero, marquee, Selected work,
  Capabilities, How I work, Experience, About, Ways to work and the FAQ are React (components/site-header.tsx, components/ui/orbit-cards-hero.tsx,
  components/home/); everything else is still today's
  markup, read at build time from legacy/home-body.html and styled by the old
  CSS/JS. The file is cut into the part before <main> (skip link),
  the sections inside <main> after the hero, and the part after </main>
  (footer). Read once at build time; nothing runs on a server.
*/
const legacyBody = readFileSync(path.join(process.cwd(), "legacy/home-body.html"), "utf8");
const MAIN_OPEN = '<main id="main">';
const MAIN_CLOSE = "</main>";
const iOpen = legacyBody.indexOf(MAIN_OPEN);
const iClose = legacyBody.indexOf(MAIN_CLOSE);
if (iOpen < 0 || iClose < iOpen) throw new Error("legacy/home-body.html: <main id=\"main\"> ... </main> not found");
const legacyTop = legacyBody.slice(0, iOpen);
const legacyMain = legacyBody.slice(iOpen + MAIN_OPEN.length, iClose);
const legacyBottom = legacyBody.slice(iClose + MAIN_CLOSE.length);

const CUTOUT_AVIF = "/images/dawood-cutout-420.avif 420w, /images/dawood-cutout-640.avif 640w, /images/dawood-cutout-1024.avif 1024w";

export default function HomePage() {
  preload("/images/dawood-cutout-640.avif", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: CUTOUT_AVIF,
    imageSizes: "(min-width: 1024px) 600px, (min-width: 600px) 470px, 78vw",
  });

  return (
    <>
      <link rel="stylesheet" href="/css/site.css" precedence="legacy" />
      <link rel="stylesheet" href="/css/home.css" precedence="legacy" />
      {[...jsonLd.filter((o) => o["@type"] !== "FAQPage"), FAQ_JSONLD].map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: legacyTop }} />
      <SiteHeader />
      <main id="main">
        <OrbitHero />
        <div className="hp-stage">
          <Marquee />
          <Work />
          <Capabilities />
          <ProcessStory />
          <Experience />
          <About portrait={process.env.ABOUT_PORTRAIT === "1"} />
          <WaysFaq />
        </div>
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: legacyMain }} />
      </main>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: legacyBottom }} />
      <HomeReveal />
      <ScrollVars />
      <Script src="/js/site.js" strategy="afterInteractive" />
      <Script src="/js/home.js" strategy="afterInteractive" />
    </>
  );
}
