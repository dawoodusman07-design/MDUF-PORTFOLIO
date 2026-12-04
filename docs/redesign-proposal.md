# Portfolio redesign proposal (Phase 0)

Muhammad Dawood Usman Farooq, Product Designer (UI/UX)
Branch: `portfolio-revamp` · Updated 2026-12-04 · Phase 0: analysis and creative direction, no site code changed

This replaces the earlier Phase 0 proposal (hero concepts A–F, "Precision Instrument"). The approved hero direction is now `docs/hero-direction.html` ("Ledger"), and the brief has changed, so most of the earlier plan no longer applies. Section 2 lists what carries over.

**Decisions I need from you before stage 1** are collected in section 0. Everything else in this document follows from the brief.

> **Decided 2026-12-04:** Dawood approved all recommendations in section 0 (D1–D8) and in 11.2 and 11.4. In short: Plus Jakarta Sans + Caveat; live orange/cream variables kept, navy scale added; `--accent-ink #A35200`; DUF monogram as favicon; `portfolio-revamp-old` may be used as a copy source, each line approved first (candidates in 11.5); Web3Forms for the contact form; "Ask my AI" removed; OG image kept; the 11.2 wording changes applied; /faq/ keeps questions 3 and 4 from 11.4 alongside the brief's four, and drops 1, 2, 5 and 6.

---

## 0. Decisions needed

| # | Question | My recommendation |
|---|---|---|
| D1 | **Fonts.** The hero direction uses Urbanist (display) and Inter (body), loaded from Google Fonts. The live site uses Plus Jakarta Sans 400–800 for everything, plus Caveat for the signature, all self-hosted. Space Mono is named in the live CSS but never loaded, so it falls back to the system monospace. | Keep **Plus Jakarta Sans** for display and body (800 for the H1, 600–700 for headings), and keep **Caveat** only for the signature. No Google Fonts request: faster first paint and no third-party call. Use the system monospace stack for step numbers and labels. The hero direction's sizes, weights and spacing stay as approved; only the family changes. |
| D2 | **Colours.** The live site has **no navy** in its CSS. It is cream `#FBF9F1` with espresso `#161513` dark sections and orange `#F7941D`. Navy appears only in the DUF monogram (`#0C0E1A`). The hero direction uses navy `#060E1A` / `#0A1628` / `#12223B` / `#1C3356`, orange `#F5821F` and cream `#FAF7F2`. | Keep the existing variables for orange (`--accent #F7941D`), cream (`--bg #FBF9F1`, `--bg-2 #F6F3EB`), ink and lines. **Add** the hero direction's navy scale as new variables, which replace espresso as the dark surface. The live orange is close to the direction's orange and passes contrast on navy better (7.95:1 vs 6.99:1 on `#0A1628`). See 4.2. |
| D3 | **Orange text on cream fails AA.** `#F7941D` on cream is 2.16:1. The darker oranges in the hero direction and the earlier proposal (`#B85A0A` 4.42:1, `#B85D00` 4.33:1) also fail 4.5:1. | Add `--accent-ink: #A35200` (5.29:1 on `#FBF9F1`, 5.03:1 on `#F6F3EB`) for orange text on cream. Bright orange stays for fills, rules and text on navy. |
| D4 | **Wordmark and monogram.** The live header shows a small orange mark plus "DAWOOD." The inner pages use the DUF monogram as their favicon, but the site's main `favicon.svg` is **Vite's default purple lightning-bolt logo** (`#863bff`). | Header: DUF monogram plus "DAWOOD." wordmark, as on the live site. Replace `favicon.svg` with the DUF monogram that the inner pages already use. That changes an asset, so it needs your yes. |
| D5 | **Copy the brief calls "today's copy" isn't on the live site.** See 3.4 for the full list (InsuranceMarket.ae, myAlfred, HolidayMarket.ae and CreditMarket.ae cards; "Where the experience comes from" with "What it means for you"; the product design page's "What you receive" and "Joined up with the other three"). Some of it exists only in the old `portfolio-revamp-old` branch, which the brief says to ignore. | Either send me the copy, or allow me to use `portfolio-revamp-old` as the source for these items (I would show you every line before using it). Until then I won't write it myself. |
| D6 | **Contact form delivery** (brief, home section 13). | **Web3Forms now, with a Worker route later** if you put a domain on Cloudflare. Comparison in 6.4. |
| D7 | **"Ask my AI" assistant.** The live site has a chat widget ("Ask my AI about my work") with canned answers in English and Urdu. The brief doesn't mention it. Its answers say "I design…" in the present tense for myAlfred and describe HolidayMarket.ae work in its own words. | Remove it. It breaks the myAlfred wording rule, it isn't approved copy, and it is part of the 465 KB app bundle we're replacing. |
| D8 | **Open Graph image.** It shows "UX/UI DESIGNER · Muhammad Dawood · Fintech · Insurtech · Design systems · AI-assisted prototyping" on espresso with an orange circle. Nothing about services, but the role is "UX/UI Designer", not "Product Designer (UI/UX)". | Keep it for now, as the brief asks. Tell me if you want it redrawn later. |

---

## 1. What I inspected

### 1.1 Build and structure
- **No build setup.** The old `main` is a downloaded Netlify deploy. The home page, `/process/`, `/faq/` and `/motion/` are shells for one React app (Vite, with Framer Motion): `assets/index-BQddHU62.js` (465 KB) and `assets/index-BqH25Hll.css` (156 KB). Their HTML holds only meta tags, JSON-LD and a `<noscript>` summary. All visible copy is rendered by the app.
- `/work/` and `/services/product-design/` don't exist as files. On Netlify the catch-all serves the home page shell, and the app renders **the home page** for both. I confirmed this by rendering them in a headless browser. Neither page has its own content on the live site today.
- **Real static pages:** `/case-study/neeo-wallet/` (hand-written HTML and CSS, teal-on-dark tokens) and `brand-guidelines.html` (older charcoal and gold).
- Self-hosted fonts in `/fonts/` (Plus Jakarta Sans 400–800, Caveat 600–700). Portraits in AVIF and WebP at 320, 440, 640 and 880 w. 140 optimised work images. `images/og-image.png` 1200 × 630.
- SEO files: `sitemap.xml` (6 URLs; it lists `/motion`, `/process` and `/faq` without the trailing slash), `robots.txt`, `llms.txt`.
- Two setup fixes from the import, already committed: the app's asset files were named in lower case while the pages ask for mixed case (Netlify ignores this; Cloudflare doesn't), and the Netlify form code was removed.

