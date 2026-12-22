import { ArrowRight } from "lucide-react";

/* Phases and step titles exactly as on /process/. */
const PHASES = [
  { id: "discover", n: "01", range: "01–03", name: "Discover", label: "Understand the problem",
    steps: [["01", "Brief and goals"], ["02", "Research"], ["03", "User flows and IA"]] },
  { id: "design", n: "02", range: "04–08", name: "Design in Figma", label: "Shape the screens and the system",
    steps: [["04", "Wireframes"], ["05", "Design tokens"], ["06", "Components"], ["07", "High-fidelity UI"], ["08", "Responsive layouts"]] },
  { id: "build", n: "03", range: "09–12", name: "Build with Claude", label: "Turn the design into a working prototype",
    steps: [["09", "Figma to Claude"], ["10", "HTML prototype"], ["11", "Device testing"], ["12", "Review and iterate"]] },
  { id: "ship", n: "04", range: "13–14", name: "Ship", label: "Hand off and keep improving",
    steps: [["13", "Developer handoff"], ["14", "QA and iterate"]] },
] as const;

/*
  How I work (id="process"). At 1024+ with motion on, the section is a tall
  scroller with a sticky stage: the phase index on the left fills as you scroll
  and one phase card at a time is shown on the right (scroll-vars.tsx sets --p and
  data-active). Under 1024, with prefers-reduced-motion or with "Pause all
  motion", nothing is pinned: the four cards stack, with a line that draws beside
  them (or shows in full when motion is off). The markup is the same in both.
*/
export function ProcessStory() {
  return (
    <section className="hp-panel hp-panel--navy hp-panel--proc on-navy" id="process" aria-labelledby="proc-heading">
      <div className="hp-proc" data-progress="pin" data-steps={PHASES.length} data-active="0">
        <div className="hp-proc-pin" data-pin>
          <div className="hp-wrap hp-proc-grid">
            <div className="hp-proc-side">
              <header data-rv>
                <p className="hp-eyebrow">Process</p>
                <h2 id="proc-heading" className="hp-title">
                  My product design <span className="hp-title-accent">process</span>
                </h2>
                <p className="hp-intro hp-proc-intro">
                  AI speeds up the repetitive parts. The design decisions, research judgement and stakeholder alignment stay with me.
                </p>
              </header>

              <nav className="hp-proc-nav" aria-label="Process phases" data-rv>
                <span className="hp-proc-rail" aria-hidden="true">
                  <span />
                </span>
                <ol>
                  {PHASES.map((p, i) => (
                    <li key={p.id} data-i={i}>
                      <a href={`#phase-${p.id}`} data-pin-go={i}>
                        <span className="hp-proc-range">{p.range}</span>
                        <span className="hp-proc-name">{p.name}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <a className="hp-arrow hp-arrow--navy" href="/process/" data-rv>
                <span>See all 14 steps</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>

            <div className="hp-proc-stack" data-progress="line">
              <span className="hp-proc-line" aria-hidden="true">
                <span />
              </span>
              <ol className="hp-proc-cards">
              {PHASES.map((p, i) => (
                <li key={p.id} id={`phase-${p.id}`} className="hp-proc-card" data-i={i} tabIndex={-1} aria-labelledby={`phase-${p.id}-h`} data-rv>
                  <span className="hp-proc-ghost" aria-hidden="true">
                    {p.n}
                  </span>
                  <p className="hp-proc-kicker">
                    Phase {p.n} · Steps {p.range}
                  </p>
                  <h3 id={`phase-${p.id}-h`} className="t-large hp-proc-title">
                    {p.name}
                  </h3>
                  <p className="hp-proc-label">{p.label}</p>
                  <ol className="hp-proc-steps">
                    {p.steps.map(([n, t]) => (
                      <li key={n}>
                        <span aria-hidden="true">{n}</span>
                        {t}
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
