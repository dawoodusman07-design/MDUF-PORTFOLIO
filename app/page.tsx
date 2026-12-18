import type { Metadata } from "next";
import { preload } from "react-dom";
import jsonLd from "@/legacy/home-jsonld.json";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { SiteShell } from "@/components/site/site-shell";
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
import { ScrollVars } from "@/components/home/scroll-vars";
import { HashScroll } from "@/components/home/hash-scroll";
import "./site-base.css";
import "@/components/home/home.css";

const SITE = "https://dawood-portfolio.dawoodusman07.workers.dev";
const TITLE = "Muhammad Dawood Usman Farooq | Product designer (UI/UX), fintech & insurance";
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
  The home page is fully React: the shared shell (components/site/: header,
  footer, Pause all motion, Alt+G grid), the hero (components/ui/orbit-cards-hero.tsx)
  and every section after it (components/home/). It no longer loads site.js. Styles:
  app/globals.css (Tailwind), app/site-base.css (tokens, header, buttons, motion
  off) and components/home/home.css. "/" no longer loads public/css/*.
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
      {[...jsonLd, FAQ_JSONLD].map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <SiteShell home>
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
      </SiteShell>
      <HomeReveal />
      <ScrollVars />
      <HashScroll />
    </>
  );
}
