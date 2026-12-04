# Portfolio Redesign Proposal — Muhammad Dawood Usman Farooq

**Branch:** `portfolio-revamp` (branched from `main` baseline `ca2ce44`)  
**Source of Truth:** `d:\MDUF Portfolio\deploy-6afc36c3cc7993b9c96e36b5` (Netlify live deploy snapshot)  
**Baseline Mobile Lighthouse (`https://mdawoodportfolio.netlify.app`):** Performance **73**, Accessibility **96**, Best Practices **100**, SEO **100**  
**Phase:** Phase 0 — Analysis & Creative Direction (no site code modified)

---

## 1. Codebase & Architecture Inspection

### Current Build & File Structure
The downloaded Netlify deploy (`main`) is **built static output** (no `package.json` or `src/` folder):
- **Home SPA shell:** `index.html` mounts `<div id="root"></div>` and loads a compiled Vite/React + Framer Motion bundle (`assets/index-BQddHU62.js`, 465 KB) and stylesheet (`assets/index-BqH25Hll.css`, 156 KB).
- **Static / semi-static routes:**
  - `process/index.html` (14-step methodology + `HowTo` JSON-LD)
  - `faq/index.html` (FAQ route)
  - `motion/index.html` (Motion & Video route)
  - `case-study/neeo-wallet/index.html` (standalone static HTML/CSS case study)
  - `brand-guidelines.html` (older charcoal-and-gold guidelines — left untouched per instructions)
- **Config & SEO files:**
  - `_redirects`: 301s for `/work/neeo-wallet` and old CV URLs, 302s for `/work/figma-design-system` and `/work/ai-prototyping-claude`, and `/* /index.html 200` SPA fallback. (`netlify.toml` is not present on `main`.)
  - `sitemap.xml`, `robots.txt`, `llms.txt`.
- **Fonts & Media:**
  - Self-hosted `.woff2` fonts in `/fonts/`: `Plus Jakarta Sans` (400, 500, 600, 700, 800) and `Caveat` (600, 700), plus `Space Mono` declared in CSS tokens.
  - Preloaded AVIF/WebP portrait variants (`dawood_portrait_{320,440,640,880}w.{avif,webp}`), optimized work thumbnails in `/images/optimized/`, and `/images/og-image.png`.

### Key Pre-Build Findings
1. **SPA Rendering vs. Static HTML (Question A):** On `main`, `index.html` only contains `<div id="root"></div>`, a `<noscript>` summary, JSON-LD, and a hidden Netlify form — **all of the live home page sections and copy are rendered by the React SPA bundle (`assets/index-BQddHU62.js`)**. (By contrast, `/case-study/neeo-wallet/index.html` and `/process/index.html` already hold static HTML.) **How every word is preserved:** I will extract every existing string directly from `assets/index-BQddHU62.js`, `process/index.html`, and `case-study/neeo-wallet/index.html` and write it verbatim into static HTML5 before JavaScript runs, applying only the approved wording changes.
2. **Colour System & New Variables (Question B):** The proposal keeps the existing CSS variables from `assets/index-bqh25hll.css` (`--bg: #fbf9f1`, `--bg-outer: #f4efe6`, `--surface: #fff`, `--surface-warm: #f6f3eb`, `--dark-espresso: #161513`, `--ink: #161513`, `--ink-muted: #6b655f`, `--line: #e5dfc9`, `--line-subtle: #ede8dc`, `--accent: #f7941d`, `--accent-hover: #e08212`, `--accent-soft: #f7941d1f`). The **new** variables introduced for the navy sections and WCAG 2.2 AA contrast are:
   - `--navy: #0C0E1A` *(taken from the existing DUF monogram SVG background, promoted to a section surface)*
   - `--navy-elevated: #141729` *(card surface on navy bands)*
   - `--navy-border: rgba(251, 249, 241, 0.14)`
   - `--ink-on-navy: #FBF9F1` *(reuses `--bg` for text on navy)*
   - `--muted-on-navy: #C4C7D6` *(WCAG AA muted text on `#0C0E1A`)*
   - `--accent-ink: #B85D00` *(darkened orange for `>= 4.5:1` text contrast on cream `#FBF9F1`)*
   - `--status-green: #38D399` *(availability dot)*
