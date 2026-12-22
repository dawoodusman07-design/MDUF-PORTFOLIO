import type { Metadata } from "next";
import { SiteShell } from "@/components/site/site-shell";
import { MonogramMark } from "@/components/site/monogram-mark";
import { OG_IMAGE } from "@/lib/page-meta";
import "./site-base.css";
import "@/components/home/home.css";
import "@/components/status/status.css";

/*
  The 404 page (Stage 3.5). Next writes it to out/404.html, which the Worker
  serves for any missing URL (wrangler.jsonc: not_found_handling "404-page").
  Copy and head as the old public/404.html (Next adds the noindex tag itself);
  the mark is the current MD / UF monogram.
*/
export const metadata: Metadata = {
  title: "Page not found | Muhammad Dawood Usman Farooq",
  description: "This page doesn't exist.",
  openGraph: {
    type: "website",
    title: "Page not found | Muhammad Dawood Usman Farooq",
    description: "This page doesn't exist.",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Muhammad Dawood Usman Farooq, Product Designer (UI/UX)" }],
  },
  twitter: { card: "summary_large_image", title: "Page not found | Muhammad Dawood Usman Farooq", description: "This page doesn't exist.", images: [OG_IMAGE] },
};

export default function NotFound() {
  return (
    <SiteShell>
      <div className="hp-stage pg-stage">
        <section className="hp-panel st-panel on-navy" aria-labelledby="page-title">
          <div className="hp-wrap st-inner">
            <MonogramMark className="st-mark" />
            <p className="hp-eyebrow">404</p>
            <h1 id="page-title" className="st-title">
              This page doesn&apos;t exist
            </h1>
            <div className="st-ctas">
              <a className="btn btn-primary" href="/">
                Home
              </a>
              <a className="btn btn-ghost" href="/work/">
                Work
              </a>
              <a className="btn btn-ghost" href="/#contact">
                Contact
              </a>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
