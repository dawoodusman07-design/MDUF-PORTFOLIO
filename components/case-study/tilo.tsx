import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TiloStage } from "./tilo-stage";
import "./case-study.css";
import "./tilo.css";

/*
  /case-study/tilo/ (Stage 3.12, refreshed for the five-step redesign of the
  prototype, December 2026). Copy started as the approved Part 1 of the Claude Doc
  "Tilo case study copy and AI chat prompt"; the refresh changed only what the
  redesign made untrue, plus the summary, versions, journey, car, states and visual system sections. The car scene is live code (tilo-stage.tsx). The fictional notice is unchanged. Screens are captured from the
  live prototype only (tilo-car-insurance.dawoodusman07.workers.dev), at 390 px
  (2x) and 1536 px, in English and Arabic, with its own "Fill sample data" button.
  Captions and alt text name what each screen shows; they add no claims.
*/

const PROTOTYPE = "https://tilo-car-insurance.dawoodusman07.workers.dev/";
const NOTICE = "Concept project informed by my experience designing insurance/fintech journeys in the UAE. Brand, content and data are fictional.";

type DeskShot = "first-car-1536" | "first-quotes-1536" | "en-car-1536" | "en-quotes-1536" | "en-compare-1536" | "en-details-1536" | "en-next-1536" | "ar-car-1536";
type PhoneShot = "state-loading-390" | "state-errors-390" | "state-na-390" | "step2-390" | "step3-390" | "step4-390" | "step5-390" | "en-car-390" | "en-explainer-390" | "en-declined-390" | "ar-car-390" | "ar-quotes-390";

const BASE = "/images/case-study/tilo/";

