import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHead } from "./section-head";
import { WorkCarousel } from "./work-carousel";
import { WORK_CARDS, type ProductVisual, type WorkCard } from "./work-data";

/* Abstract visuals for the Alfred Holdings products: no screenshots, logos or UI. */
const LINE = "rgba(255,255,255,.18)";
const SOFT = "rgba(255,255,255,.07)";
const OR = "#F7941D";

function Art({ v }: { v: ProductVisual }) {
  return (
    <svg className="hp-art" viewBox="0 0 480 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`g-${v}`} cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor="rgba(247,148,29,.28)" />
          <stop offset=".45" stopColor="rgba(28,51,86,.6)" />
          <stop offset="1" stopColor="rgba(10,22,40,0)" />
        </radialGradient>
      </defs>
      <rect width="480" height="260" fill={`url(#g-${v})`} />
      <g className="hp-art-grid" stroke={SOFT} strokeWidth="1">
        {[60, 120, 180, 240, 300, 360, 420].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="260" />
        ))}
        {[65, 130, 195].map((y) => (
          <line key={y} x1="0" y1={y} x2="480" y2={y} />
        ))}
      </g>
      <g className="hp-art-move">
        {v === "insurance" && (
          <>
            {/* a quote-to-checkout journey: steps along a path, the last one done */}
            <path d="M330 30c50 18 78 52 78 96 0 52-36 88-78 104-42-16-78-52-78-104 0-44 28-78 78-96Z" fill="none" stroke={LINE} strokeWidth="2" />
            <path d="M40 200C110 200 120 120 190 120s90 60 150 60 70-70 110-70" fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
            {[
              [40, 200],
              [120, 150],
              [190, 120],
              [270, 160],
              [340, 180],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="7" fill="#0A1628" stroke={LINE} strokeWidth="2" />
            ))}
            <circle cx="450" cy="110" r="13" fill={OR} />
            <path d="m444 110 4.5 4.5 8-9" fill="none" stroke="#060E1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {v === "alfred" && (
          <>
            {/* one product on two screens: a website and an app */}
            <rect x="60" y="46" width="250" height="168" rx="14" fill="rgba(18,34,59,.85)" stroke={LINE} strokeWidth="2" />
            <line x1="60" y1="74" x2="310" y2="74" stroke={LINE} strokeWidth="2" />
            {[78, 92, 106].map((x) => (
              <circle key={x} cx={x} cy="60" r="3.5" fill={LINE} />
            ))}
            <rect x="84" y="96" width="120" height="12" rx="6" fill={LINE} />
            <rect x="84" y="118" width="180" height="8" rx="4" fill={SOFT} />
            <rect x="84" y="134" width="150" height="8" rx="4" fill={SOFT} />
            <rect x="284" y="70" width="108" height="176" rx="20" fill="#0A1628" stroke={LINE} strokeWidth="2" />
            <rect x="320" y="80" width="36" height="5" rx="2.5" fill={LINE} />
            <circle cx="338" cy="140" r="26" fill={OR} />
            <circle cx="338" cy="140" r="16" fill="none" stroke="#060E1A" strokeWidth="3" />
            <rect x="302" y="188" width="72" height="8" rx="4" fill={SOFT} />
            <rect x="312" y="204" width="52" height="8" rx="4" fill={SOFT} />
          </>
        )}
        {v === "holiday" && (
          <>
            {/* a sun on the horizon and a flight path */}
            <path d="M150 190a90 90 0 0 1 180 0Z" fill={OR} opacity=".9" />
            {[198, 212, 226, 240].map((y, i) => (
              <line key={y} x1={110 + i * 14} y1={y} x2={370 - i * 14} y2={y} stroke={LINE} strokeWidth="2" strokeLinecap="round" />
            ))}
            <path d="M30 150C120 40 300 20 450 70" fill="none" stroke={LINE} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
            <path d="m446 62 14 9-15 6 3-7Z" fill="#fff" />
          </>
        )}
        {v === "credit" && (
          <>
            {/* compare: three cards side by side, one chosen */}
            <rect x="70" y="70" width="170" height="108" rx="14" fill="rgba(18,34,59,.9)" stroke={LINE} strokeWidth="2" transform="rotate(-8 155 124)" />
            <rect x="250" y="82" width="170" height="108" rx="14" fill="rgba(18,34,59,.9)" stroke={LINE} strokeWidth="2" transform="rotate(7 335 136)" />
            <g transform="rotate(-2 240 130)">
              <rect x="155" y="78" width="170" height="108" rx="14" fill={OR} />
              <rect x="175" y="100" width="30" height="22" rx="5" fill="rgba(6,14,26,.55)" />
              <rect x="175" y="150" width="96" height="9" rx="4.5" fill="rgba(6,14,26,.55)" />
              <rect x="175" y="166" width="60" height="7" rx="3.5" fill="rgba(6,14,26,.35)" />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}

function MotionArt() {
  return (
    <div className="hp-motion-art" aria-hidden="true">
      <span className="hp-motion-frame" />
      <span className="hp-motion-frame" />
      <span className="hp-motion-frame" />
      <span className="hp-motion-play">
        <svg viewBox="0 0 16 16" focusable="false">
          <path fill="currentColor" d="M5 3v10l8-5z" />
        </svg>
      </span>
    </div>
  );
}

function Card({ c }: { c: WorkCard }) {
  if (c.kind === "product") {
    const [main, ...rest] = c.links;
    return (
      <article className="hp-card hp-card--product" data-cursor="Visit">
        <div className="hp-card-art">
          <Art v={c.visual} />
        </div>
        <div className="hp-card-body">
          <p className="hp-card-label">{c.role}</p>
          <h3 className="hp-card-title">{c.title}</h3>
          {c.body.map((p, i) => (
            <p key={i} className="hp-card-text">
              {p}
            </p>
          ))}
        </div>
        <p className="hp-card-links">
          <a className="hp-card-main hp-link" href={main.href} target="_blank" rel="noopener noreferrer" aria-label={main.srLabel}>
            {main.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
          {rest.map((l) => (
            <a key={l.href} className="hp-link hp-link--quiet" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.srLabel}>
              {l.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </p>
      </article>
    );
  }
  if (c.kind === "case") {
    return (
      <article className="hp-card hp-card--case" data-cursor="View case">
        <picture className="hp-card-img">
          <source type="image/avif" srcSet={c.image.avif} sizes="(min-width: 1024px) 520px, 86vw" />
          <source type="image/webp" srcSet={c.image.webp} sizes="(min-width: 1024px) 520px, 86vw" />
          <img src={c.image.src} width={c.image.width} height={c.image.height} alt={c.image.alt} loading="lazy" decoding="async" />
        </picture>
        <div className="hp-card-body">
          <p className="hp-card-label">{c.label}</p>
          <h3 className="hp-card-title">{c.title}</h3>
          <p className="hp-card-text">{c.body}</p>
          {c.scope && <p className="hp-card-scope">{c.scope}</p>}
        </div>
        <p className="hp-card-links">
          <a className="hp-card-main btn btn-primary" href={c.href}>
            <span>{c.cta}</span>
            <span className="sr-only">: {c.title}</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </p>
      </article>
    );
  }
  return (
    <article className="hp-card hp-card--motion" data-cursor="View">
      <div className="hp-card-art">
        <MotionArt />
      </div>
      <div className="hp-card-body">
        <p className="hp-card-label">{c.label}</p>
        <h3 className="hp-card-title">{c.title}</h3>
        <p className="hp-card-text">{c.body}</p>
      </div>
      <p className="hp-card-links">
        <a className="hp-card-main hp-link" href={c.href}>
          {c.cta}
          <ArrowRight aria-hidden="true" />
        </a>
      </p>
    </article>
  );
}

export function Work() {
  return (
    <section className="hp-panel hp-panel--navy900 hp-panel--work on-navy" id="work" aria-labelledby="work-heading">
      <div className="hp-wrap">
        <SectionHead
          id="work-heading"
          eyebrow="Selected work"
          lead="Live products I have"
          accent="designed for"
          intro="These are live products of the Alfred Holdings group. I have designed for them through myAlfred L.L.C. They are shown here as experience, not as client projects."
        />
      </div>
      <WorkCarousel label="Selected work" titles={WORK_CARDS.map((c) => c.title)}>
        {WORK_CARDS.map((c) => (
          <Card key={c.id} c={c} />
        ))}
      </WorkCarousel>
    </section>
  );
}