3. **CV Plan (`/cv/` Page):** Do not use `dawood-usman-farooq-cv-2026.pdf`. Create a dedicated `/cv/` page (`cv/index.html`) built **only** from content already on the live site (Experience, About, Core Skills — no education or invented items), writing `myAlfred` strictly as `From 2024` with no start/end beyond that. Include a **Print / Save as PDF** button (`window.print()` with a clean `@media print` stylesheet), apply the same navy-and-orange + cream visual language, add `/cv/` to `sitemap.xml`, and link the hero's **Download CV** button to `/cv/`.
4. **Open Graph image (`images/og-image.png`):** Displays `UX/UI DESIGNER / Muhammad Dawood / Fintech · Insurtech · Design systems / AI-assisted prototyping`. It does **not** show the old "DESIGN, BUILD, CONTENT AND GROWTH" hero text, so it remains usable as-is.
5. **Missing static pages on `main`:** `/cv/`, `/services/product-design/`, `/work/`, `/working-together/`, `/privacy/`, and `/terms/` do not exist as physical HTML directories in the deploy folder. In Stages 2–3 we will build clean, crawlable static HTML pages for every route so all content exists in HTML before JavaScript runs.

---

## 2. Existing Site Review (Section & Page Audit)

| Surface | What Works | What Is Weak | Must-Keep Content |
| :--- | :--- | :--- | :--- |
| **Home Hero** | Fast AVIF portrait preload, clear name and Lahore/remote positioning. | SPA hydration delays rendering; generic layout lacks architectural depth and clear dual-audience framing (hiring + consulting). | Portrait, skill pills (+2 new), name, 2-line H1, bio, blinking status, Contact/WhatsApp/Case-study CTAs. |
| **Capabilities / Services** | Clear numbering and concise descriptions. | Mixes core product design with removed services (`07 Email design`, `08 Motion and video`, `WordPress / Shopify`). | Product Design card & link to `/services/product-design/`, plus new dual-audience cards. |
| **Selected Work** | Strong real-world fintech/insurance context (`InsuranceMarket.ae`, `InvestmentMarket.ae`, `Neeo Wallet`). | Uses `2024 – PRESENT` and present-tense verbs (`I work on`); lacks tactile hover preview / cursor label craft. | `myAlfred` group disclaimer, `InsuranceMarket.ae`, `InvestmentMarket.ae`, `Neeo Wallet` card, video/motion card. |
| **Process (Home & `/process/`)** | 14-step Figma → Claude → HTML workflow is a strong differentiator. | Home section doesn't visually connect the 4 phases; `/process/` lacks a live phase index. | Exact 4 phase names, step ranges (`01–03`, `04–08`, `09–12`, `13–14`), and all 14 step descriptions. |
| **Tools / Skills** | Clear Figma + Claude narrative. | Currently includes `WordPress / Shopify / Framer / React` and `video editing` under "Also can do". | 3-step pipeline (`Figma` → `Claude / Claude Code` → `Working HTML prototype`), Gemini & ChatGPT cards, 8-item deliverables grid. |
| **Experience** | Clear 5-company chronology. | Uses `Jun 2024 – Present` and `Contract` for myAlfred; mentions `ad content` (Mahir) and `company website` (NeeoPal). | All 5 roles (`myAlfred`, `Gather Labs`, `Ingenious Concepts`, `Mahir Company`, `NeeoPal`) and their dates/locations. |
| **FAQ & Contact** | Helpful answers; Netlify form already configured. | FAQ says `I'm currently a UI/UX Designer at myAlfred`; Contact budget is USD-only; no copy-email button. | All 7 existing Q&As + new `Do you use AI?` Q&A (8 total); Netlify form fields + USD/PKR currency switch. |
| **`/case-study/neeo-wallet/`** | Cleanest static HTML/CSS execution on the site; numeral-behind-heading motif and phone frames. | Dark-mode teal tokens (`#3CCDB0`) diverge from the main navy-and-orange system. | All case study copy, metrics, phone screens, and structure. |

---

## 3. Reference Site Analysis (Principles to Borrow vs. Leave Behind)

### A. `https://prypco.com/` (Dubai Fintech)
- **Observed Patterns:** High-contrast dark-to-light-to-dark macro rhythm (`#0D0D0F` ↔ `#F4F4F6`); floating rounded header pill on scroll; scroll-scrubbed word-by-word text highlight in the founder quote; 3-card sticky-stacking deck; pill CTAs with directional arrow badges (`↗`).
- **Borrow:** Macro dark/light rhythm for narrative pacing; scroll-scrubbed editorial highlight for key statements; pill CTAs with directional arrow badges.
- **Leave Behind:** Count-up KPI stat cards (no invented metrics allowed), 3D robotic hand illustration, sticker clutter in the footer, floating bottom promo dock.

