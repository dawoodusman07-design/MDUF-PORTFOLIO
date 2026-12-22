import { Sparkles } from "lucide-react";
import { PHASES, PROCESS_KEY } from "./process-data";
import { PhaseIndex } from "./phase-index";
import "./process.css";

/*
  The 14 steps, all open, as one ordered list per phase. Each step: number,
  title, What I do, What it produces, and a separate navy band for Where AI helps
  (the Claude line). Copy: process-data.ts (unchanged from the old page).
*/
export function ProcessSteps() {
  return (
    <section className="hp-panel hp-panel--cream pg-section pr" aria-label="All 14 steps">
      <div className="hp-wrap pr-grid">
        <PhaseIndex />
        <div className="pr-main">
          <div className="pr-key" data-rv>
            <p>
              <strong>{PROCESS_KEY.strong}</strong> {PROCESS_KEY.rest}
            </p>
            <p className="pr-key-ai">{PROCESS_KEY.ai}</p>
          </div>
          {PHASES.map((p) => (
            <section key={p.id} id={p.id} className="pr-phase" aria-labelledby={`${p.id}-h`}>
              <header className="pr-phase-head" data-rv>
                <p className="pr-kicker">{p.kicker}</p>
                <h2 id={`${p.id}-h`} className="t-large">
                  {p.name}
                </h2>
                <p className="pr-phase-label">{p.label}</p>
              </header>
              <ol className="pr-steps" role="list">
                {p.steps.map((s) => (
                  <li key={s.n} className="pr-step" data-rv>
                    <span className="pr-num" aria-hidden="true">
                      {s.n}
                    </span>
                    <div className="pr-step-body">
                      <h3 className="t-card pr-step-title">
                        <span className="sr-only">Step {s.n}: </span>
                        {s.title}
                      </h3>
                      <dl className="pr-dl">
                        <div>
                          <dt className="t-label">What I do</dt>
                          <dd>{s.doing}</dd>
                        </div>
                        <div>
                          <dt className="t-label">What it produces</dt>
                          <dd>{s.output}</dd>
                        </div>
                        <div className="pr-ai">
                          <dt className="t-label">
                            <Sparkles aria-hidden="true" />
                            Where AI helps
                          </dt>
                          <dd>{s.ai}</dd>
                        </div>
                      </dl>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
