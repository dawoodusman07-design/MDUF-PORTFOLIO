import { Smartphone, Workflow } from "lucide-react";
import "./orbit-cards-hero.css";

/*
  Orbit hero (Stage 1, step 1: static layout).

  Technique reference: the 21st.dev "orbit-cards-hero" component (a head in the
  centre with a tilted ring of curved cards). Only the idea is taken: its text,
  fonts, images, avatars, badge copy and colours are not used. The ring itself
  arrives in step 2 and the motion in step 3; this file is the static frame.

  Copy comes from docs/portfolio-revamp-prompt.md and the Stage 1 brief only.
*/

/* The eight skill tags. Rendered as a visually hidden list now; the ring
   (step 2) draws the same list as aria-hidden cards. */
export const SKILLS = [
  { title: "Design System", line: "Figma components & tokens" },
  { title: "Claude AI", line: "Design decisions stay mine" },
  { title: "Fintech & Insurtech", line: "Insurance & lending journeys" },
  { title: "Design Tokens", line: "Primitive → semantic → component" },
  { title: "Lottie Motion", line: "Micro-interactions that guide" },
  { title: "AI-assisted workflow", line: "Faster drafts, my judgement" },
  { title: "Working HTML prototypes", line: "Figma → Claude → real phone" },
  { title: "CRO", line: "Clarity, GA & VWO" },
] as const;

const BADGE_TEXT = "PRODUCT DESIGNER • FINTECH & INSURANCE • ";

function Monogram() {
  // The DUF monogram from the site header, drawn without its outer tile.
  return (
    <svg className="oh-badge-mark" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
      <rect width="256" height="256" rx="52" fill="#0C0E1A" stroke="rgba(255,255,255,.22)" strokeWidth="6" />
      <g transform="translate(28,10)">
        <rect x="34" y="20" width="132" height="196" rx="1.5" fill="none" stroke="#fff" strokeWidth="4" />
        <text x="100" y="103" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="58" fontWeight="700">D</text>
        <line x1="56" y1="120" x2="92" y2="120" stroke="#fff" strokeWidth="3" />
        <line x1="108" y1="120" x2="144" y2="120" stroke="#fff" strokeWidth="3" />
        <polygon points="100,113 107,120 100,127 93,120" fill="#C8A24C" />
        <text x="76" y="190" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">U</text>
        <text x="124" y="190" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">F</text>
      </g>
    </svg>
  );
}

function Badge() {
  return (
    <div className="oh-badge" aria-hidden="true">
      <svg className="oh-badge-ring" viewBox="0 0 120 120" focusable="false">
        <defs>
          <path id="oh-badge-path" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="rgba(10,22,40,.72)" stroke="rgba(247,148,29,.45)" />
        <text>
          <textPath href="#oh-badge-path" textLength="289" lengthAdjust="spacing">
            {BADGE_TEXT}
          </textPath>
        </text>
      </svg>
      <Monogram />
    </div>
  );
}

function WorkflowCard() {
  const steps = ["Figma", "Claude", "Prototype"];
  return (
    <div className="oh-side oh-side--left">
      <span className="oh-chip" aria-hidden="true">
        <Workflow strokeWidth={2} />
      </span>
      <p className="oh-side-title">Figma → Claude → working prototype</p>
      <ol className="oh-steps" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={s} className={i === steps.length - 1 ? "is-current" : undefined}>
            <span className="oh-step-dot" aria-hidden="true" />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function AccessCard() {
  return (
    <div className="oh-side oh-side--right">
      <span className="oh-chip" aria-hidden="true">
        <Smartphone strokeWidth={2} />
      </span>
      <p className="oh-side-title">WCAG 2.2 AA · mobile-first</p>
    </div>
  );
}

export function OrbitHero() {
  return (
    <section className="oh on-navy" id="top" aria-labelledby="hero-heading">
      <div className="oh-bg" aria-hidden="true" />
      <div className="container oh-grid">
        <div className="oh-copy">
          <p className="oh-eyebrow">Muhammad Dawood Usman Farooq · Lahore, Pakistan</p>
          <h1 id="hero-heading" className="oh-title">
            <span className="oh-title-name">Muhammad Dawood Usman Farooq</span>
            <span className="oh-title-role">Product Designer (UI/UX)&nbsp;| Fintech &amp; Insurance</span>
          </h1>
          <p className="oh-lede">
            UI/UX designer with 7+ years designing web and mobile journeys and design systems for the Alfred
            Holdings group&apos;s online marketplaces, including <strong>InsuranceMarket.ae</strong>,{" "}
            <strong>CreditMarket.ae</strong> and the <strong>myAlfred</strong> mobile app.
          </p>
          <div className="oh-ctas">
            <a className="btn btn-primary" href="#work">View work</a>
            <a className="btn btn-ghost" href="#contact">Contact me</a>
          </div>
        </div>

        <div className="oh-stage">
          <div className="oh-scene">
            <div className="oh-glow" aria-hidden="true" />
            <div className="oh-rim" aria-hidden="true" />
            <picture className="oh-portrait">
              <source
                type="image/avif"
                srcSet="/images/dawood-cutout-420.avif 420w, /images/dawood-cutout-640.avif 640w, /images/dawood-cutout-1024.avif 1024w"
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 480px, 86vw"
              />
              <source
                type="image/webp"
                srcSet="/images/dawood-cutout-420.webp 420w, /images/dawood-cutout-640.webp 640w, /images/dawood-cutout-1024.webp 1024w"
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 480px, 86vw"
              />
              <img
                src="/images/dawood-cutout-640.webp"
                width={1024}
                height={1024}
                alt="Portrait of Muhammad Dawood Usman Farooq in a navy jacket and mustard jumper"
                fetchPriority="high"
                decoding="async"
              />
            </picture>

            {/* Step 2: the ring of curved cards mounts here (aria-hidden). */}
            <div className="oh-ring" aria-hidden="true" />

            <svg className="oh-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M8 82 C 10 92, 22 96, 34 90" />
              <path d="M93 44 C 95 56, 88 66, 76 70" />
            </svg>

            <Badge />
          </div>
          <WorkflowCard />
          <AccessCard />
        </div>

        <ul className="sr-only" aria-label="Skills">
          {SKILLS.map((s) => (
            <li key={s.title}>
              {s.title}: {s.line}
            </li>
          ))}
        </ul>

        <div className="oh-corners">
          <p className="oh-status">
            <span className="oh-status-dot" aria-hidden="true" />
            Working remotely with teams worldwide
          </p>
          <p className="oh-since">Designing since 2019.</p>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