### B. `https://cred.club/` (Premium Credit Fintech)
- **Observed Patterns:** Unbroken `#000000` chiaroscuro canvas; crisp `0px` hairline borders; editorial serif + geometric sans contrast; scroll-scrubbed manifesto reveal; volumetric rim lighting behind hardware/card frames.
- **Borrow:** Studio rim lighting and dark-surface depth (using our deep navy `#0C0E1A` instead of pure `#000000`) to make UI/device frames feel physical and engineered; subtle hairline structural borders.
- **Leave Behind:** Unbroken all-black monotony (we need navy + warm cream alternation), lowercase-only display type, persistent QR widget.

### C. `https://miguelrecio.es/` (Designer Portfolio)
- **Observed Patterns:** Swiss-editorial grid with `1px` hairlines; `Alt+G` interactive grid overlay; split-text headings; `→` rotating to `↗` on hover; custom cursor label (`VIEW CONCEPT`) over work items; dual counter-scrolling marquees with pause/play; dedicated `Pause all motion` control; sticky split-column layouts for long lists/FAQs.
- **Borrow:** `Pause all motion` accessibility control, `Alt+G` 8 pt grid inspector, dual counter-scrolling marquees, cursor label (`View case` / `Visit`) on fine pointers, arrow rotation (`→` to `↗`), sticky left-column + scrolling right-column splits for Experience/FAQ/Process.
- **Leave Behind:** Ultra-condensed brutalist red aesthetic, `BOOK A CALL` floating dock, client testimonial grids and award ribbons (no invented testimonials/awards).

---

## 4. Creative Direction: **"Precision Instrument"**

### Concept & Mood
**Precision Instrument** treats the portfolio like a bespoke financial-grade product specification: warm editorial paper (`#FBF9F1`) paired with deep architectural navy (`#0C0E1A`) and calibrated signal orange (`#F7941D`). Every section feels engineered, tactile, and calm — confident enough for a Head of Product hiring a senior product designer, and structured enough for a fintech founder evaluating a design consultant.

### Brand Integration
- **Palette:** Alternates deep navy (`#0C0E1A` / `#141729`) for high-focus hero, Selected Work, 3D stack, and footer with warm cream (`#FBF9F1` / `#F6F3EB`) for reading-heavy sections (Capabilities, Process, Experience, Working Together, FAQ, Contact). Signal orange (`#F7941D`) is reserved strictly for active states, directional cues, status indicators, and key focal highlights.
- **Typography:** `Plus Jakarta Sans` (weights 400–800) for crisp geometric hierarchy; `Space Mono` / monospace for step numbers, coordinates, and technical metadata (`01–03`, `UI/UX DESIGNER`); `Caveat` used sparingly for personal margin notes.
- **DUF Monogram:** Anchors the top-left header mark, favicon, and footer colophon as an architectural seal.

### Language of Light, Depth, Shadow & Layering
1. **Surface Elevation:** Subtle `1px` hairline borders paired with soft directional ambient shadows (`0 24px 60px -24px rgba(12,14,26,0.22)`).
2. **Rim Lighting:** On dark navy sections, device frames and cards catch a faint top-edge highlight (`rgba(255,255,255,0.12)`) and a restrained navy-to-orange radial glow (`#F7941D`) behind focal hardware.
3. **Foreground / Midground / Background:** Background carries subtle 8 pt architectural grid hairlines; midground holds structural cards and connecting lines; foreground elevates interactive device frames and CTAs.

### Motion Principles
1. **First-Paint Honesty:** Hero H1, CTAs, and portrait are visible immediately on first paint — zero blocking preloaders or hidden above-the-fold text.
2. **Explain & Guide:** Motion traces causal relationships (e.g., the 4-phase connecting line, the 3D Figma → Code → Phone stack separating on scroll).
3. **Restrained Tactility:** Hover states respond with `transform` and `opacity` only (3D card tilt, arrow rotation `→` to `↗`, cursor pill label).
4. **Finite Ambient Loops:** Any ambient glow (like the hero portrait aura) settles within 5 seconds; marquees pause on hover, focus, or via the global control.
5. **Reversible & Interruptible:** Scroll-triggered timelines scrub smoothly or trigger cleanly once without trapping native scroll.
6. **Universal Accessibility:** A persistent `Pause all motion` toggle and `prefers-reduced-motion: reduce` both collapse all motion to static frames.

---

## 5. Hero Visual Concepts (6 Options: A–F)

