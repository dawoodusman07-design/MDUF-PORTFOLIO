import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { TOOL_STAGES } from "./capabilities-data";

/*
  "Tools I design with": five stacked plates, one per stage. Each shows the same
  Email / Continue form at that stage. The visuals are decorative (aria-hidden,
  nothing focusable) and are finished by default: reveal.tsx plays each one once
  ([data-play]) when it comes into view.

  Stacking (1024+ wide, 760+ tall, motion on) is switched on by plate-stack.ts
  through data-stack on the list. A sticky plate has no fixed place in the page,
  so every plate has a zero-height, non-sticky .hp-plate-at in front of it: it
  marks where the plate sits in the flow and carries the stage's id.

  Tools: from 768 up a plain list with every description. Below 768 a native
  <details>, closed by default, with the tool names in its summary; only one of
  the two is displayed. Open, each description shows under its name, yet nothing
  is announced twice: the summary holds the names, the list holds the descriptions,
  and each leaves an invisible CSS copy of the other's text (data-line, data-name)
  so both lay out the same, one on top of the other (home.css, .hp-fold).
*/
const T = ({ children }: { children: ReactNode }) => <b>{children}</b>;
const V = ({ children }: { children: ReactNode }) => <s>{children}</s>;

const CODE: ReactNode[] = [
  <><T>&lt;label</T> for=<V>&quot;email&quot;</V><T>&gt;</T>Email<T>&lt;/label&gt;</T></>,
  <><T>&lt;input</T> id=<V>&quot;email&quot;</V> type=<V>&quot;email&quot;</V><T>&gt;</T></>,
  <><T>&lt;button</T> class=<V>&quot;btn-primary&quot;</V><T>&gt;</T></>,
  <>{"  Continue"}</>,
  <T>&lt;/button&gt;</T>,
];

const VISUALS: Record<(typeof TOOL_STAGES)[number]["icon"], ReactNode> = {
  design: (
    <div className="hp-v-frame">
      <svg width="100%" height="100%">
        <rect width="100%" height="100%" pathLength={1} />
      </svg>
      <i /><i /><i /><i />
      <span className="hp-v-label">Email</span>
      <span className="hp-v-input" />
      <span className="hp-v-gap" />
      <span className="hp-v-btn">Continue</span>
    </div>
  ),
  "build-ai": (
    <pre className="hp-v-code">
      {CODE.map((line, i) => (
        <span key={i} style={{ ["--n" as string]: i }}>{line}</span>
      ))}
    </pre>
  ),
  ship: (
    <div className="hp-v-phone">
      <div>
        <span className="hp-v-notch" />
        <span className="hp-v-label">Email</span>
        <span className="hp-v-input is-focused" />
        <span className="hp-v-btn">Continue</span>
      </div>
    </div>
  ),
  measure: (
    <div className="hp-v-pages">
      {["Page A", "Page B"].map((page, i) => (
        <div key={page} style={{ ["--n" as string]: i }}>
          <span className="hp-v-page-name">{page}</span>
          <div className="hp-v-page">
            <span className="hp-v-label">Email</span>
            <span className="hp-v-input" />
            <span className="hp-v-btn" />
            <span className="hp-v-heat" />
          </div>
        </div>
      ))}
    </div>
  ),
  motion: (
    <svg className="hp-v-curve" viewBox="0 0 300 180" width="272" fill="none">
      <path className="hp-v-axes" d="M284 164H16V16" />
      <path className="hp-v-line" d="M16 164C78 16 102 16 284 16" pathLength={1} />
      <path className="hp-v-handles" d="M16 164 78 16M284 16H102" />
      <circle className="hp-v-knob" cx="78" cy="16" r="6" />
      <circle className="hp-v-knob" cx="102" cy="16" r="6" />
      <circle cx="16" cy="164" r="7" fill="#fff" />
      <circle cx="284" cy="16" r="7" fill="#fff" />
    </svg>
  ),
};

export function ToolPlates() {
  return (
    <ol className="hp-plates" role="list" aria-label="Every tool, by stage" data-plates>
      {TOOL_STAGES.map((s, i) => (
        <li key={s.stage} role="listitem" style={{ ["--n" as string]: i }}>
          <span className="hp-plate-at" id={"id" in s ? s.id : undefined} data-plate-at />
          <div className={`hp-plate hp-plate--${s.icon}`} data-plate data-rv>
            <div className="hp-plate-stage">
              {/* Decorative: the heading names the stage. 256 px source for 1x, 512 px for 2x and up. */}
              <img
                src={`/images/icons/stages/${s.icon}-256.webp`}
                srcSet={`/images/icons/stages/${s.icon}-256.webp 256w, /images/icons/stages/${s.icon}-512.webp 512w`}
                sizes="64px"
                width={64}
                height={64}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div>
                <h4>{s.stage}</h4>
                {"step" in s && <p>{s.step}</p>}
              </div>
            </div>
            <ul className="hp-plate-tools">
              {s.tools.map((t) => (
                <li key={t.name}>
                  <strong>{t.name}</strong> <span>{t.line}</span>
                </li>
              ))}
            </ul>
            <details className="hp-fold">
              <summary>
                <span className="hp-fold-names">
                  {s.tools.map((t, n) => (
                    <span key={t.name} data-line={t.line}>
                      <strong>{t.name}</strong>
                      {n < s.tools.length - 1 && <i>, </i>}
                    </span>
                  ))}
                </span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <ul>
                {s.tools.map((t) => (
                  <li key={t.name} data-name={t.name}>
                    <span>{t.line}</span>
                  </li>
                ))}
              </ul>
            </details>
            <div className="hp-plate-visual" aria-hidden="true" data-play>
              {VISUALS[s.icon]}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
