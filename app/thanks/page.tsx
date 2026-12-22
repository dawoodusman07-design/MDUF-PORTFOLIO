import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/site/site-shell";
import "../site-base.css";
import "@/components/home/home.css";
import "@/components/status/status.css";

/*
  /thanks/ (Stage 3.5): where the contact form lands after sending. Same copy as
  the old static page; the heading lost its full stop (sentence-case rule).
  Head as before: title and noindex only.
*/
export const metadata: Metadata = {
  title: "Message sent | Muhammad Dawood Usman Farooq",
  description: "Your message to Muhammad Dawood Usman Farooq has been sent.",
  robots: { index: false },
};

export default function ThanksPage() {
  return (
    <SiteShell>
      <div className="hp-stage pg-stage">
        <section className="hp-panel st-panel on-navy" aria-labelledby="st-title">
          <div className="hp-wrap st-inner">
            <h1 id="st-title" className="st-title">
              Thanks, your message has been sent
            </h1>
            <p className="st-text">I&apos;ll reply by email.</p>
            <div className="st-ctas">
              <a className="btn btn-primary" href="/">
                Back to the home page
              </a>
              <a className="btn btn-ghost" href="https://wa.me/923218876265" target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
