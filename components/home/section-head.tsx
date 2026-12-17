import type { ReactNode } from "react";

/*
  Section opener used by every home panel: eyebrow, a two-tone heading (the first
  part in the panel's text colour, the end in orange) and an optional intro.
  On cream panels the orange part uses --accent-ink so it passes contrast.
*/
export function SectionHead({
  id,
  eyebrow,
  lead,
  accent,
  intro,
  aside,
}: {
  id: string;
  eyebrow: string;
  lead: string;
  accent: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="hp-head">
      <div className="hp-head-main" data-rv>
        <p className="hp-eyebrow">{eyebrow}</p>
        <h2 id={id} className="hp-title">
          {lead} <span className="hp-title-accent">{accent}</span>
        </h2>
      </div>
      {(intro || aside) && (
        <div className="hp-head-side" data-rv>
          {intro && <p className="hp-intro">{intro}</p>}
          {aside}
        </div>
      )}
    </header>
  );
}