### Concept A: **Architectural Portrait Stage with Calibrated Depth Frame**
- **Description:** A 2-column asymmetric split on deep navy (`#0C0E1A`): left column holds the eyebrow, 2-line H1, concise bio, blinking availability dot, and all four CTAs (`View case studies`, `Download CV` → `/cv/`, `Email me`, `Message on WhatsApp`); right column frames Dawood's portrait inside a precision hairline reticle with an interactive 3D pointer tilt, floating skill pills (including `AI-assisted workflow` and `Working HTML prototypes`), and a slow navy-to-orange rim glow behind the frame that settles after 5 seconds.
- **Layout Sketch:**
```
+------------------------------------------------------------------+
| [DUF]  Capabilities  Work  Process  Experience  [Pause Motion]   |
+------------------------------------------------------------------+
|  MUHAMMAD DAWOOD USMAN FAROOQ · LAHORE, PAKISTAN                 |
|                                        +----------------------+  |
|  Muhammad Dawood Usman Farooq          |   [Soft Navy→Orange  |  |
|  Product Designer (UI/UX) |            |    Glow Frame]       |  |
|  Fintech & Insurance                   |      [PORTRAIT]      |  |
|                                        |  [Figma] [AI-assisted|  |
|  UI/UX designer with 6+ years...       |   workflow] [HTML]   |  |
|  ● Open to remote roles & consulting   +----------------------+  |
|  [View case studies ↗] [Download CV] [Email me] [WhatsApp ↗]     |
+------------------------------------------------------------------+
```
- **Technology:** Pure HTML/CSS + CSS 3D `perspective` + lightweight vanilla JS pointer-tilt (~1 KB), zero WebGL overhead.
- **Performance Cost:** Near-zero JS cost; AVIF portrait preloaded with `fetchpriority="high"` and explicit `width`/`height` for fast mobile LCP.
- **390 px Phone & Reduced Motion:** Single column with H1 + CTAs above portrait card; reduced motion disables 3D tilt and 5s aura animation.

### Concept B: **Interactive 3D Wireframe Token Lattice (OGL WebGL)**
- **Description:** Concept A's left typography paired with a subtle, low-contrast 3D isometric token/grid lattice rendered in OGL behind the portrait frame that rotates gently with pointer movement.
- **Layout Sketch:** Same 2-column split as Concept A, with a faint 3D wireframe lattice behind the portrait card.
- **Technology:** OGL (~8 KB gzipped), dynamically imported after first paint, skipped on `Save-Data` or low-memory devices.
- **Performance Cost:** ~8–12 KB JS + GPU compositing; higher risk to mobile Lighthouse TBT.
- **390 px Phone & Reduced Motion:** Single column; WebGL skipped on low-memory/Save-Data and replaced by static hairline grid on reduced motion.

### Concept C: **Layered UI Spec Sheet Backdrop**
- **Description:** Full-bleed hero with a tilted, semi-transparent Figma token/spec grid layer behind the right-hand portrait, shifting parallax depth on scroll.
- **Layout Sketch:** Typography left, portrait overlapping a tilted 2.5D UI spec card right.
- **Technology:** HTML/CSS + GSAP `ScrollTrigger` parallax.
- **Performance Cost:** Low (~0 KB extra beyond GSAP), though visually busier behind the skill pills.
- **390 px Phone & Reduced Motion:** Tilted backdrop flattens behind the portrait card; parallax disabled on reduced motion.

### Concept D: **Split Spec Ledger (Navy Editorial Left + Cream Spec Column Right)**
- **Description:** A sharp two-tone architectural split: the left 60% is deep navy (`#0C0E1A`) carrying the eyebrow, 2-line H1, bio, blinking status, and 4 CTAs; the right 40% is a full-height warm cream (`#FBF9F1`) "spec sheet" panel with a `1px` orange hairline divider, holding the portrait, a live 3-tier token readout (`Primitive → Semantic → Component`), and the skill pills. On scroll, the cream ledger column glides at a subtle parallax offset against the navy stage.
- **Layout Sketch:**
```
+------------------------------------+-----------------------------+
| NAVY (#0C0E1A)                     | CREAM (#FBF9F1) LEDGER      |
| MUHAMMAD DAWOOD · LAHORE           | +-------------------------+ |
| Muhammad Dawood Usman Farooq       | |       [PORTRAIT]        | |
| Product Designer (UI/UX) | ...     | +-------------------------+ |
| UI/UX designer with 6+ years...    | TOKEN: --accent: #F7941D    |
| ● Open to remote roles...          | [Figma] [AI-assisted] [...] |
| [View case studies ↗] [CV] ...     |                             |
+------------------------------------+-----------------------------+
```
- **Technology:** HTML/CSS Grid + deferred GSAP `ScrollTrigger` subtle Y-offset.
- **Performance Cost:** Very low (0 KB extra JS beyond GSAP; crisp first-paint H1).
- **390 px Phone & Reduced Motion:** Cream ledger stacks cleanly below the navy H1/CTA block as a rounded card; parallax offset disabled on reduced motion.

