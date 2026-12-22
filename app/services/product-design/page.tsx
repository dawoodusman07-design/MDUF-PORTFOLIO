import type { Metadata } from "next";
import head from "@/legacy/pages/services-product-design.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { CtaBand } from "@/components/site/page-parts";
import { ProductDesignPage } from "@/components/services/product-design";
import { HomeReveal } from "@/components/home/reveal";
import "../../site-base.css";
import "@/components/home/home.css";

/* /services/product-design/ (Stage 3.5). Head, Person and WebSite JSON-LD: legacy/pages/services-product-design.json, unchanged. */
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

export default function ProductDesignRoute() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="#services">
        <div className="hp-stage pg-stage">
          <ProductDesignPage />
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
