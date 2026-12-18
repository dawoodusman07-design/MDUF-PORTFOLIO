import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { SectionHead } from "./section-head";
import { TiltList } from "./tilt";
import { GroupsDisclosure } from "./groups-disclosure";
import {
  CAP_CARDS,
  PIPELINE,
  PIPELINE_TEXT,
  SPECIALISATIONS,
  STACK_ROWS,
  TOOL_GROUPS,
} from "./capabilities-data";

/*
  The 3D stack (Figma frame, code panel, working prototype). Decorative, so it is
  hidden from screen readers: the pipeline list beside it carries the same
  meaning in text. Shown at 1024+ only; its layers separate in depth as the
  section scrolls (--p from scroll-vars.tsx). Smaller screens get the flat
  pipeline alone.
*/
function Stack() {
  return (
    <div className="hp-stack" data-progress="enter" aria-hidden="true">
      <div className="hp-stack-glow" />
      <div className="hp-stack-3d">
        <div className="hp-layer hp-layer--figma" style={{ ["--z" as string]: 0 }}>
          <span className="hp-fg-bar" />
          <span className="hp-fg-sw">
            <i style={{ background: "#0A1628" }} />
            <i style={{ background: "#1C3356" }} />
            <i style={{ background: "#F7941D" }} />
            <i style={{ background: "#FBF9F1" }} />
          </span>
          <span className="hp-fg-line" />
          <span className="hp-fg-line hp-fg-line--short" />
          <span className="hp-fg-comps">
            <i />
            <i />
            <i className="is-accent" />
          </span>
        </div>
        <div className="hp-layer hp-layer--code" style={{ ["--z" as string]: 1 }}>
          <pre className="hp-code">
            <code>
              <b>&lt;label</b> <em>for</em>=<s>&quot;email&quot;</s>
              <b>&gt;</b>Email<b>&lt;/label&gt;</b>
              {"\n"}
              <b>&lt;input</b> <em>id</em>=<s>&quot;email&quot;</s> <em>type</em>=<s>&quot;email&quot;</s>
              <b>&gt;</b>
              {"\n"}
              <b>&lt;button</b> <em>class</em>=<s>&quot;btn-primary&quot;</s>
              <b>&gt;</b>
              {"\n  "}Continue{"\n"}
              <b>&lt;/button&gt;</b>
            </code>
          </pre>
        </div>
        <div className="hp-layer hp-layer--phone" style={{ ["--z" as string]: 2 }}>
          <span className="hp-ph">
            <span className="hp-ph-notch" />
            <span className="hp-ph-title" />
            <span className="hp-ph-label" />
            <span className="hp-ph-input" />
            <span className="hp-ph-label" />
            <span className="hp-ph-input" />
            <span className="hp-ph-btn" />
          </span>
        </div>
      </div>
      <ol className="hp-stack-legend">
        <li>01 · Figma frame</li>
        <li>02 · Claude / Claude Code</li>
        <li>03 · Working prototype</li>
      </ol>
    </div>
  );
}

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

        {/* Tools: pipeline with the 3D stack (1024+), supporting tools, tool groups, stack table. */}
        <section className="hp-tools" aria-labelledby="tools-heading">
          <header className="hp-subhead" data-rv>
            <p className="hp-eyebrow">Tools I design with</p>
            <h3 id="tools-heading" className="hp-subtitle">
              From design to <span className="hp-title-accent">working prototypes</span>
            </h3>
          </header>

          <div className="hp-pipe-layout">
            <div className="hp-pipe-col">
              <ol className="hp-pipe" aria-label="Pipeline">
                {PIPELINE.map((s, i) => (
                  <li key={s.n} className="hp-pipe-step" data-rv style={{ ["--i" as string]: i }}>
                    <span className="hp-pipe-n" aria-hidden="true">
                      {s.n}
                    </span>
                    <span className="hp-pipe-body">
                      <strong>{s.name}</strong>
                      <span>{s.line}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="hp-pipe-text" data-rv>
                {PIPELINE_TEXT}
              </p>
              <p className="hp-note" data-rv>
                Tools I use in my work. Product names belong to their owners.
              </p>
            </div>
            <Stack />
          </div>

          <GroupsDisclosure>
            <summary>
              <h4 className="hp-mini-title">Every tool, by stage</h4>
              <ChevronDown aria-hidden="true" />
            </summary>
            <div className="hp-groups-grid">
              {TOOL_GROUPS.map((g) => (
                <section key={g.stage} id={"id" in g ? g.id : undefined} className="hp-group" aria-label={g.stage}>
                  {/* Decorative: the heading below names the stage. 256 px source for 1x, 512 px for 2x and up. */}
                  <img
                    className="hp-group-icon"
                    src={`/images/icons/stages/${g.icon}-256.webp`}
                    srcSet={`/images/icons/stages/${g.icon}-256.webp 256w, /images/icons/stages/${g.icon}-512.webp 512w`}
                    sizes="(min-width: 768px) 72px, 56px"
                    width={72}
                    height={72}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <h5 className="hp-group-title">{g.stage}</h5>
                  <ul>
                    {g.tools.map((t) => (
                      <li key={t.name}>
                        <strong>{t.name}</strong> <span>{t.line}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </GroupsDisclosure>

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