### Concept E: **Kinetic Monogram Horizon (Full-Width Display Band + Docked Portrait)**
- **Description:** Breaks the 2-column mould into a horizontal two-tier editorial stage on `#0C0E1A`: the upper tier spans full width so the 2-line H1 reads at monumental scale (`clamp(2.25rem, 5vw, 4.25rem)`) above a `1px` orange-accented rule; the lower tier splits into bio + status + 4 CTAs on the left and a compact horizontal portrait + skill pills dock on the right, backed by a faint architectural `DUF` watermark that drifts slowly on scroll.
- **Layout Sketch:**
```
+------------------------------------------------------------------+
| MUHAMMAD DAWOOD USMAN FAROOQ · LAHORE, PAKISTAN                  |
| Muhammad Dawood Usman Farooq                                     |
| Product Designer (UI/UX) | Fintech & Insurance                   |
| ---------------------------------------------------------------- |
| UI/UX designer with 6+ years...       | [PORTRAIT] [Skill Pills] |
| ● Open to remote roles & consulting   |  (compact horizontal     |
| [View case studies ↗] [CV] [Email]    |   docked frame)          |
+------------------------------------------------------------------+
```
- **Technology:** HTML/CSS Grid + lightweight CSS/GSAP watermark drift.
- **Performance Cost:** Very low (~0 KB extra); slightly taller above-the-fold height on 1024 px viewports.
- **390 px Phone & Reduced Motion:** Stacks naturally (H1 → divider → bio/CTAs → compact portrait dock); watermark drift stops on reduced motion.

### Concept F: **Layered Case-File Stack (Portrait + Fanning Craft Cards)**
- **Description:** A 2-column split on `#0C0E1A` where the right-hand portrait sits at the front of a physical 3-card fan: two crisp, hairline-bordered spec cards peek out at slight angles behind its left and right edges (one showing a 3-step Figma → HTML token snippet, one showing a wireframe flow node). On pointer hover or initial scroll, the rear cards fan outward by a few degrees with subtle depth shadows, while the portrait stays anchored.
- **Layout Sketch:**
```
+------------------------------------------------------------------+
|  MUHAMMAD DAWOOD USMAN FAROOQ · LAHORE, PAKISTAN                 |
|                                     / +------------------+ \     |
|  Muhammad Dawood Usman Farooq      /  |   [PORTRAIT]     |  \    |
|  Product Designer (UI/UX) |       |   |  (Front Card)    |   |   |
|  Fintech & Insurance               \  | [Pills...]       |  /    |
|  [View case studies ↗] [CV] ...     \ +------------------+ /     |
+------------------------------------------------------------------+
```
- **Technology:** Pure CSS 3D `transform` + pointer/hover transitions + optional GSAP scroll fan.
- **Performance Cost:** Low (0 KB extra JS; needs `overflow-x: clip` on `.hero` so angled rear cards never cause horizontal scroll).
- **390 px Phone & Reduced Motion:** Rear cards tuck neatly as subtle `4px` offset border layers behind the portrait (no horizontal overflow); fan rotation disabled on reduced motion.

### Hero Concepts Comparison (A–F)

| Concept | Visual Impact | Performance Cost | Risk |
| :--- | :--- | :--- | :--- |
| **A. Architectural Portrait Stage** *(Recommended)* | High — crisp chiaroscuro navy frame, 5s glow, 3D tilt | Very Low (~1 KB JS) | Very Low |
| **B. 3D Wireframe Token Lattice (OGL)** | High — interactive WebGL depth | Medium (~8–12 KB + GPU) | Medium (TBT on low-end mobile) |
| **C. Layered UI Spec Sheet Backdrop** | Medium — tilted background grid | Low | Medium (pills readability over grid) |
| **D. Split Spec Ledger** *(Runner-up 1)* | Very High — dramatic navy/cream editorial split | Very Low | Low (needs clean mobile border transition) |
| **E. Kinetic Monogram Horizon** | High — monumental full-width display H1 | Very Low | Medium (pushes portrait lower on 1024 px) |
| **F. Layered Case-File Stack** *(Runner-up 2)* | High — tactile 3-card fan behind portrait | Low | Low-Medium (must clip angled cards at 390 px) |

**Recommendation:** **Concept A** (best balance of mobile LCP speed, zero layout shift, and clean hierarchy), with **Concept D (Split Spec Ledger)** and **Concept F (Layered Case-File Stack)** as the two strongest runners-up.

---

## 6. Section-by-Section Plan

