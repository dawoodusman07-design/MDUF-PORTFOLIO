import type { Metadata } from "next";
import head from "@/legacy/pages/cv.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand } from "@/components/site/page-parts";
import { CvPage } from "@/components/cv/cv-page";
import { HomeReveal } from "@/components/home/reveal";
import "../site-base.css";
import "@/components/home/home.css";

/* /cv/ (Stage 3.5). Head and Person JSON-LD: legacy/pages/cv.json, unchanged. */
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function CvRoute() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/cv/">
        <div className="hp-stage pg-stage">
          <CvPage />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
