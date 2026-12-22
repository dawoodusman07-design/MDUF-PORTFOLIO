import { ExternalLink } from "lucide-react";
import { EXP_INTRO, ROLES, TRAINING } from "./experience-data";

/*
  Experience (id="experience", cream). At 1024+ the heading stays in view on the
  left while the timeline scrolls; the line fills with scroll (--p from
  scroll-vars.tsx) and each role fades in once. With motion off the line shows
  in full and everything is visible.
*/
export function Experience() {
  return (
    <section className="hp-panel hp-panel--cream" id="experience" aria-labelledby="exp-heading">
      <div className="hp-wrap hp-exp">
        <header className="hp-exp-side" data-rv>
          <p className="hp-eyebrow">Background</p>
          <h2 id="exp-heading" className="hp-title">
            Seven years of design, systems <span className="hp-title-accent">&amp; execution</span>
          </h2>
          <p className="hp-intro hp-exp-intro">{EXP_INTRO}</p>
        </header>

        <div className="hp-exp-main">
          <h3 className="hp-exp-label">Where the experience comes from</h3>
          <div className="hp-tl" data-progress="line">
            <span className="hp-tl-line" aria-hidden="true">
              <span />
            </span>
            <ol className="hp-roles">
              {ROLES.map((r) => (
                <li key={r.org} className="hp-role" data-rv>
                  <span className="hp-role-dot" aria-hidden="true" />
                  <p className="hp-role-meta">
                    <strong>{r.org}</strong> · {r.dates} <span>· {r.place}</span>
                  </p>
                  <h4 className="t-card hp-role-title">{r.title}</h4>
                  {r.products && <p className="hp-role-products">{r.products}</p>}
                  <p className="hp-role-summary">{r.summary}</p>
                  <ul className="hp-role-list">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {r.links && (
                    <ul className="hp-role-links" role="list">
                      {r.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.sr ? <span aria-hidden="true">{l.label}</span> : l.label}
                            {l.sr && <span className="sr-only">{l.sr}</span>}
                            <span className="sr-only"> (opens in a new tab)</span>
                            <ExternalLink aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="hp-means">
                    <span>What it means for you</span> {r.means}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="hp-training" data-rv>
            <h3 className="hp-exp-label" id="training-heading">
              Certification and training
            </h3>
            <ul className="hp-role-list" aria-labelledby="training-heading">
              {TRAINING.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