### Home Page (13 Sections + Footer)
1. **Hero (`#top`)** — *Stage 1:* 2-column navy stage (or chosen concept A–F); portrait 3D pointer tilt (fine pointers), 5s settling aura, `+2` new pills. `Download CV` links to `/cv/` (not the old PDF).
2. **Marquee Strip:** Dual counter-scrolling bands (`#0C0E1A` top, `#F6F3EB` bottom), pausing on hover, focus, and `Pause all motion`.
3. **Capabilities (`#capabilities`):** Cream surface; existing Product Design card (`/services/product-design/`) + two stacked **"Ways to work with me"** cards.
   - **Draft Copy for Approval:**
     - **Remote or full-time role:** *"Embedded in your product team across time zones. I own user flows, Figma design systems, high-fidelity UI, working HTML prototypes and developer handoff."*
     - **Design consulting:** *"Focused engagement for fintech and insurance teams. I audit complex journeys, simplify multi-step flows and deliver developer-ready specs and prototypes."*
   - *Note on 5-step strip:* Current `rf` array mixes removed services (`07 Email design`, `08 Motion and video`, `WordPress/Shopify`), not a pure 5-step design strip. Propose replacing those removed items with the two cards above.
4. **Selected Work (`#work`):** Navy band; `InsuranceMarket.ae`, `InvestmentMarket.ae`, `Neeo Wallet`, and Motion showcase with `View case` / `Visit` cursor labels, present-perfect verbs, and `UI/UX DESIGNER` labels.
5. **My Product Design Process (`#process-preview`):** Cream surface; 4 phase cards (`Discover 01–03`, `Design in Figma 04–08`, `Build with Claude 09–12`, `Ship 13–14`) with exact `/process/` step titles + SVG connecting line drawn on scroll.
6. **Tools I Design With (`#tools`):** Navy band; 3-step pipeline + Gemini & ChatGPT cards + 3D Figma → Code → Phone depth stack separating on scroll (no myAlfred screenshots).
7. **Designed for Every Screen (`#responsive`):** Cream surface; 3 device frames (Phone, Tablet, Desktop) using existing Neeo Wallet screens rotating gently in 3D on scroll.
8. **Specializations & Deliverables (`#specializations`):** Warm surface; 9-item `✓` grid (`Dashboards & admin panels`, `Fintech & insurtech apps`, `SaaS platforms`, `Design systems`, `Mobile apps`, `Clickable prototypes`, `Working HTML prototypes`, `Lottie & motion`, plus `Conversion-focused UX (CRO)` as a design capability in place of `Websites & online stores`).
9. **Experience (`#experience`):** Cream surface; sticky intro + 5-role vertical timeline whose orange spine fills on scroll (`myAlfred L.L.C. · From 2024`, `UI/UX Designer`; Mahir Company and NeeoPal lines kept exactly as they are on the live site).
10. **About (`#about`):** Navy band; `I'm Dawood.` copy (`from 2024, insurance and investment journeys for myAlfred`, no `"passionate"`).
11. **Working Together (`#working-together`):** Cream surface; 9 steps + link to `/working-together/` for `"Revisions and your part"` small print (neutral Step 9 proposal below).
12. **FAQ (`#faq`):** Warm surface; 8 Q&As on page and 8 in `FAQPage` JSON-LD (7 existing + `Do you use AI?`).
13. **Contact (`#contact`):** Cream surface; Netlify form (`name="contact"`) with accessible `USD`/`PKR` radio fieldset switching `<optgroup>` options, plus `Connect with Muhammad Dawood` (`Email`, `WhatsApp`, `LinkedIn`, `Behance`) and `Copy email` button with `aria-live="polite"` `"Copied"` announcement.
14. **Footer:** Navy band; DUF monogram, nav links (no removed services), Privacy & Terms, `8 pt` grid hint (`Alt+G`), and `✱ Lahore — working worldwide ✱`.

### Secondary Pages (Stage 3)
- **`/process/`:** Sticky 4-phase index (`Discover`, `Design in Figma`, `Build with Claude`, `Ship`) tracking scroll + visually separated `What Claude does` callout per step.
- **`/services/product-design/`:** Existing copy + connected 4-step `<ol>` `"My product design process"` (`Understand`, `Map`, `Design and prototype`, `Test and hand off`).
- **`/work/`:** Dedicated archive with `myAlfred` present-perfect wording and `View case` / `Visit` cursor labels.
- **`/working-together/`:** 9-step client process + `"Revisions and your part"` small print; added to `sitemap.xml`.
- **`/case-study/neeo-wallet/`:** Harmonized to navy-and-orange + warm cream with shared header/footer, preserving all copy and phone frames.
- **`/cv/`:** New static page built strictly from content already on the live site (Experience, About, Core Skills — no education or invented items), writing `myAlfred` as `From 2024`, with a `Print / Save as PDF` button (`@media print` styles), unified visual language, and added to `sitemap.xml`.
- **`/faq/`, `/motion/`, `/privacy/`, `/terms/`, `404.html`:** Unified design system and motion controls.

