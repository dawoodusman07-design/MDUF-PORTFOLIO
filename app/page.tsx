import type { Metadata } from "next";
import Script from "next/script";
import { preload } from "react-dom";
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
import { Contact } from "@/components/home/contact";
import { SiteFooter } from "@/components/home/site-footer";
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
  The home page is fully React: header, hero (components/ui/orbit-cards-hero.tsx) and
  every section after it (components/home/). site.js still runs Pause all motion,
  the header state and the Alt+G grid; site.css and home.css still style parts of
  the header and hero until Step 2.5.
*/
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
      {[...jsonLd, FAQ_JSONLD].map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <OrbitHero />
        <div className="hp-stage">
          <Marquee />
          <Work />
          <Capabilities />
          <ProcessStory />
          <Experience />
          <About />
          <WaysFaq />
          <Contact />
        </div>
      </main>
      <div className="hp-stage hp-stage--foot">
        <SiteFooter />
      </div>
      {/* Alt+G 8 pt grid overlay (site.js) */}
      <div className="grid-inspector" aria-hidden="true" />
      <HomeReveal />
      <ScrollVars />
      <Script src="/js/site.js" strategy="afterInteractive" />
    </>
  );
}
