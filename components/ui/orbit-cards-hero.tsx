import type { ReactNode } from "react";
import { Smartphone, Workflow } from "lucide-react";
import { OrbitMotion } from "./orbit-motion";
import { RING_ICONS, type RingIcon } from "./orbit-icons";
import "./orbit-cards-hero.css";

/*
  Orbit hero (Stage 1): copy centred at the top, the cut-out portrait anchored
  to the bottom, a tilted ring of curved skill cards around the head, two
  floating side cards, a DUF badge and two corner lines.

  Technique reference: the 21st.dev "orbit-cards-hero" component. Only the
  technique is taken: each card is cut into thin vertical strips placed on a
  cylinder so it bends, the ring is tilted and seen from slightly below, and
  cards behind the head turn into flat, faded shapes. Its text, fonts, images,
  avatars, badge copy and colours are not used.

  The ring is rendered at rest on the server, so it shows without JavaScript.
  orbit-motion.tsx turns .oh-spin, updates each card's is-front / is-side /
  is-back class and adds pointer parallax. The load sequence, line pulse,
  badge spin and status blink are CSS. All of it stops with "Pause all
  motion" and prefers-reduced-motion.

  Units: everything inside a scene is sized in --u (one design pixel), so the
  whole 3D scene scales with its width while the copy stays real, fluid text.
*/

type Variant = "glass" | "orange" | "cream";
type Skill = { title: string; line: string; icon: RingIcon; variant: Variant };

export const SKILLS: Skill[] = [
  { title: "Design System", line: "Figma components & tokens", icon: "Layers", variant: "glass" },
  { title: "Claude AI", line: "Design decisions stay mine", icon: "Cpu", variant: "orange" },
  { title: "Fintech & Insurtech", line: "Insurance & lending journeys", icon: "ShieldCheck", variant: "glass" },
  { title: "Design Tokens", line: "Primitive → semantic → component", icon: "SwatchBook", variant: "cream" },
  { title: "Lottie Motion", line: "Micro-interactions that guide", icon: "Play", variant: "glass" },
  { title: "AI-assisted workflow", line: "Faster drafts, my judgement", icon: "Workflow", variant: "glass" },
  { title: "Working HTML prototypes", line: "Figma → Claude → real phone", icon: "Code", variant: "cream" },
  { title: "CRO", line: "Clarity, GA & VWO", icon: "ChartColumn", variant: "orange" },
];

/* ---------- Ring geometry ---------- */

type Placement = { skill: number; phi: number; y: number };
type RingSpec = {
  radius: number; // cylinder radius, design px
  height: number; // card height, design px
  compact: boolean; // title only (small screens)
  placements: Placement[];
};

// Desktop: all eight cards. phi = angle on the ring (0 faces the viewer), y = height on the cylinder (+ is lower).
const RING_LG: RingSpec = {
  radius: 430,
  height: 84,
  compact: false,
  placements: [
    { skill: 0, phi: 0, y: 8 },
    { skill: 1, phi: 46, y: -12 },
    { skill: 2, phi: 92, y: -30 },
    { skill: 3, phi: 138, y: -46 },
    { skill: 4, phi: 182, y: -56 },
    { skill: 5, phi: 226, y: -44 },
    { skill: 6, phi: 272, y: -24 },
    { skill: 7, phi: 318, y: -6 },
  ],
};

// Small screens: six cards, titles only, larger relative to the scene.
const RING_SM: RingSpec = {
  radius: 188,
  height: 54,
  compact: true,
  placements: [
    { skill: 0, phi: 0, y: 6 },
    { skill: 1, phi: 50, y: -10 },
    { skill: 3, phi: 125, y: -30 },
    { skill: 4, phi: 180, y: -40 },
    { skill: 2, phi: 235, y: -26 },
    { skill: 7, phi: 310, y: -6 },
  ],
};

const RAD = Math.PI / 180;
// One strip per ≤ this many degrees of arc. The flat strips stay within about half a
// design pixel of the true curve (sagitta R·(1 − cos(θ/2))): 0.6px for the large ring
// at 6°, 0.46u for the small ring at 8°, so the cards still read as smoothly curved
// with half the DOM of 4° strips.
const MAX_STRIP_DEG = { lg: 6, sm: 8 };

const u = (n: number) => `calc(${n.toFixed(2)} * var(--u))`;

// Rough card width from its text, so each card's arc fits its content.
function cardWidth(s: Skill, compact: boolean) {
  if (compact) return Math.round(s.title.length * 9.6 + 64);
  return Math.round(Math.max(s.title.length * 10.4, s.line.length * 7.1) + 86);
}

