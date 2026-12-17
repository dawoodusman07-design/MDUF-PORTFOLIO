import { MarqueeToggle } from "./marquee-toggle";

const SPECIALISMS = [
  "Dashboards & admin panels",
  "Fintech & insurtech apps",
  "SaaS platforms",
  "Design systems",
  "Mobile apps",
  "Clickable prototypes",
  "Conversion optimisation",
];

// Today's live tools list (a superset of the brief's row two).
const TOOLS = [
  "Figma",
  "Claude",
  "Claude Code",
  "Gemini",
  "ChatGPT",
  "GitHub",
  "Vercel",
  "Cloudflare",
  "Supabase",
  "Microsoft Clarity",
  "VWO",
  "Google Analytics",
  "Framer",
  "Lottie",
  "After Effects",
  "Premiere Pro",
  "React",
  "HTML",
];

function Row({ label, items, tone }: { label: string; items: string[]; tone: "spec" | "tools" }) {
  return (
    <div className={`hp-mq-row hp-mq-row--${tone}`}>
      <div className="hp-mq-track">
        <ul className="hp-mq-list" aria-label={label}>
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {/* Second copy for the seamless loop; hidden from screen readers. */}
        <ul className="hp-mq-list hp-mq-dup" aria-hidden="true">
          {items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/*
  Thin strip under the hero: specialisms and tools in two rows moving in opposite
  directions (CSS transform only). Pauses on hover and on keyboard focus, has its
  own pause button, stops with "Pause all motion", and with prefers-reduced-motion
  the rows wrap into static lists.
*/
export function Marquee() {
  return (
    <section className="hp-mq" aria-label="Specialisms and tools">
      <Row label="Specialisms" items={SPECIALISMS} tone="spec" />
      <Row label="Tools" items={TOOLS} tone="tools" />
      <MarqueeToggle />
    </section>
  );
}