### 1.2 Styling system on the live site
CSS variables (from the bundle): `--bg #fbf9f1`, `--bg-2 #f6f3eb`, `--bg-outer #f4efe6`, `--surface #fff`, `--ink #161513`, `--ink-muted #6b655f`, `--line #e5dfc9`, `--line-subtle #ede8dc`, `--accent #f7941d`, `--accent-hover #e08212`, `--accent-soft #f7941d1f`, `--dark-espresso #161513`, spacing `--space-1..10` on 8 px, `--radius 24px`, `--maxw 1536px`, easings `--ease-out cubic-bezier(.23,1,.32,1)` and `--ease-apple cubic-bezier(.32,.72,0,1)`.
Several legacy variables (`--cyan`, `--magenta`, `--violet`, `--gold`) are all set to the orange. They can go.

### 1.3 Scripts and motion on the live site
Framer Motion: reveal on scroll, a scroll progress bar, a footer with a giant "MDUF" that moves on scroll, a portrait card, an accordion on /process/, a screen-size switcher in "Designed for every screen", and the AI chat widget.

### 1.4 Audit of the imported earlier revamp (`public/index.html`, `css/stage1.css`, `css/home.css`, `js/motion-core.js`, `js/home-motion.js`, `cv/index.html`)

**Worth keeping**
- The approach: one static HTML file with all content before JavaScript runs, sections in the brief's order with the right anchor ids (`#work`, `#about`, `#contact`).
- `js/motion-core.js`: the shape of the "Pause all motion" toggle (an `aria-pressed` button, a class on `<html>`, linked to `prefers-reduced-motion`). I'll rewrite it to cover the new effects.
- Correct copy already in place: hero eyebrow, H1, lead and buttons; Selected work heading and intro; process heading, intro, four phases and 14 step titles; tools heading, pipeline and paragraph (minus its last-but-one sentence); responsive heading and text; Experience heading, all five roles and their dates; "Do you use AI?"; "Connect with Muhammad Dawood" and the copy-email button.
- `/cv/`: built only from site content. I checked it: no "present", "currently", "contract", "2026" or "passionate". Its myAlfred line reads "From 2024". It is the target of the Download CV button.

**Breaks a rule in the brief**
- **Hero:** built on the old Concept D (navy and cream split, token readout panel). The status line says "Open to remote roles and consulting · Availability confirmed on the first call" instead of "Working remotely with teams worldwide". The pills are new ones, not the portrait's existing pills.
- **Nav:** anchors to `#capabilities` and Experience and CV; the brief wants `#services`, `/work/`, `/process/`, About and Contact, plus WhatsApp.
- **Capabilities:** the section id is `capabilities` (it must be `services`), with one "Core Service" card and two "Ways to work with me" cards instead of the four capability cards.
- **Selected work:** the InvestmentMarket.ae card says "I have worked on UX/UI design for the InvestmentMarket.ae **mobile app**". The brief forbids any mention of that app. It also links "Live UAE Investment App". The myAlfred, HolidayMarket.ae and CreditMarket.ae cards are missing.
- **Specializations:** "Conversion-focused UX (CRO)" in place of "CRO & UX audits", and the order differs.
- **Experience:** keeps the "Verified track record…" intro and the myAlfred bullet "Maintain the Figma design system…" (present tense). The brief wants "Where the experience comes from" and "What it means for you" lines, which aren't on the live site (see D5).
- **About:** an edited old text with a broken sentence ("I design from 2024, insurance and investment journeys…") and "high-converting"; the brief gives the replacement text.
- **Working together:** the nine-step client process and its small print, which the brief removes.
- **FAQ:** eight questions, including a claim of results ("reducing user drop-off and delivering seamless quote completion"); the brief gives four.
- **Contact:** heading "Let's build a product that converts.", a USD/PKR budget field and a service-style select; the brief removes the budget field and changes the select.
- **Footer:** links to `/privacy/` and `/terms/`, which don't exist (see 3.3).
- **Tokens:** its own navy `#0C0E1A`, cream and orange set, which doesn't match the hero direction or the live variables.

**Missing:** the marquee's second row content and the pause control on it, the four capability cards, InvestmentMarket.ae's correct card, three product cards, "Ways to work with me", the new FAQ and its JSON-LD, the new contact form, the Microsoft Clarity/VWO/Google Analytics supporting card, the 3D stack and device scenes as described, the cursor label, the timeline fill, and all inner pages.

**Build on it, or start again from main?** Build on the revamp branch, but treat its home page as a draft to rewrite, not a base to patch. Starting from main gives nothing for the home page: it is an empty app shell. The revamp's section skeleton, `/cv/` and the pause logic save real time. Its CSS goes: I'll replace `stage1.css` and `home.css` with one token-based stylesheet built from the hero direction, so there is one visual language from the start.

---

## 2. Review of the current pages

Copy marked "keep" is approved in the brief. Where the brief replaces copy, the replacement is listed in section 9.