---

## 7. Section Transitions
- Crisp `1px` hairline rules and generous `80px–112px` vertical spacing separate `#0C0E1A` navy bands from `#FBF9F1` / `#F6F3EB` cream bands.
- Cross-document View Transitions (`@view-transition { navigation: auto; }`) for smooth multi-page navigation.
- Scroll-scrubbed bridges: Process SVG line (Section 5), 3D Tools stack separation (Section 6), and Experience timeline fill (Section 9).

---

## 8. Animation Strategy

| Element | Trigger | Duration & Easing | Reduced Motion / Pause Fallback |
| :--- | :--- | :--- | :--- |
| Hero portrait 3D tilt | Pointer move (fine) | `150ms` `cubic-bezier(0.23,1,0.32,1)` | Flat static frame (`transform: none`) |
| Hero portrait glow | Page load | `5s` linear settle, stops | Static subtle border glow |
| Marquee strip (2 rows) | Continuous | `34s–38s` linear infinite | Static wrapped/scrollable row |
| Card stagger & tilt | Scroll / hover | `400ms` stagger `60ms` | Immediately visible, no tilt |
| Arrow micro-interactions (`→` / `↗`) | Hover / focus | `200ms` `ease-out` | Instant color change only |
| Process SVG connecting line | Scroll (`scrub`) | Scrubbed `0→1` | Full static line visible |
| 3D Tools stack & 3-device rotate | Scroll (`scrub`) | Scrubbed `0→1` | Static isometric layout |
| Experience timeline spine | Scroll (`scrub`) | Scrubbed `0→1` | Full static spine visible |
| Cursor label (`View case` / `Visit`) | Hover (fine pointer) | `120ms` `ease-out` | Hidden (standard link hover) |

---

## 9. Recommended Technologies

| Technology | Weight (gzip) | Why Needed | Lighter Alternative |
| :--- | :--- | :--- | :--- |
| **Static HTML5 + Modular CSS** | `0 KB` JS | Content visible before JS; fast LCP; replaces 465 KB React SPA bundle. | N/A |
| **GSAP + ScrollTrigger** | `~28 KB` | Smooth scroll-scrubbed timelines (Process line, 3D stack, device rotation, Experience spine). | IntersectionObserver + CSS transitions (`~1.5 KB`). |
| **Vanilla ES Modules** | `~4 KB` | Marquee pause, `Pause all motion`, `Alt+G` 8 pt grid, USD/PKR budget switch, copy email, cursor label, tilt. | Inline script (`~3 KB`). |
| **CSS 3D Transforms** | `0 KB` | Powers Hero tilt, Tools 3D stack, and 3-device rotation without WebGL overhead. | Three.js / OGL (`+8–150 KB`). |

---

## 10. Performance & Accessibility Plan
- **Fast Hero / LCP:** Preload `dawood_portrait_{320,440,640,880}w.avif` with `fetchpriority="high"`; defer GSAP until after first paint; explicit `width` and `height` on all `<img>` tags; lazy-load below-the-fold images.
- **WCAG 2.2 AA:** Contrast `>= 4.5:1` body / `>= 3:1` large text; `>= 44×44 px` tap targets; visible `:focus-visible`; skip link; one `<h1>` per page; `Pause all motion` always reachable; `prefers-reduced-motion: reduce` disables all movement; no-JS fallback shows all content.
- **Lighthouse Targets:** Mobile Performance **>= 68** (baseline 73, targeting 85+); Accessibility **>= 95** (baseline 96).

---

## 11. Removed Services Plan & Content Changes Table

### Redirects & Structural Removal (Stage 3)
Add permanent 301 rules to `_redirects` and omit all links from nav, footer, and `sitemap.xml`:
```
/services/web-development      /services/product-design/  301!
/services/web-development/*    /services/product-design/  301!
/services/media-production     /services/product-design/  301!
/services/media-production/*   /services/product-design/  301!
/services/growth-marketing     /services/product-design/  301!
/services/growth-marketing/*   /services/product-design/  301!
```

### Complete Audit of Existing Copy & Metadata Requiring Approval

