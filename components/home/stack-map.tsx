import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { STACK_CLOSED_LINE, STACK_ROWS } from "./capabilities-data";

/*
  "How I choose a prototype stack": a native <details> with a connection map.
  Each project type runs along a line to its base technology (navy) and on to the
  layer on top (peach). Tailwind is one block shared by the first three rows.

  What a screen reader gets is only the text: per item the project type and its
  complete stack (.hp-map-full). Everything drawn (lines, drawings, navy and peach
  blocks) is aria-hidden, so nothing is announced twice. The shared Tailwind block
  has to sit in the list's grid to span its rows, hence the hidden <li>.

  Lines are borders on the navy block's own ::before and ::after, so they always
  meet its middle, also when its text wraps. Layouts and motion: home.css, .hp-map.
*/
const SAND = "#B9B096"; // placeholder lines in the drawings

const Browser = ({ children }: { children: ReactNode }) => (
  <svg viewBox="20 10 200 176" preserveAspectRatio="xMidYMax meet">
    <rect x="20" y="14" width="200" height="160" rx="12" fill="#fff" stroke="var(--navy-900)" strokeOpacity=".18" />
    <circle cx="34" cy="26" r="3" fill="var(--accent)" />
    <circle cx="44" cy="26" r="3" fill={SAND} />
    <circle cx="54" cy="26" r="3" fill={SAND} />
    <path d="M20 38H220" stroke="var(--line)" />
    {children}
  </svg>
);

const DRAWINGS: Record<(typeof STACK_ROWS)[number]["kind"], ReactNode> = {
  page: (
    <Browser>
      <path d="M40 54h88a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4ZM40 72h64a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H40a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z" fill="var(--navy-900)" />
      <rect x="36" y="94" width="84" height="5" rx="2" fill={SAND} />
      <rect x="36" y="104" width="68" height="5" rx="2" fill={SAND} />
      <rect x="36" y="120" width="48" height="16" rx="8" fill="var(--accent)" />
      <circle cx="176" cy="96" r="30" fill="var(--orange-200)" />
      <path d="M146 96a30 30 0 0 1 60 0z" fill="var(--accent)" />
    </Browser>
  ),
  dashboard: (
    <Browser>
      <path d="M20 38H60V174H32A12 12 0 0 1 20 162Z" fill="var(--navy-900)" />
      <rect x="30" y="52" width="20" height="5" rx="2" fill="var(--accent)" />
      <rect x="30" y="66" width="20" height="5" rx="2" fill="#8B9AB1" />
      <rect x="30" y="80" width="20" height="5" rx="2" fill="#8B9AB1" />
      {[[72, 36], [144, 30]].map(([x, w]) => (
        <g key={x}>
          <rect x={x} y="50" width="62" height="34" rx="6" fill="var(--bg-3)" />
          <rect x={x + 8} y="58" width="24" height="5" rx="2" fill={SAND} />
          <rect x={x + 8} y="69" width={w} height="8" rx="3" fill="var(--navy-900)" />
        </g>
      ))}
      <rect x="72" y="94" width="134" height="76" rx="6" fill="var(--bg)" />
      {[22, 34, 28, 52, 40].map((h, i) => (
        <rect key={h} x={84 + i * 24} y={160 - h} width="14" height={h} rx="3" fill={i === 3 ? "var(--accent)" : "var(--navy-700)"} />
      ))}
    </Browser>
  ),
  shop: (
    <Browser>
      <rect x="36" y="48" width="168" height="14" rx="7" fill="var(--bg-3)" />
      <circle cx="46" cy="55" r="3" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" />
      <rect x="54" y="53" width="60" height="4" rx="2" fill={SAND} />
      {["var(--orange-200)", "var(--navy-700)", "var(--line)"].map((fill, i) => (
        <g key={fill} transform={`translate(${36 + i * 59} 72)`}>
          <rect width="50" height="58" rx="8" fill={fill} />
          <rect y="64" width="34" height="5" rx="2" fill="var(--navy-900)" />
          <rect y="74" width="22" height="5" rx="2" fill="var(--accent)" />
        </g>
      ))}
    </Browser>
  ),
  mobile: (
    <svg viewBox="40 6 160 150" preserveAspectRatio="xMidYMax meet">
      <rect x="76" y="10" width="88" height="170" rx="18" fill="var(--navy-950)" />
      <rect x="82" y="16" width="76" height="170" rx="13" fill="#fff" />
      <rect x="106" y="21" width="28" height="7" rx="3.5" fill="var(--navy-950)" />
      <rect x="92" y="40" width="40" height="8" rx="3" fill="var(--navy-900)" />
      <rect x="92" y="56" width="56" height="38" rx="8" fill="var(--accent)" />
      <rect x="92" y="102" width="25" height="25" rx="7" fill="var(--orange-200)" />
      <rect x="123" y="102" width="25" height="25" rx="7" fill="var(--line)" />
      <rect x="92" y="134" width="56" height="6" rx="3" fill={SAND} />
      <rect x="92" y="146" width="40" height="6" rx="3" fill={SAND} />
    </svg>
  ),
};

export function StackMap() {
  return (
    <details className="hp-disclosure" id="prototype-stack" data-rv>
      <summary>
        <span>
          <span id="stack-choice-heading">How I choose a prototype stack</span>
          <span className="hp-disclosure-line">{STACK_CLOSED_LINE}</span>
        </span>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="hp-disclosure-body">
        <p>A prototype only has to prove the interaction, so I pick the lightest stack that does that and that the engineers can read.</p>
        <ul className="hp-map" role="list" aria-labelledby="stack-choice-heading" data-play="open">
          {STACK_ROWS.map((r) => (
            <li key={r.kind} className="hp-map-row">
              <span className={`hp-map-art hp-map-art--${r.kind}`} aria-hidden="true">{DRAWINGS[r.kind]}</span>
              <h4>{r.what}<span className="hp-map-colon">:</span></h4>
              <p className="hp-map-full">{r.full}</p>
              <div className={"optional" in r ? "hp-map-base is-optional" : "hp-map-base"} aria-hidden="true">{r.base}</div>
              {"optional" in r && (
                <div className="hp-map-when" aria-hidden="true">
                  <span>Tailwind </span>
                  {r.optional}
                </div>
              )}
              {"own" in r && <div className="hp-map-top" aria-hidden="true">{r.own}</div>}
            </li>
          ))}
          <li className="hp-map-top hp-map-top--shared" aria-hidden="true">Tailwind</li>
        </ul>
        <p className="hp-map-note">AI tools speed up the work; the design decisions are mine.</p>
      </div>
    </details>
  );
}