function stateFor(phi: number) {
  const c = Math.cos(phi * RAD);
  return c > 0.75 ? "is-front" : c > 0.25 ? "is-side" : "is-back";
}

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Card layout in design px, used to leave the icon out of strips it never shows in.
const CHIP = { lg: { pad: 18, size: 30 }, sm: { pad: 14, size: 26 } };

function cardHtml(s: Skill, compact: boolean, withIcon: boolean) {
  const icon = withIcon
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${RING_ICONS[s.icon]}</svg>`
    : "";
  return (
    `<div class="oh-card oh-card--${s.variant}">` +
    `<span class="oh-card-chip">${icon}</span>` +
    `<span class="oh-card-text"><b>${esc(s.title)}</b>${compact ? "" : `<small>${esc(s.line)}</small>`}</span>` +
    `</div>`
  );
}

/*
  The ring is built as one static HTML string and set with dangerouslySetInnerHTML:
  it is about a thousand decorative, aria-hidden nodes that React never needs to
  hydrate or diff. orbit-motion.tsx drives it through the DOM.
*/
function ringHtml(spec: RingSpec, maxStripDeg: number, chip: { pad: number; size: number }) {
  const R = spec.radius;
  const H = spec.height;
  let html = "";
  for (const p of spec.placements) {
    const s = SKILLS[p.skill];
    const w = cardWidth(s, spec.compact);
    const arc = w / R / RAD;
    const n = Math.ceil(arc / maxStripDeg);
    const d = arc / n;
    const slice = w / n;
    const chord = 2 * R * Math.sin((d * RAD) / 2); // exact; the overlap (--ov) is added in CSS
    const z = R * Math.cos((d * RAD) / 2);
    const half = R * Math.sin((arc * RAD) / 2);
    const f = (v: number) => +v.toFixed(2);
    html +=
      `<div class="oh-pnl ${stateFor(p.phi)}" data-phi="${p.phi}" ` +
      `style="--c:${f(chord)};--sl:${f(slice)};--z:${f(z)};--h:${H};--t:${f(p.y - H / 2)};--w:${w}">`;
    // Flat silhouette shown while the card is behind the head
    html +=
      `<div class="oh-sil" style="width:${u(2 * half)};height:${u(H)};left:${u(-half)};top:${u(p.y - H / 2)};` +
      `transform:rotateY(${p.phi}deg) translateZ(${u(R * Math.cos((arc * RAD) / 2))})"></div>`;
    for (let i = 0; i < n; i++) {
      const a = p.phi - arc / 2 + d * (i + 0.5);
      // This strip shows the card from x0 to x1 (plus a pixel of overlap each side).
      const x0 = i * slice + (chord - slice) / 2 - 1;
      const x1 = x0 + chord + 2;
      const withIcon = x1 > chip.pad && x0 < chip.pad + chip.size;
      html +=
        `<div class="oh-st" style="--a:${a.toFixed(2)}deg"><div class="oh-st-in" style="--i:${i}">` +
        cardHtml(s, spec.compact, withIcon) +
        `</div></div>`;
    }
    html += `</div>`;
  }
  return html;
}

function Ring({ size }: { size: "lg" | "sm" }) {
  const spec = size === "lg" ? RING_LG : RING_SM;
  return <div className="oh-spin" dangerouslySetInnerHTML={{ __html: ringHtml(spec, MAX_STRIP_DEG[size], CHIP[size]) }} />;
}

// Both scenes list the same sources and sizes, so the browser fetches one file whichever scene is shown.
const SIZES = "(min-width: 1024px) 600px, (min-width: 600px) 470px, 78vw";

function Scene({ size }: { size: "lg" | "sm" }) {
  const spec = size === "lg" ? RING_LG : RING_SM;
  const pathR = spec.radius + 3;
  return (
    <div className={`oh-scene oh-scene--${size}`}>
      <div className="oh-glow" aria-hidden="true" />
      <div className="oh-rim" aria-hidden="true" />
      <div className="oh-world">
        <picture className="oh-portrait">
          <source
            type="image/avif"
            srcSet="/images/dawood-cutout-420.avif 420w, /images/dawood-cutout-640.avif 640w, /images/dawood-cutout-1024.avif 1024w"
            sizes={SIZES}
          />
          <source
            type="image/webp"
            srcSet="/images/dawood-cutout-420.webp 420w, /images/dawood-cutout-640.webp 640w, /images/dawood-cutout-1024.webp 1024w"
            sizes={SIZES}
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
        <div className="oh-ringwrap" aria-hidden="true">
          <div className="oh-orb">
            <div className="oh-path" style={{ width: u(pathR * 2), height: u(pathR * 2), left: u(-pathR), top: u(-pathR) }} />
            <Ring size={size} />
          </div>
        </div>
      </div>
      <div className="oh-fade" aria-hidden="true" />
      <div className="oh-hit" aria-hidden="true" />
    </div>
  );
}

