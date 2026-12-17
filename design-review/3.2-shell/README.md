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