| Location | Current Text | Proposed Replacement | Reason |
| :--- | :--- | :--- | :--- |
| **`index.html` & subpages (`Person` JSON-LD)** | `"jobTitle": "UX/UI Designer"` | `"jobTitle": "Product Designer (UI/UX)"` | Required by ground rules. |
| **`index.html` & subpages (`Person` JSON-LD `knowsAbout`)** | `"Responsive web design"` | `"Responsive product design"` | Neutral product-design framing. |
| **`index.html` & subpages (`FAQPage` JSON-LD & FAQ Q2)** | `"I'm currently a UI/UX Designer at myAlfred, working remotely from Lahore, Pakistan with UAE teams..."` | `"From 2024, I have designed insurance and investment journeys for myAlfred, working remotely from Lahore, Pakistan with UAE teams."` | Removes `"currently"` near `myAlfred`. |
| **`index.html` `<noscript>` & `llms.txt`** | `myAlfred — UI/UX Designer (Contract, Remote) · Jun 2024 – Present` | `myAlfred L.L.C. · From 2024 — UI/UX Designer` | Removes `"Contract"` and `"Present"` near `myAlfred`. |
| **`llms.txt` (lines 8 & 19)** | `Web & CMS Platforms: WordPress, Shopify, Framer, React, HTML/CSS.` / `More work (mobile apps, websites, motion and video)` | `Prototyping & Design Stack: Figma, Claude, Claude Code, Framer, React, HTML/CSS.` / `Selected work (fintech, insurance and mobile apps)` | Removes `WordPress`, `Shopify`, `websites`. |
| **Home Capabilities (`rf` array)** | `01 Responsive web & mobile UI` (`WordPress / Shopify / Framer / React`), `07 Email design`, `08 Motion and video` | Remove `07 Email design`, `08 Motion and video`, and `WordPress / Shopify`; keep Product Design card + add 2 approved "Ways to work with me" cards. | Removes non-offered services. |
| **Home Skills (`lf` array)** | `Also can do: WordPress, Shopify, Framer, React UI components, Motion & Lottie, video editing` | Replaced by the approved 3-step pipeline (`Figma`, `Claude`, `HTML prototype`), `Gemini`/`ChatGPT` cards, and 8-item deliverables grid. | Removes `WordPress`, `Shopify`, `video editing`. |
| **Home Experience (`myAlfred`)** | `myAlfred — InsuranceMarket.ae, InvestmentMarket.ae`, `UI/UX Designer (Contract, Remote)`, `Jun 2024 – Present` | `myAlfred L.L.C. · From 2024`, `UI/UX Designer` | Required myAlfred wording rule. |
| **Home Experience (`Mahir Company` & `NeeoPal`)** | Existing live-site lines (`ad content`, `company website`, `motion/video content`) | **Kept unchanged** | Approved decision: real work history, not services offered. |
| **Home Specializations Grid** | `Websites & online stores` (8 items) | Replaced with `Conversion-focused UX (CRO)` (9 items total, no numbers/results) | Approved decision: design capability only. |
| **Home Working Together (Step 9)** | `...fixes and updates, ads, email campaigns and regular reports` | `...fixes and updates and regular reports` | Removes `"ads"` and `"email campaigns"`. |
| **Home Hero (`Download CV` button)** | Links to `/dawood-usman-farooq-cv-2026.pdf` | Links to new `/cv/` page (built from live-site content only, `From 2024` for myAlfred, with `Print / Save as PDF`) | Approved decision: avoids old PDF's `"Present"`. |
| **Contact Form `<select name="reason">`** | `Full-time/contract role` | `Full-time or remote role` / `Design consulting` / `Other` *(pending your approval)* | Matches dual audience without `"contract"`. |

---

## 12. Implementation Priorities & Risks
- **Stage 1 (Hero):** Static HTML5 Hero on `index.html`, Concept A portrait stage, updated title/meta/OG/Twitter/JSON-LD, `Pause all motion`, `Alt+G` 8 pt grid. *Risk:* Ensuring sub-routes keep working during transition (mitigated by keeping sub-routes intact until Stage 3).
- **Stage 2 (Full Home Page):** All 13 sections + Footer, deferred GSAP/ScrollTrigger, USD/PKR budget selector, copy-email button. *Risk:* ScrollTrigger CLS (mitigated by explicit `width`/`height` on all `<img>` tags).
- **Stage 3 (Rest of Site & Final Checks):** `/process/`, `/services/product-design/`, `/work/`, `/working-together/`, `/faq/`, `/motion/`, `/privacy/`, `/terms/`, `404.html`, `/case-study/neeo-wallet/`, `_redirects` 301s, `sitemap.xml`, `llms.txt`, forbidden-term scan, and mobile Lighthouse.
