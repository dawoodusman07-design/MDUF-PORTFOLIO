import type { Metadata } from "next";
import head from "@/legacy/pages/process.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero, CtaBand } from "@/components/site/page-parts";
import { ProcessSteps } from "@/components/process/process-steps";
import { HomeReveal } from "@/components/home/reveal";
import "../site-base.css";
import "@/components/home/home.css";

/*
  /process/ (Stage 3.3). All 14 steps open, a phase index that follows the
  scroll, and the Claude line on its own band (brief, "/process/ page").
  Head and HowTo JSON-LD: legacy/pages/process.json, unchanged.
*/
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/process/">
        <div className="hp-stage pg-stage">
          <PageHero
            eyebrow="Process"
            lead="My product design"
            accent="process"
            intro="AI speeds up the repetitive parts. The design decisions, research judgement and stakeholder alignment stay with me."
          />
          <ProcessSteps />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
