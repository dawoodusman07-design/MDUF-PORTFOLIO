# Step 3.2: shared shell in React

What moved
- components/site/site-shell.tsx: skip link, header, <main id="main">, footer, Alt+G grid.
  Every React page uses it (`home` on "/", `current` marks the page's nav link).
- Header (site-header.tsx), footer (site-footer.tsx + site-footer.css), Pause all motion
  (motion-toggle.tsx + lib/motion.ts), Alt+G grid (grid-inspector.tsx).
- public/js/site.js is no longer loaded on "/". Old static pages still load it.
- Off-home links: "#about" becomes "/#about" (header and footer).

Changes in behaviour
- Pause state is set on <html data-motion> before first paint (inline script in
  app/layout.tsx), so a paused visitor never sees motion flash on reload.
- Without JavaScript: header is solid navy, nav links show as a list below 1024,
  and the Pause and menu buttons are hidden (they can't work without JS).
- The old site.js hero-tilt code is dropped: the Orbit hero has its own motion.

Checks
- Full-page screenshots of "/" at 390, 768 and 1536: pixel-identical before and after.
- Menu (Esc returns focus, outside click and link click close), carousel keys,
  details, skip link: pass. Header and footer Pause stay in sync; state survives reload.
- Motion: 6 animations running normally; 0 after Pause; 0 under reduced motion.
- axe: no violations at 390 or 1536. Keyboard walk: no issues.
- Lighthouse mobile, median of 5: performance 87, LCP 3348 ms, FCP 1088 ms,
  TBT 275 ms, CLS 0, accessibility 100, SEO 100. Own JS 146.9 KiB.

Fixes after review
1. Mobile menu (JS on, below 1024): opaque navy-900 panel, no blur, rule under the
   last item (WhatsApp); page scroll locked while open (html.menu-lock); the list
   scrolls on its own if the viewport is too short.
2. Footer links: no min-width; each link has 10px side padding, 44px min height and
   one 12px gap, so every pair of words is 32px apart. Under 640 and at 1024-1199
   (where six didn't fit and "Contact" sat alone) the links break into two rows of
   three. Checked at 320, 390, 640, 768, 1023, 1024, 1100, 1199, 1200, 1280, 1536.
3. Pause across pages: site.js and lib/motion.ts use the same sessionStorage key
   ("mduf-motion-paused"). Old pages now set data-motion before first paint too.
   Paused name is "Play all motion" (header tooltip/label and footer button).
   Tested: pause on / -> /work/ paused -> resume/pause there -> back on / paused.
