import type { Metadata } from "next";
import head from "@/legacy/pages/case-study-neeo-wallet.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand } from "@/components/site/page-parts";
import { NeeoWalletCaseStudy } from "@/components/case-study/neeo-wallet";
import { NextCase } from "@/components/case-study/next-case";
import { HomeReveal } from "@/components/home/reveal";
import "../../site-base.css";
import "@/components/home/home.css";

/*
  /case-study/neeo-wallet/ (Stage 3.4). Head and Person JSON-LD:
  legacy/pages/case-study-neeo-wallet.json, unchanged from the old static page.
*/
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function NeeoWalletPage() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/work/">
        <div className="hp-stage pg-stage">
          <NeeoWalletCaseStudy />
          <NextCase id="tilo" />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