### Home, section by section (live site)
| Section | Works | Weak | Keep |
|---|---|---|---|
| Header | Compact pill nav, Behance and Let's Talk. | Eight links, a services link, no pause control; the wordmark doesn't carry the DUF monogram. | Wordmark, WhatsApp. |
| "Who is Dawood?" (acts as the hero) | Real portrait with orange frame and pills; signature in Caveat. | No H1 here (the H1 sits lower, in an "introduction" block); "passionate"; present-tense myAlfred. | Portrait, existing pills: Design System · Claude AI · Fintech & Insurtech · Design Tokens · Lottie Motion. Signature. |
| Selected work | Neeo Wallet card with clear scope. | One case study; the Alfred Holdings products aren't shown as cards. | Neeo Wallet card, motion teaser card (→ /motion/). |
| Services & capabilities | Clear numbered cards. | Eight cards, including WordPress/Shopify, email design and motion and video, which are removed. "Currently UI/UX Designer at myAlfred" line. | Heading "Product design & front-end prototyping." |
| Designed for every screen | Interactive screen-size switcher. | The screens show this portfolio itself, at the Netlify URL. | Heading and idea. |
| Experience | Five roles with dates, short bullets. | "Jun 2024 – Present", "Contract", "Verified track record". | Five roles, dates, locations. |
| Introduction (H1 block) | The H1 text is right. | Placed mid-page, below Experience. | H1, buttons. |
| Tools, Specializations | Figma → Claude → prototype story. | Six specializations; "Also can do" lists WordPress, Shopify, video editing. | Pipeline, specializations. |
| Contact | Email and LinkedIn first. | Budget field, "Full-time/contract role". | Name, email, message, spam trap. |
| Footer | Contact details, CV, brand guidelines. | Emoji icons, "Crafted for UAE & Global Products", "6+ years crafting high-converting…". | Copyright line. |

### /process/
Works: the 14 steps are a strong differentiator. Each step's What I do / What Claude does / Output is clear, and the HowTo JSON-LD is complete. Weak: only step 1 is open and the other 13 hide their copy in collapsed rows; the step list appears twice (a summary list and an accordion); no sense of the four phases as you scroll. Keep: all 14 steps exactly, the phase names and ranges, the heading and intro.

### /services/product-design/
On the live site this URL shows the home page; there is no product design page. The brief's "keep its existing copy" has nothing to keep yet (see D5).

### /work/
Also renders the home page today. Stage 3 builds it as a real page with the five product cards and the two case cards (Neeo Wallet, motion).

### Neeo Wallet case study
Works: the best-built page on the site, with real static HTML, phone frames, a large numeral behind each heading and a clear structure. Weak: teal accent tokens (`#3CCDB0`) that belong to the Neeo brand, not the site. Its own "MDUF" loading screen delays the content. Keep: all copy, images and structure. Plan: wrap it in the site's header, footer and type; keep Neeo's teal only inside the phone screens, where it belongs to the product.

### /faq/ and /motion/
/faq/ has six questions on the live site (not seven). /motion/ links nine videos to YouTube ("Watch on YouTube ↗"); none are embedded. The /motion/ copy says "production video editing". Whether that counts as offering video production is your call; see 9.2.

---

## 3. Reference analysis

I opened all three in Chrome and scrolled through them.

