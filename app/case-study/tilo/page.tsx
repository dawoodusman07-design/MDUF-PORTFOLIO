import type { Metadata } from "next";
import head from "@/legacy/pages/case-study-tilo.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand } from "@/components/site/page-parts";
import { TiloCaseStudy } from "@/components/case-study/tilo";
import { NextCase } from "@/components/case-study/next-case";
import { HomeReveal } from "@/components/home/reveal";
import "../../site-base.css";
import "@/components/home/home.css";

/*
  /case-study/tilo/ (Stage 3.12). Same structure as /case-study/neeo-wallet/.
  Head and JSON-LD (CreativeWork plus the site's Person): legacy/pages/case-study-tilo.json.
*/
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function TiloPage() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/work/">
        <div className="hp-stage pg-stage">
          <TiloCaseStudy />
          <NextCase id="neeo-wallet" />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
