import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { SectionHead } from "./section-head";
import { TiltList } from "./tilt";
import { ToolPlates } from "./tool-plates";
import {
  CAP_CARDS,
  SPECIALISATIONS,
  STACK_ROWS,
  TOOLS_INTRO,
  TOOLS_INTRO_END,
} from "./capabilities-data";

export function Capabilities() {
  return (
    <section className="hp-panel hp-panel--cream" id="services" aria-labelledby="cap-heading">
      <div className="hp-wrap">
        <SectionHead
          id="cap-heading"
          eyebrow="Services & Capabilities"
          lead="Product design &"
          accent={<><span className="hp-nowrap">front-end</span> prototyping</>}
          intro="I design fintech and insurance products end to end, from the first journey map to a working prototype developers can build from, and keep improving them after launch."
        />

        {/* Four capability cards: 4 across at 1440+, 2×2 at 768, stacked at 390. */}
        <TiltList className="hp-cap-grid">
          {CAP_CARDS.map((c, i) => (
            <li key={c.title} className="hp-cap" data-rv data-tilt style={{ ["--i" as string]: i }}>
              <h3 className="hp-cap-title">{c.title}</h3>
              <p className="hp-cap-text">{c.body}</p>
              {c.link && (
                <a className="hp-arrow" href={c.link.href}>
                  <span>{c.link.label}</span>
                  <ArrowRight aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </TiltList>

        {/* Tools: five stacked plates, the prototype-stack table and the ownership note. */}
        <section className="hp-tools" aria-labelledby="tools-heading">
          <header className="hp-head">
            <div className="hp-head-main" data-rv>
              <p className="hp-eyebrow">Tools I design with</p>
              <h3 id="tools-heading" className="hp-subtitle">
                From design to <span className="hp-title-accent">working prototypes</span>
              </h3>
            </div>
            <p className="hp-intro" data-rv>
              {TOOLS_INTRO} <strong>{TOOLS_INTRO_END}</strong>
            </p>
          </header>

          <ToolPlates />

          <details className="hp-disclosure" id="prototype-stack" data-rv>
            <summary>
              <span id="stack-choice-heading">How I choose a prototype stack</span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <div className="hp-disclosure-body">
              <p>A prototype only has to prove the interaction, so I pick the lightest stack that does that and that the engineers can read.</p>
              <table className="hp-table" aria-labelledby="stack-choice-heading">
                <thead>
                  <tr>
                    <th scope="col">What I am prototyping</th>
                    <th scope="col">What I reach for</th>
                  </tr>
                </thead>
                <tbody>
                  {STACK_ROWS.map(([what, use]) => (
                    <tr key={what}>
                      <th scope="row">{what}</th>
                      <td>{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="hp-note">AI tools speed up the work; the design decisions are mine.</p>
            </div>
          </details>
          <p className="hp-note" data-rv>
            Tools I use in my work. Product names belong to their owners.
          </p>
        </section>

        {/* Specialisations & skills: the brief's nine and the hero ring's eight, merged. */}
        <div className="hp-spec">
          <h3 id="spec-heading" className="hp-subtitle" data-rv>
            Specialisations <span className="hp-title-accent">&amp; skills</span>
          </h3>
          <ul className="hp-spec-list" aria-labelledby="spec-heading">
            {SPECIALISATIONS.map((s, i) => (
              <li key={s.name} data-rv style={{ ["--i" as string]: i % 3 }}>
                <Check aria-hidden="true" />
                <span>
                  <strong>{s.name}</strong>
                  {s.line && <span>{s.line}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