### 3.1 PRYPCO (prypco.com)
- **Seen:** full-bleed video hero with a short uppercase statement and a two-way pill toggle; a white floating header pill over dark content; three product cards that enter at staggered heights; a horizontal rail of service cards with photos; a founder quote whose words light up one by one as you scroll; **the page background shifts from near-black through grey to light grey as you scroll**; four big-number stat tiles; partner logo strip.
- **Type:** heavy grotesque display, large and tight; small grey body text.
- **Borrow:** the slow background colour shift as one section hands over to the next (our navy-to-cream handovers); staggered card entrances; the word-by-word light-up for one key statement (the Process intro line).
- **Leave:** count-up stats (we have no approved numbers to count); stock-style video hero (it would slow the first paint, and the brief's hero is a portrait); playful characters; the floating promo dock.

### 3.2 CRED (cred.club)
- **Seen:** a dark 3D "architecture" hero with warm rim light on monoliths; a serif statement; a long manifesto that fills from grey to white word by word; a phone that rises into the centre and becomes the stage for later sections; each product section has its own lighting effect (light streaks, cards flying in depth); hairline rules between sections; a fixed QR code box.
- **Type:** high-contrast serif display with a geometric sans for body; generous line height.
- **Borrow:** **lighting as structure**: a single warm light source behind the subject, and darkness everywhere else (our navy-to-orange glow behind the portrait and behind the 3D stack). Hairline rules between dark sections. One object (the phone) that carries across sections; we can do that within the Tools and Responsive pair.
- **Leave:** pure black (we keep navy); all-lowercase type; WebGL scenes (heavy, and their purpose here is brand theatre, not explanation); the QR box.

### 3.3 Miguel Recio (miguelrecio.es)
- **Seen:** condensed uppercase display with one word in accent colour; double marquee with a visible pause button; images that go from pixelated to sharp; a red scroll progress bar under the header; a project list that highlights the row under the pointer, shows a floating preview, and replaces the cursor area with a round label; sticky section heading on the left while the list scrolls on the right; "Available for projects" status pill; mono labels in boxes; a floating "Book a call" dock.
- **Borrow:** the pause control on the marquee and a global "Pause all motion" button; the cursor label (fine pointers only, the system cursor stays visible); arrow micro-interactions; sticky heading on the left with content scrolling on the right (Experience, FAQ, /process/); the scroll progress bar; mono labels for metadata.
- **Leave:** the condensed brutalist type and red; the floating dock; pixel-to-sharp reveals (they make real UI screenshots unreadable for a moment, and we have few images); text shuffle on nav links (see 6.1).

### 3.4 Principles taken forward
1. One light source per dark scene, warm, behind the subject.
2. Colour shifts carry the reader between sections.
3. Every scroll effect explains a sequence (phases, pipeline, timeline).
4. Motion is reversible, short and pausable.
5. Content first: nothing waits for motion to be readable.

---

## 4. Creative direction: "Ledger"

### 4.1 Idea
The site reads like a well-kept ledger of product work: dark navy pages where the important things are lit, cream pages where the detail is written down, and an orange signal that marks what to do next. The stacked plates behind the portrait are the motif. Layers of a product (design, system, code, phone) sit on top of each other and separate when you look closer. It is calm, precise and a little warm. It's meant for someone who builds financial products and judges craft quickly.

**Mood:** quiet confidence. Deep navy, warm paper, one bright signal. Engineered rather than decorated.

### 4.2 Palette
| Token | Value | Source | Use |
|---|---|---|---|
| `--navy-950` | `#060E1A` | hero direction (new) | deepest backgrounds, footer |
| `--navy-900` | `#0A1628` | hero direction (new) | dark sections |
| `--navy-800` | `#12223B` | hero direction (new) | cards on navy |
| `--navy-700` | `#1C3356` | hero direction (new) | plates, borders on navy |
| `--accent` | `#F7941D` | live (kept) | buttons, rules, focus on navy, plates |
| `--accent-hover` | `#E08212` | live (kept) | hover |
| `--accent-ink` | `#A35200` | new, D3 | orange text on cream |
| `--orange-200` | `#FFD3A8` | hero direction (new) | focus ring on navy |
| `--bg` / `--bg-2` | `#FBF9F1` / `#F6F3EB` | live (kept) | cream sections |
| `--ink` / `--ink-muted` | `#161513` / `#6B655F` | live (kept) | text on cream (17.3:1 / 5.46:1) |
| `--slate-300` | `#B6C1D2` | hero direction (new) | body text on navy (9.97:1) |
| `--line` | `#E5DFC9` | live (kept) | hairlines on cream |
| `--signal` | `#3DDC97` | hero direction (new) | status dot only |

Contrast checked: navy on orange buttons 7.95:1, orange on navy 7.95:1. **White on orange is 2.28:1, so button labels on orange are navy, never white.**

### 4.3 Type (pending D1)
Plus Jakarta Sans: H1 name 800, `clamp(40px, …, 76px)`, line height 0.98, tracking −3%; H1 role line 600, 20→30 px, orange on navy; H2 800, 28→48 px; H3 700, 20 px; body 400, 16/17 px at 1.6; eyebrow 500, 14 px with a 24 px orange rule; labels and step numbers in the system mono at 13 px. Caveat only for the signature.

### 4.4 DUF monogram
Header (with "DAWOOD."), favicon (D4), footer sign-off. In the footer it sits large and faint behind the copyright line, in place of the live site's moving "MDUF". The small gold diamond stays as drawn.

### 4.5 Light, depth, shadow and layering
- **Three planes.** Back: the faint 64 px grid, masked to fade out, and a glow. Middle: plates and cards. Front: text, buttons and pills.
- **Light:** one warm source per dark section, an orange radial glow placed behind the subject (portrait, 3D stack, devices), with a cooler navy glow opposite. Cream sections use no glow, only soft shadows.
- **Shadow:** long and soft below, for objects that float (`0 48px 80px -32px` at 85% black on navy; `0 24px 48px -32px` navy at 40% on cream). A 1 px inner top highlight on cards on navy.
- **Plates:** the orange and navy plates behind the portrait return, smaller, behind case-study cards and the Process phase cards, so the motif runs through the page.
- **Hairlines:** 1 px rules between dark sections and in lists (FAQ, timeline, process).

### 4.6 Motion principles
1. **Content first.** Text is readable at first paint; motion only adds.
2. **Motion explains.** A line draws through the phases, layers separate to show the pipeline, a timeline fills to show time.
3. **One thing at a time.** One moving focus per screen.
4. **Short and soft.** 200–600 ms, ease-out `cubic-bezier(.23,1,.32,1)`; scroll effects are scrubbed, so the reader controls them.
5. **Settles.** Loops stop after 5 seconds or sit under the pause button.
6. **Reversible.** Scrolling back undoes scroll effects; nothing traps the scroll.
7. **Off means off.** Reduced motion or Pause shows the final static frame.

---

## 5. Hero (stage 1)

**Build:** the hero direction as approved: navy gradient, masked grid, eyebrow with orange rule, two-line H1, lead with the two product names in bold, status pill with a blinking green dot, four buttons, portrait stage with the orange and navy plates, glow and pills. Specifics:

- **Nav:** DUF monogram + "DAWOOD." on the left; Capabilities (#services), Work (/work/), Process (/process/), About (#about), Contact (#contact) in the centre; WhatsApp and "Pause all motion" on the right. At 390 px, links sit in a scrollable row under the logo (as in the direction), and the pause button shows only its icon with the label kept for screen readers.
- **Portrait:** your real portrait, `<picture>` with AVIF and WebP at 320/440/640/880 w, `width`/`height` set, `fetchpriority="high"`, preloaded. The source images are 880 × 1160, so the frame uses that ratio (about 3:4) rather than the direction's 4:5 placeholder, which avoids cropping your face.
- **Pills:** the five existing pills (Design System, Claude AI, Fintech & Insurtech, Design Tokens, Lottie Motion) plus AI-assisted workflow, Working HTML prototypes and CRO, in the direction's three styles. Eight pills is a lot around one portrait, so on desktop they sit around the frame as in the direction. **At 390 px** they leave the frame and become a wrapped row under the portrait, so nothing is clipped or overlaps your face. From 768 px they move out to the edges, inside the stage's padding.
- **Download CV:** links to `/cv/` (it exists).
- **Email:** `mailto:dawoodusman07@gmail.com` (the direction has a capital D; I'll use lower case, as in the brief).
- **Motion:** a soft tilt toward the pointer (max 6–8°) on fine pointers; the pills move slightly more than the frame (parallax depth); the navy and orange glow eases in once and stops at 5 seconds; the status dot blinks at 1.6 s per cycle (under 3 flashes per second), stops after 5 seconds, and also stops with Pause.

**Refinements and why**
- Status dot stops after 5 seconds: WCAG 2.2.2 (the direction blinks forever).
- Tilt off on touch and with reduced motion; the direction already respects both.
- Fonts per D1; colours per D2 and D3.
- The direction's skip link targets `#main` on the hero grid; I'll put `<main id="main">` around all content.

**Libraries:** none. CSS plus about 1.5 KB of JavaScript (tilt, pause button, glow timer). No WebGL and no video in the hero.

---

## 6. Plan for every section and page

Format: layout · foreground / behind · motion (trigger) · 3D · phone · content change.

### 6.1 Home

1. **Hero** — as section 5. Navy.

2. **Marquee strip** — two full-width rows on navy-950 between hairlines. Behind: nothing. Motion: row one moves left and row two moves right, at about 40 s per loop; it pauses on hover, on focus inside it, and with Pause; it has its own small pause button at the right end (as Miguel Recio does). Phone: same, smaller type. The content is duplicated once for the loop, and the duplicate is `aria-hidden`. Content: the brief's two lists exactly. The revamp's row two is missing Microsoft Clarity, VWO, Google Analytics, After Effects and HTML.

3. **Services & Capabilities (`#services`)** — cream. Header on the left (eyebrow, heading, lead), and a 2 × 2 grid of the four cards on the right at 1024 px and up, with one card per row on phones. Behind each card: a hairline frame. Motion: cards fade up 16 px in a 60 ms stagger as they enter (once); on fine pointers they tilt up to 3° toward the pointer with a soft light following the pointer. The first card's "See how I work →" link rotates its → to ↗ on hover and focus. Content: the four cards from the brief replace the old four service cards and the five-step strip.

4. **Selected work (`#work`)** — navy. Heading and intro at the top. Five product cards as a two-column grid (InsuranceMarket.ae spans two columns at the top); then the Neeo Wallet case card and the motion card side by side. Behind each product card: a small navy plate offset by 8 px; behind the case-study card: an orange plate, as in the hero. Motion: on hover the plates fan out by 2–3° (the "fan out" from the brief); a cursor label follows the pointer, "Visit" over product cards and "View case" over the case card (fine pointers only, system cursor stays). Phone: one column, no fan, no cursor label. Content: the five cards with present-perfect verbs and the brief's added sentences; "UI/UX DESIGNER" label. myAlfred's three links as text links with ↗. All seven links load (checked 2026-12-04: InsuranceMarket.ae, InvestmentMarket.ae, myAlfred, Google Play, App Store, HolidayMarket.ae and CreditMarket.ae all return 200). **Blocked on D5** for the "today's copy" parts.

5. **My Product Design Process** — cream. Heading, then the intro line in large type. The four phase cards sit in a row at 1024 px and up, two by two at 768 px, and stacked on phones. A connecting line runs behind the cards. Motion: the intro's words go from muted to ink as you scroll through it (the PRYPCO and CRED idea, used once on the page); the line draws from phase 1 to phase 4, scrubbed by scroll; each card lifts as the line reaches it. Phone: the line runs vertically down the left side. Content: none changes.

6. **Tools I design with** — navy. Left: heading, pipeline (01 · 02 · 03) and the paragraph. Right: the **3D stack**, built in HTML and CSS (no screenshots): a Figma-style frame with token swatches, a code panel showing a few lines of HTML, and a phone outline showing a neutral form screen. Behind it: the orange glow. Motion: as the section scrolls, the three layers separate in depth (translateZ and Y), tilt toward the reader, and each layer's label appears; scrolling back stacks them again. Three smaller cards for Gemini, ChatGPT, and Microsoft Clarity/VWO/Google Analytics. Phone: the stack is shown separated and flat; no scroll effect. Content: the brief's paragraph includes the line about heatmaps and analytics, which the revamp is missing.

7. **Designed for every screen** — cream. Heading and text, then a phone, a tablet and a laptop in a row (phone in front, laptop behind), with a cream shadow. Screens: existing Neeo Wallet images (`start`, `wallets`, `exchange-list`). They're phone screens, so the tablet and laptop show the same screen at their own widths inside a neutral app frame. If that looks wrong, the larger devices get neutral placeholder UI, as the brief allows. Motion: the devices rotate from about 20° to face the reader as you scroll, scrubbed. Phone: devices sit in a row at reduced size, no rotation. Content: none changes.

8. **Specializations & deliverables** — cream-2. A 3 × 3 grid of nine items with an orange ✓ (accent-ink on cream). Motion: items fade in, 40 ms stagger, once. Phone: one column. Content: the brief's nine items.

9. **Experience** — cream. Sticky heading on the left at 1024 px and up; the timeline on the right. A vertical line connects the roles, and an orange fill grows down it as you scroll (scrubbed); each role's dot turns orange when the fill passes it. Phone: line on the left, no sticky heading. Content: "myAlfred L.L.C. · From 2024", "UI/UX Designer"; the "What it means for you" lines are **blocked on D5**.

10. **About (`#about`)** — navy. The heading "I'm Dawood." and the brief's paragraph on the left; the four facts in a definition list on the right, separated by hairlines. Behind: the faint DUF monogram, large, behind the facts. Motion: the paragraph fades in once. Content: the brief's text and facts replace the old ones.

11. **Ways to work with me** — cream. Three cards in a row (stacked on phones), each with a number; "Get in touch" button below. Motion: stagger, once. Content: replaces the nine-step process and its small print.

12. **FAQ** — cream-2. Sticky heading on the left; four `<details>` questions on the right, with hairlines. Motion: the + rotates to × when opened (CSS). Content: four questions; FAQPage JSON-LD to match.

13. **Contact (`#contact`)** — navy. Left: heading, text, the form. Right: "Connect with Muhammad Dawood", links and the copy-email button ("Copied" for 2 s, announced through an `aria-live` region). Content: new fields and select; budget and timeline removed. See 6.4.

**Footer** — navy-950. The DUF monogram, faint and large; links Work · Process · Product design · CV · Contact; "✱ Lahore — working worldwide ✱"; the copyright line. **Privacy and Terms:** the earlier revamp's footer links to them, the live footer doesn't, and the pages don't exist. I'll leave them out unless you want them back (you'd write the pages).

### 6.2 Section transitions
- Hero → marquee: the hero's orange bottom border becomes the marquee's top rule.
- Marquee (navy) → Capabilities (cream): the page background eases from navy to cream as the top of Capabilities crosses the middle of the screen (PRYPCO's colour shift, scrubbed, CSS custom property on `<body>`). With reduced motion it's a hard edge.
- Cream → Selected work (navy): the same shift, reversed. Cards then rise into the navy.
- Selected work → Process: the Neeo case card's orange plate is the last orange; the Process line starts in the same orange.
- Process → Tools: a navy panel slides up over the cream with a 24 px radius at its top edge, giving the sense of a layer coming forward (the ledger idea).
- Tools → Responsive: the phone in the 3D stack and the phone in the devices row are the same drawing, so the reader sees it carried over (CRED's travelling object, kept simple).
- Experience → About: the timeline's orange fill ends at the top of the About section.
- Between pages: cross-document View Transitions (`@view-transition { navigation: auto; }`) with the header kept still and the content fading in 200 ms. Browsers that don't support them just load the page.

### 6.3 Inner pages (stage 3)
- **/process/** — sticky phase index (Discover, Design in Figma, Build with Claude, Ship) on the left at 1024 px and up, and a sticky bar at the top on phones; the current phase is highlighted using IntersectionObserver. All 14 steps open, as an `<ol>`, each with number, title, What I do, What Claude does (on a separate navy-tinted band with a small "Claude" label) and Output. The copy comes from the page's existing HowTo JSON-LD, exactly. Motion: steps fade in once.
- **/services/product-design/** — hero band in navy with the page title; the existing copy (**D5**), "What you receive" with the CRO item, then the four-step `<ol>` process from the brief, joined by a line that draws as you scroll, each step with WE NEED FROM YOU / YOU GET in mono labels. CTA → `/#contact`.
- **/work/** — the five product cards and two case cards, the same components as the home section.
- **Neeo Wallet case study** — the site header and footer, site type and palette around the existing content; Neeo's teal stays inside the screens; the loading screen goes (it hides content for no reason).
- **/motion/** — the nine videos as cards linking to YouTube, unchanged; poster images with width and height; no autoplay anywhere. Wording: see 9.2.
- **/faq/** — the four Q&As and matching JSON-LD. The six questions now on /faq/ are listed in 9.3 for your decision.
- **/cv/** — restyled in the site language; content unchanged; print stylesheet kept.
- **404** — navy, the DUF monogram, "This page doesn't exist", and links to Home, Work and Contact.
- **brand-guidelines.html** — untouched (I'll note its palette in the stage 3 report).

### 6.4 Contact form (D6)
| | (a) Worker route + Turnstile + email | (b) Web3Forms | (b) Formspree |
|---|---|---|---|
| Needs | A domain on Cloudflare DNS with Email Routing enabled and dawoodusman07@gmail.com verified as a destination; a Turnstile site key and secret. | A free access key tied to your email. The key is designed to be public, so it can sit in the HTML. | A free account and form ID. |
| Free tier | Effectively free | 250 messages/month (to confirm at sign-up) | 50 messages/month (to confirm at sign-up) |
| Works without JS | Yes (POST to `/api/contact`, redirect to `/thanks/`) | Yes (normal POST, then redirect to our thank-you page) | Normal POST works; I need to confirm whether a custom redirect is on the free plan |
| Spam | Turnstile, honeypot, server checks | Honeypot (built in); optional captcha | Honeypot; reCAPTCHA |
| Available now | **No**: the site is on `workers.dev` until you pick a domain | Yes | Yes |
| Adds code | About 80 lines of Worker script; the brief asks for no script unless needed | None | None |

**Recommendation:** (b) Web3Forms now: it works on the preview, needs no Worker script and no secrets, and keeps the no-JavaScript path. If you later move to a custom domain on Cloudflare, switching to (a) is a small change (I'd write it then). What you'd do: create a Web3Forms access key for dawoodusman07@gmail.com and send it to me (it isn't a secret).

---

## 7. Animation strategy

| Element | Trigger | Duration / easing | Reduced motion or Pause |
|---|---|---|---|
| Portrait tilt + pill parallax | pointer move, fine pointers | follows the pointer with 0.08 smoothing; returns on leave | off; flat |
| Hero glow | load | 5 s ease-out, then stops | final state, no animation |
| Status dot blink | load | 1.6 s cycle, stops after 5 s | static dot |
| Header shadow on scroll | scroll past 8 px | 200 ms ease-out | instant |
| Scroll progress bar | scroll (transform scaleX) | follows scroll | hidden |
| Marquee rows | continuous | about 40 s linear loop | stopped; wraps as static rows |
| Section reveals (fade + 16 px up) | enter viewport, once | 500 ms `cubic-bezier(.23,1,.32,1)`, 60 ms stagger | visible at once (or plain 200 ms fade) |
| Capability card tilt + glare | pointer move, fine pointers | 150 ms | off |
| Arrow micro-interactions (↗ nudges 2 px diagonally; → rotates to ↗) | hover, focus | 200 ms ease-out | colour change only |
| Pill button label roll (primary buttons) | hover, focus | 250 ms | off |
| Product card plate fan | hover, focus-within | 300 ms ease-out | off |
| Cursor label "Visit" / "View case" | pointer over card, fine pointers | 120 ms scale-in; follows with smoothing | off |
| Background colour shift between sections | scroll, scrubbed | follows scroll | hard edges |
| Process intro word light-up | scroll, scrubbed | follows scroll | full ink at once |
| Process connecting line | scroll, scrubbed | follows scroll | full line drawn |
| Tools 3D stack separation | scroll, scrubbed | follows scroll | shown separated, flat |
| Device rotation | scroll, scrubbed | follows scroll | shown facing forward |
| Experience timeline fill | scroll, scrubbed | follows scroll | fully filled |
| FAQ +/× | open/close | 200 ms | instant |
| Copy-email "Copied" | click | shows 2 s | same (no movement) |
| Alt+G 8 pt grid overlay | key | instant | same |
| Page transitions | navigation | 200 ms fade | none |

**Dropped:** text shuffle on nav links and buttons (it makes short labels hard to read for a moment and adds little for this audience); pixel-to-sharp image reveals (they make UI images unreadable for a moment and we have few images); hover-peek previews on the product list (the product cards already show their content); smooth scrolling with Lenis (native scrolling feels right on phones and keeps find-in-page and keyboard scrolling with no risk).

**Rules applied to all of the above:** only transform and opacity (and the background colour of `<body>`, which doesn't shift layout); `html.js` gates every hidden-until-revealed state, so with JavaScript off all content shows; no effect on coarse pointers; nothing flashes more than 3 times a second; Save-Data or `deviceMemory < 4` turns off the scrubbed scenes.

---

## 8. Technology

| Technology | Weight (min+gzip, approx.) | Why | Lighter alternative |
|---|---|---|---|
| Static HTML + one CSS file | 0 KB JS; CSS about 20 KB | Content before JS; replaces the 465 KB app and its 156 KB CSS | — |
| Vanilla JS module (pause, tilt, cursor label, marquee, copy email, Alt+G, reveals) | about 4 KB | Small interactions | — |
| GSAP core + ScrollTrigger, self-hosted | about 25 + 11 KB | Reliable scrubbed scroll scenes in every browser (line draw, 3D stack, devices, timeline, colour shift); loaded with `defer` after first paint, and only from stage 2 | CSS scroll-driven animations (`animation-timeline: view()`), 0 KB, but not yet in all browsers; IntersectionObserver for step-wise (not scrubbed) versions |
| GSAP SplitText | about 5 KB | Not needed: I'll split the one Process intro into words with a few lines of code that keep the accessible text intact | own splitter, under 1 KB |
| CSS 3D transforms | 0 KB | Hero tilt, 3D stack, device rotation | — |
| Three.js / OGL | 150 KB+ / about 10 KB | **Not used.** Nothing here needs real 3D; CSS 3D does the stack and devices, and keeps text crisp and accessible | — |
| Lenis | about 4 KB | **Not used** (see 7) | native scroll |
| Cross-document View Transitions | 0 KB | Calm page changes | — |
| Build step | none | Hand-written HTML in `public/`. Shared header and footer will be copied into each page; with about 10 pages that's manageable. If you'd rather, a 30-line Node script could stamp them in, but I don't recommend adding tooling now | — |

GSAP: all its plugins have been free for commercial use since 2025. I'll self-host one copy under `/js/vendor/`.

---

## 9. Performance and accessibility

**Hero speed:** no JavaScript is needed to show the hero; the portrait is the LCP image and is preloaded with `fetchpriority="high"` at the right size; fonts self-hosted, the two weights used above the fold preloaded, `font-display: swap` for body; CSS for above the fold inlined (about 6 KB), the rest loaded normally; GSAP deferred and loaded only on the home page and /process/.

**Motion and WCAG 2.2:** 2.2.2 (pause, stop, hide): loops stop within 5 seconds or sit under the always-visible Pause button, whose state is stored for the session. 2.3.1: nothing flashes over 3 times a second. 2.3.3: reduced motion turns off all movement. 2.5.8: targets of 24 px or more (44 px used for buttons and links). 2.4.11: focus never hidden by the sticky header (`scroll-padding-top`). 2.4.7: visible focus on every control: orange-200 ring on navy, navy ring on cream. One H1 per page, headings in order, landmarks, skip link.

**Lighthouse targets (mobile, home page):** baseline from `docs/lighthouse-baseline.md`: Performance 94, Accessibility 95, Best Practices 100, SEO 100. Target: Performance 89 or higher (required) and aiming for 95+; Accessibility 95 or higher (required) and aiming for 100; Best Practices and SEO 100. The earlier proposal's baseline of 73 is out of date.

---

## 10. Stages, priorities and risks

**Stage 1: hero.** New `css/site.css` with tokens (section 4), header with pause, hero, skip link, `<main>`; page title, description, OG and Twitter tags, Person JSON-LD (jobTitle "Product Designer (UI/UX)", new description, no services or offers). The rest of the home page stays as the earlier revamp for now, but restyled only enough not to clash. Risk: the rest of the page looks unfinished in the stage 1 preview; I'll say so.

**Stage 2: home page.** All sections 2–13 and footer, GSAP scenes, new contact form (after D6). Risks: scroll scenes on low-end phones (mitigated by Save-Data and memory checks and by using only transform and opacity); copy blocked by D5.

**Stage 3: the rest.** Static pages for `/work/`, `/services/product-design/`, `/process/`, `/faq/`, `/motion/`, the case study, `/cv/`, `404.html`; delete the old app bundle once no page uses it; redirects (already in place, retested); sitemap with trailing slashes and every page; `llms.txt` updated; final checks; ask you for the final address.

**Turning the app into static pages:** each URL gets its own `index.html` in its folder, with all copy from the brief or, where the brief says to keep existing copy, from the page's existing static HTML and JSON-LD (/process/, case study) or from the app's rendered text (via a headless browser, as I did for this review). Then the app bundle, its CSS and the `<div id="root">` shells are removed.

**Other risks**
- `/brand-guidelines.html`: Cloudflare's default HTML handling redirects it (307) to `/brand-guidelines`. Options in stage 3: set `html_handling` to keep `.html` URLs, or accept the redirect and point the sitemap to the new URL. I'll test and report.
- Missing copy (D5) blocks parts of stages 2 and 3.
- The site's own URL is in many files; I'll keep it in one place per file type and switch it when you give me the final address.

---

## 11. Content changes

### 11.1 Changes from the brief (copy given in the brief, applied as written)
Title, meta description, OG/Twitter text, Person JSON-LD description and jobTitle; nav; hero eyebrow, H1, lead, status, buttons and three new pills; marquee rows; Capabilities eyebrow, heading, lead and four cards; Selected work eyebrow, heading, intro, InvestmentMarket.ae card and added sentences; Process eyebrow, heading, intro, link; Tools copy; Responsive copy; Specializations; Experience eyebrow, heading and myAlfred lines; About text and facts; Ways to work with me; four FAQs; Contact heading, text, fields; footer links and line; /services/product-design/ removals, added item and process section; /faq/ questions.

### 11.2 Changes I propose (need your yes)
| Where | Before | After | Why |
|---|---|---|---|
| Neeo Wallet case study | "MDUF" loading screen before content | removed | It hides content for no reason; the brief wants content visible at first paint. |
| `favicon.svg` | Vite's default logo | DUF monogram (the one already used on the inner pages) | It's the wrong brand (D4). |
| /motion/ intro | "Selected motion design, feature walkthroughs, 2D explainer videos, and production video editing." | "Selected motion design, feature walkthroughs, 2D explainer videos and video editing." | "Production video editing" reads like a service on offer. Minimal change; or keep as is. |
| Footer | "Crafted for UAE & Global Products", "6+ years crafting high-converting financial interfaces…" | removed | The brief's footer is: links, the Lahore line, the copyright line. |
| Home: Specializations on live footer | "Insurtech Checkout", "Conversion Rate Optimization"… | removed | Replaced by the brief's footer. |

### 11.3 Copy the brief says to keep but I couldn't find on the live site (D5)
1. InsuranceMarket.ae card ("keep today's copy").
2. myAlfred card: "today's copy about the customer portal and Insurance Wallet".
3. HolidayMarket.ae card ("keep today's copy").
4. CreditMarket.ae card ("keep today's copy").
5. Experience: "today's intro" and "Where the experience comes from" with the "What it means for you" lines.
6. /services/product-design/: all "existing copy", including "What you receive" and "Joined up with the other three" (the page doesn't exist on the live site; the URL shows the home page).
7. Home "nine-step client process", "seven service questions" and an About text "which describes services": these differ on the live site (no nine-step process, six FAQ questions on /faq/, and an About text that doesn't describe services). They're all being replaced anyway, so this only matters if you meant a different version of the site.

The earlier revamp has an InsuranceMarket.ae sentence ("I have designed car, savings, and cyber insurance quote-to-checkout journeys across web and mobile, and I have maintained the shared Figma design system and style guide."). It isn't on the live site, so I won't use it without your yes.

### 11.4 /faq/ questions to decide (the six on the live /faq/ page)
1. What is your primary product design specialization? (Mentions "high-converting SaaS dashboards for enterprise and growth companies".)
2. Where are you working now? (Its answer is present-tense about myAlfred; it can't stay as is.)
3. How do you handle developer handoff and engineering collaboration?
4. What tools, design systems, and software do you use daily?
5. What results have your fintech and insurtech redesigns achieved? (Claims results; I recommend removing it.)
6. How can I explore your work or get in touch?

My suggestion: drop 2 and 5, keep 3 and 4 if you want a longer /faq/ page, and drop 1 and 6 (the home page covers them). Your call.

### 11.5 Candidate copy from `portfolio-revamp-old` (D5), each line needs your yes
Taken word for word from that branch. Where a line breaks a rule, I show the fix.

**InsuranceMarket.ae card**
- "I have designed car, savings, and cyber insurance quote-to-checkout journeys across web and mobile, and I have maintained the shared Figma design system and style guide." Then the brief's added sentence about Clarity, GA and VWO.

**Experience: "What it means for you" lines**
1. myAlfred L.L.C.: "Battle-tested judgment on regulated multi-step financial checkouts and enterprise design tokens."
2. Gather Labs: "Real-time mobile interaction design paired with lightweight production motion."
3. Ingenious Concepts: "Sharp visual storytelling and motion pacing."
4. Mahir Company: "Conversion-focused mobile ordering flows for everyday consumers."
5. NeeoPal: "Experience simplifying high-anxiety crypto and cross-border messaging workflows."

**Experience: myAlfred bullets.** Today's bullets are in the present tense, which reads as "currently": "Maintain the Figma design system and style guide across web and mobile", "Run user research and usability testing", "Take features from idea to developer handoff: user flows, wireframes and prototypes". Proposed: "Maintained the Figma design system…", "Ran user research and usability testing", "Took features from idea to developer handoff…", matching "Redesigned…" in the first bullet. Past tense here describes the work, not an end date.

**/services/product-design/: intro and "What you receive"**
- H1: "Product Design (UI/UX) & Design Systems"
- Intro: "End-to-end UX/UI design for fintech, insurance, and SaaS teams: user flows, Figma design token systems, working HTML prototypes, and developer handoff."
- What you receive: User flows & IA · Wireframes & hi-fi UI · 3-tier Figma design tokens · Working HTML prototypes · Responsive 375 / 768 / 1440 frames · WCAG 2.2 AA contrast & states · Lottie micro-interactions · Developer handoff specs · plus the brief's "Conversion optimisation" item.

**Still missing after this (not in any site branch):** the myAlfred card's text about the customer portal and Insurance Wallet; the HolidayMarket.ae and CreditMarket.ae cards; the Experience intro ("Where the experience comes from"); "Joined up with the other three" (that one is removed anyway, so it doesn't matter). These are needed in stage 2, not stage 1.