function Browser({ shot, alt, caption, eager = false, sizes = "(min-width: 1024px) 760px, 92vw", lang }: { shot: DeskShot; alt: string; caption: string; eager?: boolean; sizes?: string; lang?: string }) {
  const set = (ext: string) => [768, 1536].map((w) => `${BASE}${shot}-${w}.${ext} ${w}w`).join(", ");
  return (
    <figure className="tl-browser">
      <div className="tl-browser-frame">
        <span className="tl-browser-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <picture>
          <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
          <img
            src={`${BASE}${shot}-768.webp`}
            srcSet={set("webp")}
            sizes={sizes}
            width={1536}
            height={960}
            alt={alt}
            lang={lang}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            {...(eager ? { fetchPriority: "high" as const } : {})}
          />
        </picture>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Phone({ shot, alt, caption, sizes = "(min-width: 1024px) 280px, 56vw", lang, className = "" }: { shot: PhoneShot; alt: string; caption: string; sizes?: string; lang?: string; className?: string }) {
  const set = (ext: string) => [390, 780].map((w) => `${BASE}${shot}-${w}.${ext} ${w}w`).join(", ");
  return (
    <figure className={`cs-phone tl-phone ${className}`}>
      <div className="cs-phone-screen">
        <picture>
          <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
          <img src={`${BASE}${shot}-390.webp`} srcSet={set("webp")} sizes={sizes} width={780} height={1688} alt={alt} lang={lang} loading="lazy" decoding="async" />
        </picture>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function SecHead({ n, id, children }: { n: string; id: string; children: ReactNode }) {
  return (
    <div className="cs-sec-head" data-rv>
      <span className="cs-num" data-n={n} aria-hidden="true" />
      <h2 id={id} className="cs-h2">
        {children}
      </h2>
    </div>
  );
}

function ProtoLink() {
  return (
    <a className="btn btn-primary" href={PROTOTYPE} target="_blank" rel="noopener noreferrer">
      Open the prototype
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

const GLANCE: [string, string][] = [
  ["Role", "concept, UX, UI and prototype, on my own"],
  ["Type", "self-initiated concept, not client work"],
  ["Platform", "responsive web, designed from 390 px to 1536 px"],
  ["Languages", "English and Arabic, with a full right-to-left layout"],
  ["Prototype", "a working HTML prototype, live on the web"],
];

const QUESTIONS = [
  "How quickly can someone see a real price?",
  "Can they see the difference between plans without reading the small print?",
  "Does the price on the first quote stay the same at payment?",
  "Does the journey work as well in Arabic as in English?",
];

const PROCESS: { h: string; p: ReactNode }[] = [
  {
    h: "Patterns from public UAE comparison sites.",
    p: (
      <>
        I noted what people already expect: car details before driver details, side-by-side comparison, agency or garage repair as a headline choice, add-ons such as roadside assistance and Oman
        cover, and &ldquo;nothing to pay until you choose&rdquo;. I copied no layout, wording, brand or data.
      </>
    ),
  },
  { h: "Direction A: a guided journey.", p: "Six steps, one decision at a time, for a careful purchase on a phone." },
  {
    h: "Direction B: three steps.",
    p: "Based on UAE Design System guidance to split a form only when it has more than eight questions, and to keep it to three steps or fewer. I built this one first. Choosing, extras, review and payment sat on one page that grew as each decision was made.",
  },
  {
    h: "From three steps to five.",
    p: "In the current version I split that long page, so prices, extras and payment each have their own step. The steps are Your car, About you, Prices, Extras and Pay. That is more than the guidance suggests, so it is the first thing I would test.",
  },
  {
    h: "A look of its own.",
    p: "The first version used my portfolio's navy, cream and orange. Tilo now has its own identity: an orange city scene, black and white controls, and Readex Pro, a typeface that covers both Latin and Arabic.",
  },
  {
    h: "States and checks.",
    p: (
      <>I designed the loading, error, declined payment and &ldquo;not available&rdquo; states in both languages. I checked keyboard use and screen readers on the first version, and ran an automated accessibility scan on this one in English and Arabic.</>
    ),
  },
];

const DECISIONS: { h: string; p: ReactNode }[] = [
  { h: "The first price is the final price.", p: "Prices include VAT from the first quote, and nothing is paid until a plan is chosen." },
  { h: "Cover type comes first.", p: "Choosing third-party cover hides the car value question, so people answer fewer questions." },
  { h: "Help with the car value.", p: "The prototype shows an estimated range for the chosen model and year, and the field stays editable." },
  {
    h: "Compare what matters.",
    p: "Quotes lead with price, repair type and excess. Tags mark the lowest price, the most cover and Takaful plans. Quotes can also be sorted by lowest excess. Quotes appear as cards at every screen width. A Compare view puts chosen quotes side by side in a table.",
  },
  { h: "Compare up to three plans", p: "side by side, with plan details one tap away." },
  { h: "Plain-language explainers", p: "for excess, agency repair, insured value and takaful, placed where people make the choice." },
  { h: "No silent gaps.", p: <>When an insurer can&rsquo;t quote for an answer, such as a non-GCC car, it is listed under &ldquo;Not available for you&rdquo; instead of disappearing.</> },
  {
    h: "Check before paying.",
    p: "The review step says why: wrong details can make a claim harder later. The car and driver details an insurer needs to issue the policy come after a plan is chosen, followed by the key facts and a declaration.",
  },
  { h: "Clear payment errors.", p: "A declined card says plainly that no money was taken and what to try next." },
  { h: "Documents after payment.", p: "People can upload documents straight away or choose to upload them later, then see what happens next and the policy schedule." },
  { h: "The total is always visible.", p: "On phones a sticky bar shows the total including VAT, with a breakdown." },
  { h: "Saved on this device.", p: "Answers stay in the browser so people can come back. Emirates ID, licence, plate and chassis numbers are not saved." },
];

/* The same decisions, grouped by what they do for the person buying. Numbers are positions in DECISIONS. */
const GROUPS: { h: string; items: number[]; shot: DeskShot; alt: string; caption: string }[] = [
  {
    h: "A price that holds",
    items: [0, 10, 7],
    shot: "en-details-1536",
    alt: "Extras and details at 1536 px: optional extras on the left, and a quote summary with the car scene, the price lines and the total on the right",
    caption: "Extras with the quote summary, 1536 px",
  },
  {
    h: "Plans that are easy to compare",
    items: [3, 4, 5, 6],
    shot: "en-compare-1536",
    alt: "Compare plans popup at 1536 px: three insurers side by side, with an Only show differences option",
    caption: "Compare popup, 1536 px",
  },
  {
    h: "Less effort from start to finish",
    items: [1, 2, 11, 8, 9],
    shot: "en-next-1536",
    alt: "Your policy is ready at 1536 px: What happens next, from policy paid to renewal, beside the insured car",
    caption: "What happens next, 1536 px",
  },
];

const STATES: { h: string; p: string; shot: PhoneShot; alt: string }[] = [
  { h: "Loading", p: "Names each insurer as it is checked.", shot: "state-loading-390", alt: "Loading state at 390 px: Checking Sandline Takaful, above placeholder quote cards" },
  { h: "Missing answers", p: "One summary, with a link to each field.", shot: "state-errors-390", alt: "Error summary at 390 px: There is a problem, followed by six links to unanswered questions" },
  { h: "Not available", p: "Says which insurer can\u2019t quote, and why.", shot: "state-na-390", alt: "Not available for you at 390 px: Palmway Insurance doesn't offer comprehensive cover for imported cars" },
  { h: "Card declined", p: "No money taken, and what to try next.", shot: "en-declined-390", alt: "Payment at 390 px after a declined card: Your bank declined this payment. You have not been charged." },
  { h: "Help", p: "Explains a term without leaving the page.", shot: "en-explainer-390", alt: "What is an excess? explainer at 390 px, with a worked example and a Got it button" },
];

/* Values from tilo.css in the prototype; contrast ratios calculated with the WCAG formula. */
const COLOURS: { name: string; hex: string; use: string; dark?: boolean }[] = [
  { name: "Orange", hex: "#F7941D", use: "Scene, progress and tags. Ink on orange: 7.7:1" },
  { name: "Ink", hex: "#17191C", use: "Text and main buttons. White on ink: 17.6:1", dark: true },
  { name: "Soft orange", hex: "#FFF0DC", use: "Selected answers. Ink on it: 15.7:1" },
  { name: "Grey", hex: "#5C636D", use: "Hints and labels. On white: 6.1:1", dark: true },
  { name: "Red", hex: "#B3261E", use: "Errors only. On white: 6.5:1", dark: true },
  { name: "Green", hex: "#0B6B45", use: "Included and done. On white: 6.6:1", dark: true },
];

const SUMMARY: [string, string][] = [
  ["The aim", "A UAE car insurance journey where the first price is the final price, and plans are easy to compare."],
  ["What I made", "Five steps from the first question about the car to an issued policy, in English and Arabic."],
  ["Where it stands", "A working prototype, live on the web. I have not tested it with users yet."],
];

const JUMPS: [string, string][] = [
  ["#tl-journey", "Five steps"],
  ["#tl-car", "The car"],
  ["#tl-decisions", "Key decisions"],
  ["#tl-states", "States"],
  ["#tl-system", "Visual system"],
  ["#tl-a11y", "Accessibility and Arabic"],
];

function Steps({ items, label, numbered = false }: { items: { h: string; p: string; shot: PhoneShot; alt: string }[]; label: string; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="tl-journey" role="list" tabIndex={0} aria-label={label}>
      {items.map((s, i) => (
        <li key={s.h}>
          <h3 className="t-card">
            {numbered && `${i + 1}. `}
            {s.h}
          </h3>
          <p>{s.p}</p>
          <Phone shot={s.shot} sizes="(min-width: 1024px) 220px, 240px" alt={s.alt} caption="" />
        </li>
      ))}
    </List>
  );
}

function Board({ shot, alt }: { shot: "board-type" | "board-comp"; alt: string }) {
  const set = (ext: string) => [600, 1200].map((w) => `${BASE}${shot}-${w}.${ext} ${w}w`).join(", ");
  const sizes = "(min-width: 1024px) 600px, 92vw";
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img className="tl-board" src={`${BASE}${shot}-600.webp`} srcSet={set("webp")} sizes={sizes} width={1200} height={840} alt={alt} loading="lazy" decoding="async" />
    </picture>
  );
}

const COMPARE: { h: string; first: DeskShot; now: DeskShot; firstAlt: string; nowAlt: string; p: string }[] = [
  {
    h: "Your car",
    first: "first-car-1536",
    now: "en-car-1536",
    firstAlt: "First version of Your car, step 1 of 3: an intro panel, the cover choice and a quote summary, in navy and cream",
    nowAlt: "Current version of Your car, step 1 of 5: the form on the left and the drawn car in a city scene on the right",
    p: "The first version kept a text summary beside the form. Now the car itself carries that summary.",
  },
  {
    h: "Prices",
    first: "first-quotes-1536",
    now: "en-quotes-1536",
    firstAlt: "First version of the quotes, inside Choose and buy, step 3 of 3: two cards side by side with a quote summary",
    nowAlt: "Current version of the quotes, on their own Your prices step",
    p: "Prices moved out of the long page to a step of their own. Each quote is now one full-width card, so prices line up in a single column.",
  },
];

const JOURNEY: { h: string; p: string; shot: PhoneShot; alt: string }[] = [
  { h: "Your car", p: "Cover, car, value and start date.", shot: "en-car-390", alt: "Step 1 of 5 at 390 px: the drawn car, then the cover choice" },
  { h: "About you", p: "The main driver, driving history and contact details.", shot: "step2-390", alt: "Step 2 of 5 at 390 px: About you, with the main driver's details" },
  { h: "Prices", p: "Sort, compare up to three and choose.", shot: "step3-390", alt: "Step 3 of 5 at 390 px: Your prices, with the cover type and sort controls" },
  { h: "Extras", p: "Optional cover, then what the insurer needs.", shot: "step4-390", alt: "Step 4 of 5 at 390 px: Extras and details, with the total fixed at the bottom" },
  { h: "Pay", p: "Check everything, read the key facts, pay.", shot: "step5-390", alt: "Step 5 of 5 at 390 px: Check and pay, with the details to review" },
];

const A11Y = [
  "Designed to WCAG 2.2 AA, mobile-first, on an 8 pt grid",
  "Arabic uses a true right-to-left layout built with logical CSS properties",
  "Form fields and main buttons at least 44 px tall, visible focus, and a skip link",
  "An error summary links to each field; answers are checked when you continue, and each error clears once it is fixed",
  "Price changes are announced to screen readers",
  "Respects reduced motion, with a \u201cPause all motion\u201d button",
];

function Arcs() {
  return (
    <svg className="cs-arcs" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="40" />
        <circle cx="100" cy="100" r="60" />
        <circle cx="100" cy="100" r="80" />
        <circle cx="100" cy="100" r="99" />
      </g>
    </svg>
  );
}

export function TiloCaseStudy() {
  return (
    <>
      {/* Hero */}
      <header className="hp-panel hp-panel--navy900 cs-hero tl-hero on-navy">
        <Arcs />
        <div className="hp-wrap">
          <nav className="cs-crumbs" aria-label="Breadcrumb" data-rv>
            <ol role="list">
              <li>
                <a href="/work/">Work</a>
              </li>
              <li aria-current="page">Tilo</li>
            </ol>
          </nav>
          <div className="tl-hero-grid">
            <div className="tl-hero-copy">
              <p className="hp-eyebrow" data-rv>
                Concept project · Live prototype · English and Arabic
              </p>
              <h1 className="t-h1 tl-title" data-rv>
                Tilo: car insurance, from quote to purchase
              </h1>
              <p className="cs-tag tl-intro" data-rv>
                A self-initiated concept for a fictional UAE car insurer. I designed and prototyped the full journey, from the first question about the car to an issued policy, in English and Arabic.
              </p>
              <blockquote className="tl-notice" data-rv>
                <p>{NOTICE}</p>
              </blockquote>
              <p className="tl-hero-cta" data-rv>
                <ProtoLink />
              </p>
            </div>
            <div className="tl-hero-art" data-rv>
              <Browser
                shot="en-car-1536"
                eager
                sizes="(min-width: 1024px) 640px, 92vw"
                alt="Tilo prototype at 1536 px: Your car, step 1 of 5, with the cover choice on the left and a drawn Toyota Camry in a city scene on the right"
                caption="Your car, 1536 px"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="hp-panel hp-panel--cream cs-body">
        <div className="hp-wrap">
          {/* In short */}
          <section className="tl-short" aria-labelledby="tl-short" data-rv>
            <h2 id="tl-short" className="t-label cs-label">
              In short
            </h2>
            <dl>
              {SUMMARY.map(([k, v]) => (
                <div key={k}>
                  <dt className="t-card">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <nav aria-label="Jump to a section">
              <ul role="list">
                {JUMPS.map(([href, label]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          {/* At a glance */}
          <section className="tl-glance" aria-labelledby="tl-glance" data-rv>
            <h2 id="tl-glance" className="t-label cs-label">
              At a glance
            </h2>
            <ul role="list">
              {GLANCE.map(([k, v]) => (
                <li key={k}>
                  <strong>{k}:</strong> {v}
                </li>
              ))}
            </ul>
          </section>

          {/* Problem */}
          <section className="cs-sec" aria-labelledby="tl-problem">
            <SecHead n="01" id="tl-problem">
              The problem I set myself
            </SecHead>
            <p className="tl-lead" data-rv>
              I wanted to design a car insurance journey that answers four questions well:
            </p>
            <ul className="tl-questions" role="list">
              {QUESTIONS.map((q, i) => (
                <li key={q} data-rv style={{ "--i": i } as CSSProperties}>
                  {q}
                </li>
              ))}
            </ul>
          </section>

          {/* Audience */}
          <section className="cs-sec" aria-labelledby="tl-who">
            <SecHead n="02" id="tl-who">
              Who it is for
            </SecHead>
            <div className="cs-two">
              <div className="cs-copy" data-rv>
                <p className="tl-lead tl-lead--flush">
                  UAE drivers buying or renewing cover for one car, mostly on a phone, who want a clear price fast and an Arabic journey that works as well as the English one. This audience is a design
                  assumption for a concept, not the result of user research.
                </p>
              </div>
              <div className="tl-pair" data-rv>
                <Phone shot="en-car-390" alt="Your car at 390 px in English: the drawn car with its plate and cover facts, then the cover choice, with a sticky Continue bar" caption="Your car, 390 px" />
                <Phone shot="ar-car-390" lang="ar" alt="Your car at 390 px in Arabic, laid out right to left" caption="Your car in Arabic, 390 px" />
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="cs-sec" aria-labelledby="tl-process">
            <SecHead n="03" id="tl-process">
              Process
            </SecHead>
            <ol className="tl-process" role="list">
              {PROCESS.map((s, i) => (
                <li key={s.h} data-rv style={{ "--i": i % 3 } as CSSProperties}>
                  <span className="tl-step-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>
                    <strong>{s.h}</strong> {s.p}
                  </p>
                </li>
              ))}
            </ol>

            <h3 className="t-large tl-sub" data-rv>
              First version and current version
            </h3>
            {COMPARE.map((c) => (
              <div key={c.h} className="tl-compare" data-rv>
                <h4 className="t-card">{c.h}</h4>
                <p>{c.p}</p>
                <div className="tl-figs tl-figs--even">
                  <Browser shot={c.first} sizes="(min-width: 1024px) 600px, 92vw" alt={c.firstAlt} caption="First version" />
                  <Browser shot={c.now} sizes="(min-width: 1024px) 600px, 92vw" alt={c.nowAlt} caption="Current version" />
                </div>
              </div>
            ))}
          </section>

          {/* Journey */}
          <section className="cs-sec" aria-labelledby="tl-journey">
            <SecHead n="04" id="tl-journey">
              The journey in five steps
            </SecHead>
            <Steps items={JOURNEY} numbered label="The five steps, with a screen for each" />
          </section>

          {/* The drawn car */}
          <section className="cs-sec" aria-labelledby="tl-car">
            <SecHead n="05" id="tl-car">
              The car takes shape as you answer
            </SecHead>
            <div className="cs-copy" data-rv>
              <p className="tl-lead">
                Insurance forms are abstract, so I put the car beside the questions. Choose a model and it drives in. The plate, cover, value and start date fill in above it, and the same scene returns in
                the quote summary. Try it here.
              </p>
              <p className="tl-note">
                The cars are four drawn body shapes, not exact models. Nothing loops: the scene moves only after an answer or a new step, and stays still with reduced motion or &ldquo;Pause all motion&rdquo;.
              </p>
            </div>
            <div data-rv>
              <TiloStage />
            </div>
          </section>

          {/* Key decisions */}
          <section className="cs-sec" aria-labelledby="tl-decisions">
            <SecHead n="06" id="tl-decisions">
              Key decisions
            </SecHead>

            {GROUPS.map((g) => (
              <div key={g.h} className="tl-group" data-rv>
                <div>
                  <h3 className="t-large">{g.h}</h3>
                  <ul role="list">
                    {g.items.map((n) => (
                      <li key={n}>
                        <strong>{DECISIONS[n].h}</strong> {DECISIONS[n].p}
                      </li>
                    ))}
                  </ul>
                </div>
                <Browser shot={g.shot} sizes="(min-width: 1024px) 600px, 92vw" alt={g.alt} caption={g.caption} />
              </div>
            ))}
          </section>

          {/* States */}
          <section className="cs-sec" aria-labelledby="tl-states">
            <SecHead n="07" id="tl-states">
              When things are not ready, or go wrong
            </SecHead>
            <Steps items={STATES} label="Five states, with a screen for each" />
          </section>

          {/* Visual system */}
          <section className="cs-sec" aria-labelledby="tl-system">
            <SecHead n="08" id="tl-system">
              The visual system
            </SecHead>
            <p className="tl-lead" data-rv>
              One bright place, the orange scene, and quiet controls everywhere else. Orange never marks an error, and colour is never the only signal.
            </p>
            <ul className="tl-colours" role="list" data-rv>
              {COLOURS.map((c) => (
                <li key={c.hex}>
                  <span style={{ background: c.hex, color: c.dark ? "#FFFFFF" : "#17191C" }}>{c.hex}</span>
                  <strong>{c.name}</strong>
                  <p>{c.use}</p>
                </li>
              ))}
            </ul>
            <div className="tl-figs tl-figs--even" data-rv>
              <figure className="tl-boardfig">
                <Board shot="board-type" alt="The heading Five car insurance prices, side by side, in English and Arabic, set in Readex Pro" />
                <figcaption>One typeface for both languages</figcaption>
              </figure>
              <figure className="tl-boardfig">
                <Board shot="board-comp" alt="Main and secondary buttons, a selected and an unselected answer, and a field with an error message" />
                <figcaption>Buttons, answers and a field with an error</figcaption>
              </figure>
            </div>
          </section>

          {/* Accessibility and Arabic */}
          <section className="cs-sec" aria-labelledby="tl-a11y">
            <SecHead n="09" id="tl-a11y">
              Accessibility and Arabic
            </SecHead>
            <ul className="cs-points tl-points" data-rv>
              {A11Y.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <div className="tl-figs tl-figs--wide tl-figs--a11y" data-rv>
              <Browser shot="ar-car-1536" lang="ar" alt="Your car at 1536 px in Arabic, with the layout mirrored right to left" caption="Your car in Arabic, 1536 px" />
              <Phone shot="ar-quotes-390" lang="ar" alt="Quote cards at 390 px in Arabic, right to left" caption="Quotes in Arabic, 390 px" />
            </div>
          </section>

          {/* Outcome */}
          <section className="cs-sec" aria-labelledby="tl-outcome">
            <SecHead n="10" id="tl-outcome">
              Outcome
            </SecHead>
            <p className="tl-lead" data-rv>
              A working, bilingual prototype that anyone can try. It shows how I handle a regulated purchase journey end to end: comparison, extras, underwriting questions, payment, documents and the
              steps after purchase. As a concept it has no usage data, and I have not tested it with users yet.
            </p>
          </section>

          {/* Next and learned */}
          <div className="tl-close">
            <section className="cs-sec" aria-labelledby="tl-next">
              <SecHead n="11" id="tl-next">
                What I would do next
              </SecHead>
              <ul className="cs-points" data-rv>
                <li>Test the five-step journey with a small group of UAE drivers on their phones</li>
                <li>Compare the three-step and five-step versions with real tasks, not only design reasoning</li>
              </ul>
            </section>
            <section className="cs-sec" aria-labelledby="tl-learned">
              <SecHead n="12" id="tl-learned">
                What I learned
              </SecHead>
              <p className="tl-lead tl-lead--flush" data-rv>
                Fewer steps is not the same as less to do. One growing page kept the step count low, but it put choosing, checking and paying in the same place. Giving each its own step leaves the review free
                to do one job: show everything in one view before payment.
              </p>
            </section>
          </div>

          {/* Call to action */}
          <div className="cs-thanks tl-cta on-navy" data-rv>
            <Arcs />
            <div className="cs-thanks-copy">
              <p className="tl-cta-notice">{NOTICE}</p>
              <p className="tl-hero-cta">
                <ProtoLink />
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
