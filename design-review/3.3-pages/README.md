# Step 3.3: /work/, /process/ and /motion/ in React

All three pages use the shared shell (header, footer, Pause, Alt+G). Their old static files in public/ are removed.
URLs, titles, descriptions, canonicals, Open Graph, Twitter and JSON-LD are the same as on the old pages.

## Screenshots
- `<page>-390.png`, `<page>-1024.png`, `<page>-1536.png`: full page.
- `<page>-390-rm.png`: 390 with reduced motion.
- `motion-ring-focus-1536.png`: the ring with keyboard focus on a card.
- `motion-ring-768.png`: the ring at 768.

## What was built
- /work/: the same product cards and wording as home section 4 (one shared component), in a 2-column grid from 1024. The odd last card spans both columns.
- /process/: all 14 steps with their old copy, in 4 phases. A sticky phase index marks the current phase: a bar under the header below 1024, a side column from 1024. Each step shows number, title, What I do, What it produces, and a separate navy "Where AI helps" band.
- /motion/: a 3D ring gallery at 768 and up when motion is allowed. Scroll turns the ring, with a slow drift while it is in view. Arrow keys and Previous/Next turn it, and focusing a card brings it to the front. Pause freezes it and removes the extra scroll height. Below 768, with reduced motion, or without JS: a plain card grid. The ring code is not loaded on the home page.

## Copy changes (before → after)
- /work/ intro: "These are live products of the Alfred Holdings group. I have designed for them through myAlfred L.L.C. They are shown here as experience, not as client projects." → the home intro: "Live products from my roles at NeeoPal and the Alfred Holdings group. The Alfred Holdings products are shown as experience through myAlfred L.L.C., not as client projects."
- /work/: adds the Neeo Messenger card and the sentence-case Neeo Wallet title, as on home.
- /process/ H1: "My Product Design Process" → "My product design process".
- /motion/ H1: "Motion & Video Craft" → "Motion & video craft". Card titles are now in sentence case (for example "NEEO Mobile App" → "NEEO mobile app").
- New on /motion/: heading "Selected motion work" and hint "Scroll to turn the ring, or use the arrow keys on a card."

## Fixes from the 3.3 review
- /motion/ card copy replaced as given. "Grid animation" is now "Mr. Mahir: Guess & Win contest" (label "Social media animation"). "About company promotion" is now "Company promotion video".
- Motion card on home and /work/: "Feature walkthroughs, 2D explainers, promotional videos and event edits." /motion/ meta description: "Selected motion graphics, Lottie animations, explainer videos, promotional videos and event edits."
- Meta titles (title, og:title, twitter:title) in sentence case with " | ", no em dash: home "Muhammad Dawood Usman Farooq | Product designer (UI/UX), fintech & insurance"; "Work | …", "Design process | …", "Motion & video craft | Muhammad Dawood Usman Farooq, product designer (UI/UX)".
- Ring focus ring: drawn on its own layer just in front of the card, so all four sides show (`motion-ring-focus-1536.png`, `motion-ring-focus-1440.png`).
- Ring size follows the stage: card width min(28vw, 72% of the height under the bar, 440px), at least 200px. At 1536×900 the card is 434×535, with 32px free below it (before: 78px+). No sideways scroll at 768–1536.
- `home-motion-card-1536.png` / `-390.png`: the new motion card line.

## Open points
- Ring Tok, QUANTUM and Philco Bicycles are hidden until you confirm each one. Six videos show now.
- All motion cards use navy placeholders until stills are approved.

## Checks
- axe (WCAG 2.2 AA): no violations on all three pages at 390 and 1536.
- One h1 per page, no skipped heading levels, no sideways scroll at 390, 768 and 1536, no console errors.
- Without JS, all content is visible.
- Home page pixel-identical to before at 390/768/1536. Keyboard, motion and shell suites pass.
- Lighthouse home, after the fixes (5 mobile runs): performance 86, 89, 83, 84, 88, median 86 (87 at 3.2); FCP 1.2 s, LCP 3.3 s, TBT 294 ms, CLS 0. Home JS 147.1 KiB (146.9 at 3.2). /motion/ median 93.
- Lighthouse mobile before the fixes (3 runs, local wrangler dev): performance 78–86 / 87–93 / 83–89 / 92 (home / work / process / motion); accessibility 100, SEO 100, best practices 79 on all four; CLS 0.
