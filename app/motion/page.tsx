import type { Metadata } from "next";
import head from "@/legacy/pages/motion.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero, CtaBand } from "@/components/site/page-parts";
import { MotionGallery } from "@/components/motion/motion-gallery";
import { MotionGrid } from "@/components/motion/motion-grid";
import { HomeReveal } from "@/components/home/reveal";
import "../site-base.css";
import "@/components/home/home.css";
import "@/components/motion/motion.css";

/*
  /motion/ (Stage 3.3): page hero, the 3D ring gallery (768+, motion on) and the
  plain project grid. Client work stays hidden until Dawood confirms it
  (components/motion/motion-data.ts). Head and JSON-LD: legacy/pages/motion.json.
*/
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function MotionPage() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/work/">
        <div className="hp-stage pg-stage">
          <PageHero
            eyebrow="Motion & video"
            lead="Motion &"
            accent="video craft"
            intro="Selected motion design, feature walkthroughs, 2D explainer videos and video editing."
          />
          <MotionGallery />
          <MotionGrid />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
