import { ArrowDown, Plus } from "lucide-react";
import { SectionHead } from "./section-head";
import { FAQS } from "./faq-data";

const WAYS = [
  {
    title: "Full-time or remote role",
    body: "Product designer for fintech, insurance or SaaS teams.",
  },
  {
    title: "Consulting",
    body: "A defined piece of work: a journey redesign, a design system, or a working prototype.",
  },
  {
    title: "UX and conversion audit",
    body: "A review of one product or journey using heatmaps, analytics and usability heuristics, with prioritised fixes.",
  },
];

/*
  Ways to work with me and the FAQ share one cream panel. Ways: three equal
  cards, no numbers (the options are not a sequence), each with "Get in touch"
  to #contact at the bottom. FAQ: native <details name="faq">, so only one
  answer is open at a time and the keyboard works without script. The FAQPage
  JSON-LD is built from the same list (faq-data.ts).
*/
export function WaysFaq() {
  return (
    <>
      <section
        className="hp-panel hp-panel--cream"
        id="working-together"
        aria-labelledby="wt-heading"
      >
        <div className="hp-wrap">
          <SectionHead
            id="wt-heading"
            eyebrow="Working together"
            lead="Ways to work"
            accent="with me"
          />
          <ul className="hp-ways" role="list">
            {WAYS.map((w, i) => (
              <li
                key={w.title}
                className="hp-way"
                data-rv
                style={{ ["--i" as string]: i }}
              >
                <h3 className="t-card hp-cap-title">{w.title}</h3>
                <p className="hp-cap-text">{w.body}</p>
                <a className="btn btn-primary" href="#contact">
                  <span>Get in touch</span>
                  <span className="sr-only">: {w.title}</span>
                  <ArrowDown aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="hp-panel hp-panel--cream hp-panel--faq"
        id="faq"
        aria-labelledby="faq-heading"
      >
        <div className="hp-wrap hp-faq">
          <header className="hp-faq-head" data-rv>
            <p className="hp-eyebrow">FAQ</p>
            <h2 id="faq-heading" className="hp-title">
              Frequently asked{" "}
              <span className="hp-title-accent">questions</span>
            </h2>
          </header>
          <div className="hp-faq-list" data-rv>
            {FAQS.map((f) => (
              <details key={f.q} className="hp-faq-item" name="faq">
                <summary>
                  <h3>{f.q}</h3>
                  <Plus aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
