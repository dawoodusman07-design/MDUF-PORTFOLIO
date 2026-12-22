import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./pages.css";

/*
  Building blocks for the inner pages (Stage 3.3 on): the page hero (eyebrow,
  two-tone H1, lead) and the closing "Get in touch" band. Both sit on the navy
  stage as rounded panels, like the home sections.
*/
export function PageHero({ eyebrow, lead, accent, intro, children }: { eyebrow: string; lead: string; accent: string; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="hp-panel hp-panel--navy900 pg-hero on-navy" aria-labelledby="page-title">
      <div className="hp-wrap">
        <p className="hp-eyebrow" data-rv>
          {eyebrow}
        </p>
        <h1 id="page-title" className="t-h1 pg-title" data-rv>
          {lead} <span className="hp-title-accent">{accent}</span>
        </h1>
        <p className="pg-lead" data-rv>
          {intro}
        </p>
        {children}
      </div>
    </section>
  );
}

const WA = "https://wa.me/923218876265";

/* The old pages' closing band, same copy. */
export function CtaBand() {
  return (
    <section className="hp-panel hp-panel--navy pg-cta on-navy" aria-labelledby="cta-heading">
      <div className="hp-wrap pg-cta-inner" data-rv>
        <div>
          <h2 id="cta-heading" className="hp-title">
            Get in <span className="hp-title-accent">touch</span>
          </h2>
          <p className="hp-intro pg-cta-text">
            Hiring for a product design role, or need help with a fintech or insurance product? Email is quickest, and WhatsApp works too.
          </p>
        </div>
        <div className="pg-cta-btns">
          <a className="btn btn-primary" href="/#contact">
            Get in touch
            <ArrowRight aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href={WA} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp
            <ArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
