import type { CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/page-parts";
import "./services.css";

/*
  /services/product-design/ (Stage 3.5). Copy from the old static page, with the
  H1 in sentence case and first person in the steps. Head and JSON-LD:
  legacy/pages/services-product-design.json.
*/
const RECEIVE = [
  "User flows & IA",
  "Wireframes & hi-fi UI",
  "3-tier Figma design tokens",
  "Working HTML prototypes",
  "Responsive 375 / 768 / 1440 frames",
  "WCAG 2.2 AA contrast & states",
  "Lottie micro-interactions",
  "Developer handoff specs",
];

const STEPS = [
  {
    n: "01",
    h: "Understand",
    p: "I learn who uses the product, what the business needs from it, and what cannot change.",
    need: "Access to the product or the idea, and the person who makes decisions.",
    get: "A short brief of the problem you and I agree to solve.",
  },
  {
    n: "02",
    h: "Map",
    p: "I map the journey before drawing a screen, and cut the steps your users should never have to take.",
    need: "Feedback on the journey map.",
    get: "Approved user flows.",
  },
  {
    n: "03",
    h: "Design and prototype",
    p: "Wireframes first, then high-fidelity screens at phone and desktop sizes. I use AI tools to explore more options and turn the chosen direction into a clickable prototype sooner.",
    need: "One set of combined feedback per revision round.",
    get: "Approved designs and a prototype you can click through.",
  },
  {
    n: "04",
    h: "Test, hand off, improve",
    p: "I check the prototype with real users where possible, prepare everything your developers need, and after launch use heatmaps and analytics to find what to improve next.",
    need: "Your developers' preferred handoff format, and access to analytics after launch.",
    get: "Developer-ready files, plus components and tokens if a design system is in scope.",
  },
];

export function ProductDesignPage() {
  return (
    <>
      <PageHero
        eyebrow="Product design"
        lead="Product design (UI/UX) &"
        accent="design systems"
        intro="End-to-end UX/UI design for fintech, insurance, and SaaS teams: user flows, Figma design token systems, working HTML prototypes, and developer handoff."
      >
        <div className="sv-hero-cta" data-rv>
          <a className="btn btn-primary" href="/#contact">
            Get in touch
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      <section className="hp-panel hp-panel--cream pg-section" id="receive" aria-labelledby="receive-heading">
        <div className="hp-wrap">
          <h2 id="receive-heading" className="hp-title" data-rv>
            What you <span className="hp-title-accent">receive</span>
          </h2>
          <ul className="sv-receive" role="list">
            {RECEIVE.map((r, i) => (
              <li key={r} data-rv style={{ "--i": i % 3 } as CSSProperties}>
                <Check aria-hidden="true" />
                {r}
              </li>
            ))}
            <li className="sv-receive-wide" data-rv>
              <Check aria-hidden="true" />
              <p>
                Conversion optimisation <span>— heatmap analysis in Microsoft Clarity, behaviour data in Google Analytics and page variants in VWO, with the design changes that follow.</span>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="hp-panel hp-panel--navy900 pg-section on-navy" id="how" aria-labelledby="how-heading">
        <div className="hp-wrap">
          <p className="hp-eyebrow" data-rv>
            Process
          </p>
          <h2 id="how-heading" className="hp-title" data-rv>
            My product design <span className="hp-title-accent">process</span>
          </h2>
          <p className="hp-intro sv-lead" data-rv>
            AI tools speed up research, exploration and prototyping. The judgement calls, the research conclusions and the conversations with your team stay with me.
          </p>
          <ol className="sv-steps" role="list">
            {STEPS.map((s, i) => (
              <li key={s.n} className="sv-step" data-rv style={{ "--i": i % 2 } as CSSProperties}>
                <span className="sv-num" aria-hidden="true">
                  {s.n}
                </span>
                <h3 className="t-card">{s.h}</h3>
                <p>{s.p}</p>
                <dl>
                  <div>
                    <dt className="t-label">What I need from you</dt>
                    <dd>{s.need}</dd>
                  </div>
                  <div>
                    <dt className="t-label">You get</dt>
                    <dd>{s.get}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
