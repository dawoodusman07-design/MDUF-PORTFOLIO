import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { PathScroller } from "./path-scroller";
import "./case-study.css";

/*
  /case-study/neeo-wallet/ (Stage 3.4). The old static page rebuilt in React, in
  the site's navy and cream. Copy, images and structure are the old page's; the
  only wording changes are UK spelling, sentence case, "At a glance" for the
  old "Impact & Scope" box (it never held impact figures) and the location line,
  which now matches the rest of the site. Neeo's teal stays inside the screens.
  The seven screens are used exactly as exported; none is edited or generated.
*/

type Shot = "start" | "wallets" | "add-token" | "exchange-list" | "pair-chart" | "new-request" | "beec";

function Screen({ shot, alt, eager = false, sizes = "(max-width: 767px) 60vw, 280px" }: { shot: Shot; alt: string; eager?: boolean; sizes?: string }) {
  const base = `/images/optimized/case-study-neeo-wallet-img-${shot}`;
  const set = (ext: string) => [320, 640, 675].map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${base}.jpg`}
        width={675}
        height={1462}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
      />
    </picture>
  );
}

function Phone({ shot, alt, caption, eager, sizes, className = "" }: { shot: Shot; alt: string; caption?: string; eager?: boolean; sizes?: string; className?: string }) {
  return (
    <figure className={`cs-phone ${className}`}>
      <div className="cs-phone-screen">
        <Screen shot={shot} alt={alt} eager={eager} sizes={sizes} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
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

const PATH: { shot: Shot; alt: string; label: string; text: string }[] = [
  { shot: "start", alt: "Welcome screen", label: "1 · Start", text: "Choose a new or existing wallet" },
  { shot: "wallets", alt: "Wallets screen", label: "2 · Wallets", text: "See every wallet and its balances" },
  { shot: "add-token", alt: "Add new token screen", label: "3 · Add token", text: "Search for an asset and add it" },
  { shot: "exchange-list", alt: "Exchange platform pair list", label: "4 · Exchange", text: "Filter and pick a pair to trade" },
  { shot: "pair-chart", alt: "ETH to NEEO pair chart", label: "5 · Pair", text: "Read the price and the open orders" },
  { shot: "new-request", alt: "ETH to NEEO buy view with Create New and sliders", label: "6 · Buy", text: "Set the range, create a request" },
  { shot: "beec", alt: "BEEC screen with Coming soon", label: "7 · BEEC", text: "Learn about the upcoming coin" },
];

const SWATCHES = [
  { c: "#0F1A19", name: "Dark canvas", use: "Quiet ground for every screen" },
  { c: "#1FA58B", name: "Brand teal", use: "Titles, active tabs, primary actions" },
  { c: "#6EE79A", name: "Buy and price up", use: "Chart line and buy orders" },
  { c: "#F06B6B", name: "Sell and price down", use: "Chart line and sell orders" },
  { c: "#6E86B8", name: "Ethereum", use: "Wallet card and token row" },
  { c: "#B07CCB", name: "ERC20", use: "Wallet card and token row" },
  { c: "#F0A850", name: "Bitcoin", use: "Wallet card and token row" },
];

const REFINE = [
  {
    h: "Lift the dim text",
    p: "Inactive tabs, filter chips and the \u201cComing soon!\u201d label sit close to the background, and light text on the brightest wallet cards is hard to read. I would raise them to at least 4.5:1 contrast.",
  },
  { h: "Never rely on colour alone", p: "Buy and sell columns and price trends are separated mostly by green and red. I would add a sign or label for colour-blind users." },
  {
    h: "Review before money moves",
    p: "Create New is a quiet text link with no visible summary of what will happen. I would add a review step with both amounts, fees and the resulting balance before an order is placed.",
  },
  {
    h: "Rebalance the first screen",
    p: "The filled button serves people who already have a wallet, while new users get the neutral one. I would test which path most people take and give it the stronger emphasis.",
  },
  { h: "Design the real states", p: "The lists repeat sample rows. I would design the empty, loading and error states for each list." },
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

export function NeeoWalletCaseStudy() {
  return (
    <>
      {/* Hero */}
      <header className="hp-panel hp-panel--navy900 cs-hero on-navy">
        <Arcs />
        <div className="hp-wrap">
          <nav className="cs-crumbs" aria-label="Breadcrumb" data-rv>
            <ol role="list">
              <li>
                <a href="/work/">Work</a>
              </li>
              <li aria-current="page">Neeo Wallet</li>
            </ol>
          </nav>
          <div className="cs-hero-grid">
            <div className="cs-hero-copy">
              <p className="hp-eyebrow" data-rv>
                UI/UX case study
              </p>
              <h1 className="t-h1" data-rv>
                Neeo <span className="hp-title-accent">Wallet</span>
              </h1>
              <p className="cs-tag cs-tag--lead" data-rv>
                More than a place to <em>store</em> crypto: one app to <em>hold</em> and <em>trade</em>.
              </p>
              <p className="cs-tag cs-tag--muted" data-rv>
                Several <em>wallets</em>, each with its own balances, and an <em>exchange</em> built into the same mobile app.
              </p>
              <ul className="cs-chips" aria-label="Project details" data-rv>
                <li>Mobile app</li>
                <li>iOS and Android</li>
                <li>Designed in Figma</li>
              </ul>
              <div className="cs-glance" data-rv>
                <p className="t-label cs-label">At a glance</p>
                <p>iOS and Android · 7 core screens · Wallet and exchange in one app</p>
              </div>
            </div>
            <div className="cs-hero-art" data-rv>
              <span className="cs-plate" aria-hidden="true" />
              <Phone shot="wallets" alt="Neeo Wallet wallets screen with stacked, colour-coded wallet cards" eager sizes="(max-width: 767px) 64vw, 300px" />
            </div>
          </div>
        </div>
      </header>

      <div className="hp-panel hp-panel--cream cs-body">
        <div className="hp-wrap">
          {/* 01 Overview */}
          <section className="cs-sec" aria-labelledby="cs-overview">
            <SecHead n="01" id="cs-overview">
              Project overview
            </SecHead>
            <div className="cs-two">
              <div className="cs-copy" data-rv>
                <p className="t-label cs-label">Description</p>
                <p>Neeo Wallet is a mobile crypto wallet with an exchange inside it. People can keep several wallets, add tokens, and trade pairs such as ETH/NEEO without leaving the app.</p>
                <p>This case study covers seven screens: the welcome screen, the wallets overview, token search, the exchange pair list, a pair chart, the buy and create-request view, and BEEC, the project&rsquo;s upcoming coin.</p>
                <dl className="cs-facts">
                  <div>
                    <dt className="t-label">Product</dt>
                    <dd>Neeo Wallet</dd>
                  </div>
                  <div>
                    <dt className="t-label">Platform</dt>
                    <dd>iOS and Android</dd>
                  </div>
                  <div>
                    <dt className="t-label">Discipline</dt>
                    <dd>UX and UI design</dd>
                  </div>
                  <div>
                    <dt className="t-label">Tool</dt>
                    <dd>Figma</dd>
                  </div>
                </dl>
              </div>
              <div className="cs-tilt" data-rv>
                <Phone shot="start" alt="Welcome screen with Next and I have a wallet already buttons" />
                <Phone shot="wallets" alt="Wallets overview" />
              </div>
            </div>
          </section>

          {/* 02 Scope */}
          <section className="cs-sec" aria-labelledby="cs-scope">
            <SecHead n="02" id="cs-scope">
              Scope
            </SecHead>
            <div className="cs-boxes">
              {[
                { h: "Account", items: ["Welcome and entry", "Wallets overview", "Add a new token"] },
                { h: "Exchange", items: ["Pair list with filters", "Pair chart and order lists", "Buy and create a request"] },
                { h: "BEEC", items: ["Project introduction", "Coming soon state", "Fourth tab in the bottom bar"] },
              ].map((b, i) => (
                <article key={b.h} className="cs-box" data-rv style={{ "--i": i } as CSSProperties}>
                  <h3 className="t-card">{b.h}</h3>
                  <ul>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 03 Challenge */}
          <section className="cs-sec" aria-labelledby="cs-challenge">
            <SecHead n="03" id="cs-challenge">
              Design challenge
            </SecHead>
            <div className="cs-two cs-two--flip">
              <div className="cs-statements">
                <article className="cs-statement" data-rv>
                  <h3 className="cs-tab cs-tab--warn">Challenge</h3>
                  <p>
                    A wallet is for looking after money: check balances, send, receive. An exchange is for comparing prices and placing orders. Putting both in one phone app risks a screen that reads
                    like a spreadsheet, where a person cannot tell where their money is.
                  </p>
                </article>
                <article className="cs-statement" data-rv>
                  <h3 className="cs-tab cs-tab--ok">Response</h3>
                  <p>
                    Keep the wallet side calm and card-based. Keep the exchange side dense but ordered: find a pair, read the market, place a request. Use one colour language for assets and for buy
                    and sell on every screen.
                  </p>
                </article>
              </div>
              <div className="cs-pair" data-rv>
                <Phone shot="exchange-list" alt="Exchange platform with filters and a list of pairs" />
                <Phone shot="pair-chart" alt="ETH to NEEO pair with a price chart and order lists" />
              </div>
            </div>
          </section>

          {/* 04 User flow */}
          <section className="cs-sec" aria-labelledby="cs-flow">
            <SecHead n="04" id="cs-flow">
              User flow
            </SecHead>
            <div className="cs-flow" data-rv>
              <ul className="cs-legend" aria-label="Flow legend">
                <li>
                  <i className="cs-node cs-node--start" />
                  Starting point
                </li>
                <li>
                  <i className="cs-node cs-node--decision" />
                  Decision point
                </li>
                <li>
                  <i className="cs-node" />
                  User flow path
                </li>
              </ul>
              <div className="cs-spine">
                <span className="cs-node cs-node--start">Open the app</span>
                <span className="cs-arrow" aria-hidden="true">
                  ↓
                </span>
                <span className="cs-node">Welcome screen</span>
                <span className="cs-arrow" aria-hidden="true">
                  ↓
                </span>
                <span className="cs-node cs-node--decision">New or returning?</span>
                <span className="cs-arrow" aria-hidden="true">
                  ↓
                </span>
                <div className="cs-row">
                  <span className="cs-node">Next</span>
                  <span className="cs-node">I have a wallet already</span>
                </div>
                <span className="cs-arrow" aria-hidden="true">
                  ↓
                </span>
                <span className="cs-node">Wallets overview</span>
                <span className="cs-arrow" aria-hidden="true">
                  ↓
                </span>
              </div>
              <div className="cs-lanes">
                {[
                  { h: "Tokens", nodes: ["Add new token", "Search the token list", "Add Ethereum, ERC20, Waves or Bitcoin"], last: false },
                  { h: "Exchange", nodes: ["Exchange platform", "Filter pairs, favourite a pair", "Pair chart with order lists", "Buy tab or Create New", "Set amounts, place request"], last: true },
                  { h: "BEEC", nodes: ["BEEC tab", "Read about the coin", "Coming soon"], last: false },
                ].map((lane) => (
                  <div key={lane.h} className="cs-lane">
                    <p className="t-label cs-label">{lane.h}</p>
                    {lane.nodes.map((n, i) => (
                      <span key={n} className="cs-lane-step">
                        <span className={`cs-node${lane.last && i === lane.nodes.length - 1 ? " cs-node--decision" : ""}`}>{n}</span>
                        {i < lane.nodes.length - 1 ? (
                          <span className="cs-arrow" aria-hidden="true">
                            ↓
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <p className="cs-note">Built from the screens in this study. Steps between them, such as the rest of onboarding, are not shown.</p>
            </div>

            <div className="cs-path-head" data-rv>
              <h3 className="t-label cs-label">The main path</h3>
              <p>From first launch to the BEEC teaser, in seven screens.</p>
              <p className="cs-path-hint">
                Swipe to see all seven screens
                <ArrowRight aria-hidden="true" />
              </p>
            </div>
            <div className="cs-path-wrap" data-rv>
              <PathScroller label="Main path through the app, seven screens">
              {PATH.map((s) => (
                <li key={s.shot} className="cs-step">
                  <div className="cs-phone cs-phone--sm">
                    <div className="cs-phone-screen">
                      <Screen shot={s.shot} alt={s.alt} sizes="(max-width: 767px) 40vw, 180px" />
                    </div>
                  </div>
                  <p className="t-label cs-step-label">{s.label}</p>
                  <p className="cs-step-text">{s.text}</p>
                </li>
              ))}
            </PathScroller>
            </div>
          </section>

          {/* 05 Style guide */}
          <section className="cs-sec" aria-labelledby="cs-style">
            <SecHead n="05" id="cs-style">
              Style guide
            </SecHead>
            <ul className="cs-swatches" role="list">
              {SWATCHES.map((s, i) => (
                <li key={s.name} className="cs-swatch" data-rv style={{ "--i": i % 4 } as CSSProperties}>
                  <span className="cs-ring" style={{ "--c": s.c } as CSSProperties} aria-hidden="true" />
                  <h3>{s.name}</h3>
                  <p className="cs-hex">{s.c}</p>
                  <p>{s.use}</p>
                </li>
              ))}
            </ul>
            <div className="cs-rules">
              {[
                { h: "Colour carries state", p: "Green and red mark direction in order lists and on the price chart, so the same colour always means the same thing." },
                { h: "Colour identifies assets", p: "Each asset keeps one colour from the wallet card to the token list." },
                { h: "Cards for holding, rows for trading", p: "Rounded cards give wallets weight. Compact rows keep long order lists easy to scan." },
              ].map((r, i) => (
                <article key={r.h} data-rv style={{ "--i": i } as CSSProperties}>
                  <h3 className="t-card">{r.h}</h3>
                  <p>{r.p}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 06 Final screens */}
          <section className="cs-sec" aria-labelledby="cs-final">
            <SecHead n="06" id="cs-final">
              Final screens
            </SecHead>

            <div className="cs-group">
              <div className="cs-copy" data-rv>
                <p className="t-label cs-label">Onboarding, wallets and tokens</p>
                <h3 className="t-large cs-h3">One promise, then wallets you can tell apart</h3>
                <p className="cs-intro">The welcome screen says one thing: private keys and transactions stay safe. After that, each wallet is a card with its own colour.</p>
                <ul className="cs-points">
                  <li>
                    <strong>New users</strong> continue with Next, a neutral button.
                  </li>
                  <li>
                    <strong>Returning users</strong> get the filled brand-colour button: &ldquo;I have a wallet already&rdquo;.
                  </li>
                  <li>
                    <strong>Security first.</strong> The product&rsquo;s promise is stated before any form appears.
                  </li>
                  <li>
                    <strong>Cards fold detail.</strong> Each card shows name, short address and the main balances, then folds the rest into &ldquo;... and 5 more&rdquo;.
                  </li>
                  <li>
                    <strong>Add with context.</strong> Token search shows price and a trend arrow before anything is added.
                  </li>
                  <li>
                    <strong>Bottom navigation</strong> keeps four destinations one tap away: Wallets, Exchange, BEEC and Settings.
                  </li>
                </ul>
              </div>
              <div className="cs-shelf" data-rv>
                <Phone shot="start" alt="Welcome screen" caption="Welcome" />
                <Phone shot="wallets" alt="Wallets overview" caption="Wallets" />
                <Phone shot="add-token" alt="Add new token" caption="Add token" />
              </div>
            </div>

            <div className="cs-group">
              <div className="cs-copy" data-rv>
                <p className="t-label cs-label">Exchange</p>
                <h3 className="t-large cs-h3">Trading without leaving the wallet</h3>
                <p className="cs-intro">The flow gets narrower at each step: find a pair, read the market, place a request.</p>
                <ul className="cs-points">
                  <li>
                    <strong>Find.</strong> Filter chips for All, ETH, BTC and USDT, a custom token-to-token filter, favourite stars and a 24h volume column. &ldquo;My requests&rdquo; is one tab away.
                  </li>
                  <li>
                    <strong>Read.</strong> A two-line price chart with a 1d and 1w switch sits above order lists in the same green and red as the chart.
                  </li>
                  <li>
                    <strong>Place.</strong> The Buy tab adds range sliders for ETH and NEEO above the order list, with Create New beside it.
                  </li>
                </ul>
              </div>
              <div className="cs-shelf" data-rv>
                <Phone shot="exchange-list" alt="Exchange platform pair list" caption="Find a pair" />
                <Phone shot="pair-chart" alt="Pair chart with buy and sell lists" caption="Read the market" />
                <Phone shot="new-request" alt="Buy view with sliders and Create New" caption="Place a request" />
              </div>
            </div>

            <div className="cs-group">
              <div className="cs-copy" data-rv>
                <p className="t-label cs-label">BEEC</p>
                <h3 className="t-large cs-h3">A teaser that explains itself</h3>
                <p className="cs-intro">BEEC gets its own tab. The screen says what the coin is, in two short paragraphs, and marks it as coming soon.</p>
                <ul className="cs-points">
                  <li>
                    <strong>One logo, one idea.</strong> The multicoloured mark sits above a plain description of a coin that combines Bitcoin, Ethereum and your favourite ERC 20 token.
                  </li>
                  <li>
                    <strong>Honest status.</strong> &ldquo;Coming soon!&rdquo; tells people the feature is not live yet.
                  </li>
                  <li>
                    <strong>Same shell.</strong> The bottom bar and dark canvas stay the same, so the tab feels part of the app.
                  </li>
                </ul>
              </div>
              <div className="cs-shelf cs-shelf--one" data-rv>
                <Phone shot="beec" alt="BEEC screen with logo, description and Coming soon" caption="BEEC" />
              </div>
            </div>
          </section>

          {/* 07 Refine */}
          <section className="cs-sec" aria-labelledby="cs-refine">
            <SecHead n="07" id="cs-refine">
              What I would refine
            </SecHead>
            <div className="cs-refine">
              {REFINE.map((r, i) => (
                <article key={r.h} data-rv style={{ "--i": i % 3 } as CSSProperties}>
                  <h3 className="t-card">{r.h}</h3>
                  <p>{r.p}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Thanks */}
          <section className="cs-thanks on-navy" aria-labelledby="cs-thanks" data-rv>
            <Arcs />
            <div className="cs-thanks-copy">
              <h2 id="cs-thanks" className="cs-h2">
                Thank you for reading
              </h2>
              <p>Questions and feedback on the Neeo Wallet screens are welcome.</p>
              <dl className="cs-thanks-meta">
                <div>
                  <dt className="t-label">Designer</dt>
                  <dd>Muhammad Dawood Usman Farooq, Product Designer (UI/UX)</dd>
                </div>
                <div>
                  <dt className="t-label">Email</dt>
                  <dd>
                    <a href="mailto:dawoodusman07@gmail.com">dawoodusman07@gmail.com</a>
                  </dd>
                </div>
                <div>
                  <dt className="t-label">Based in</dt>
                  <dd>Lahore, Pakistan · Working remotely with teams worldwide</dd>
                </div>
              </dl>
            </div>
            <Phone shot="start" alt="Neeo Wallet welcome screen" className="cs-thanks-phone" />
          </section>
        </div>
      </div>
    </>
  );
}