const BADGE_TEXT = "PRODUCT DESIGNER • FINTECH & INSURANCE • ";

function Badge() {
  return (
    <div className="oh-badge" aria-hidden="true">
      <svg className="oh-badge-ring" viewBox="0 0 100 100" focusable="false">
        <defs>
          <path id="oh-badge-path" d="M50 50m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="rgba(10,22,40,.75)" stroke="rgba(247,148,29,.4)" />
        <text className="oh-badge-text">
          <textPath href="#oh-badge-path" textLength="246" lengthAdjust="spacing">
            {BADGE_TEXT}
          </textPath>
        </text>
      </svg>
      {/* The same D / U F monogram as the header logo, kept upright while the text turns. */}
      <svg className="oh-badge-mark" viewBox="0 0 256 256" focusable="false">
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
    </div>
  );
}

function SideCard({ side, icon, title, line }: { side: "left" | "right"; icon: ReactNode; title: ReactNode; line: string }) {
  return (
    <div className={`oh-side oh-side--${side}`} aria-hidden="true">
      <span className="oh-side-chip">{icon}</span>
      <p className="oh-side-title">{title}</p>
      <p className="oh-side-line">{line}</p>
    </div>
  );
}

export function OrbitHero() {
  return (
    <section className="oh on-navy" id="top" aria-labelledby="hero-heading">
      <div className="oh-bg" aria-hidden="true" />

      <div className="container oh-copy">
        <p className="oh-eyebrow">Muhammad Dawood Usman Farooq · Lahore, Pakistan</p>
        <h1 id="hero-heading" className="oh-title">
          <span className="oh-title-name">Muhammad Dawood Usman Farooq</span>
          <span className="oh-title-role">Product Designer (UI/UX)&nbsp;| Fintech &amp; Insurance</span>
        </h1>
        <p className="oh-lede">
          UI/UX designer with 7+ years designing web and mobile journeys and design systems for the Alfred Holdings
          group&apos;s online marketplaces, including <strong>InsuranceMarket.ae</strong>,{" "}
          <strong>CreditMarket.ae</strong> and the <strong>myAlfred</strong> mobile app.
        </p>
        <div className="oh-ctas">
          <a className="btn btn-primary" href="#work">View work</a>
          <a className="btn btn-ghost" href="#contact">Contact me</a>
        </div>
      </div>

      {/* 1024+: a 1536 × 828 stage anchored to the bottom centre of the hero. */}
      <div className="oh-stagebox">
        <Scene size="lg" />
        <svg className="oh-links" viewBox="0 0 1536 828" aria-hidden="true" focusable="false">
          <path className="oh-line" d="M268 448 C 266 540, 300 612, 382 660" />
          <path className="oh-line" d="M1262 532 C 1264 600, 1236 660, 1160 688" />
          <path className="oh-pulse" pathLength={100} d="M268 448 C 266 540, 300 612, 382 660" />
          <path className="oh-pulse oh-pulse--r" pathLength={100} d="M1262 532 C 1264 600, 1236 660, 1160 688" />
        </svg>
        <SideCard
          side="left"
          icon={<Workflow />}
          title={<>Figma → Claude →<br />working prototype</>}
          line="Designs that run on a real phone."
        />
        <SideCard
          side="right"
          icon={<Smartphone />}
          title={<>WCAG 2.2 AA,<br />mobile-first</>}
          line="Accessible on every screen."
        />
        <Badge />
      </div>

      {/* Below 1024: the scene flows under the buttons. */}
      <div className="oh-stage-sm">
        <Scene size="sm" />
      </div>

      <ul className="sr-only" aria-label="Skills">
        {SKILLS.map((s) => (
          <li key={s.title}>
            {s.title}: {s.line}
          </li>
        ))}
      </ul>

      <OrbitMotion />

      <div className="container oh-corners">
        <p className="oh-status">
          <span className="oh-status-dot" aria-hidden="true" />
          Working remotely with teams worldwide
        </p>
        <p className="oh-since">Designing since 2019.</p>
      </div>
    </section>
  );
}

export default OrbitHero;
