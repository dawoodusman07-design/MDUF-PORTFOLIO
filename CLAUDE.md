# Dawood Portfolio: instructions for Claude Code

This repository holds the redesign of Muhammad Dawood Usman Farooq's portfolio website and its move from Netlify to Cloudflare Workers (static assets).

## Start here
- The full brief is docs/portfolio-revamp-prompt.md. Follow it step by step, starting with "Before anything else". It is the only source for copy about Dawood's work.
- The approved hero direction is docs/hero-direction.html. Some parts of it are placeholders; the brief says which.
- Work in stages and stop for approval after each one, as the brief describes. Don't start the next stage until Dawood replies "go ahead".

## Stack (React migration, from the hero-orbit stage on)
- The new site is built in React: Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui structure, animated with `motion`, icons from `lucide-react`. This overrides the "static HTML in public/" rule in docs/portfolio-revamp-prompt.md for new and rebuilt pages.
- `output: "export"` + `trailingSlash: true`: `npm run build` writes one real HTML file per URL into out/, which the Worker serves. No Next.js server code, no Next.js image optimisation. The only Worker code is worker/index.js, which runs only for the paths in `run_worker_first` (wrangler.jsonc): the Google verification file, so it returns 200 at its .html path, and `/api/*`, the "Ask about my work" assistant (stage 3.11: Workers AI, KV rate limits in ASSISTANT_RL, grounded only in worker/assistant-facts.md, which is public in this repo). Every other request goes straight to static assets. The chat UI is components/site/assistant.tsx, lazy-loaded by assistant-loader.tsx from site-shell.tsx. The assistant has one on/off switch, `vars.ASSISTANT_ENABLED` in wrangler.jsonc (default "false"): next.config.ts reads it at build time for the UI, and the Worker reads it at run time. When it is not "true", /api/* returns 404 and the site renders no launcher and requests no chat code.
- Migrate page by page without losing any. Pages not yet rebuilt stay as the old static files in public/ (Next copies them into out/ unchanged). React owns `/`, `/work/`, `/process/`, `/motion/`, `/case-study/neeo-wallet/`, `/case-study/tilo/` (stage 3.12), `/cv/`, `/services/product-design/`, `/thanks/` and the 404 page (app/not-found.tsx) so far (Stage 3.5). `/faq/` redirects to `/#faq` (stage 3.5). `/brand-guidelines` and `/brand-guidelines.html` redirect to `/` (stage 3.7; the old file is kept in docs/brand-guidelines-old.html, not served). The only file left from the old site is the Google verification file. When a page moves to app/, remove its old public/<page>/index.html in the same commit. Inner pages use components/site/page-parts.tsx (PageHero, CtaBand), lib/page-meta.ts (metadata kept from the old heads in legacy/pages/*.json) and components/site/json-ld.tsx.
- The home page is fully React (components/home/). Its styles are app/globals.css (Tailwind), app/site-base.css (tokens, header, buttons, motion off, the parts of site.css it uses) and components/home/home.css; it no longer loads public/css/*.
- Every React page uses the shared shell, components/site/site-shell.tsx (skip link, header, main, footer, Alt+G grid), with `home` on "/" and `current` for the page's nav link. It replaces public/js/site.js, which only the old static pages still load. "Pause all motion" is lib/motion.ts: the state lives on <html data-motion>, set before first paint by the inline script in app/layout.tsx; components read it with components/site/use-motion.ts.
- /work/ shows a "More screens" gallery under each Alfred Holdings card: components/work/screens-data.ts (the screens, keyed by card id) and more-screens.tsx (thumbnails and the enlarge dialog). The home page does not use them.
- Each case study ends with components/case-study/next-case.tsx ("Next case study"), above CtaBand; its copy comes from components/home/work-data.ts. Below 640 the home carousel cards are kept to 735px (one 800px screen under the sticky header) in home.css; /work/ keeps the larger cards.
- "Tools I design with" on the home page is components/home/tool-plates.tsx (five plates, visuals drawn in HTML/CSS/SVG). plate-stack.ts, driven by scroll-vars.tsx, turns the sticky stacking on only at 1024+ wide and 760+ tall, with motion on and when every plate fits. `tools-measure` sits on a non-sticky marker in front of its plate, never on the sticky plate itself. Only the top 72px of a covered plate shows, so at 1024+ keep the icon, stage name and first row of tool names (one line each) inside it and everything else below it. Below 768 the descriptions fold into a native <details> per plate.
- "How I choose a prototype stack" (`prototype-stack`) is components/home/stack-map.tsx: a native <details> with a connection map in CSS and inline SVG. Screen readers get only the h4 and `.hp-map-full` of each item; everything drawn is aria-hidden, so change `full` and `base` in capabilities-data.ts together. Lines are pseudo-elements of the navy block. Layouts switch on container width in rem, so enlarged text falls back to the stacked layout.
- Shared styles live in app/site-base.css: `.btn` with `.btn-primary`, `.btn-ghost`, `.btn-ghost--cream`; type `.t-h1`, `.t-large`, `.t-medium`, `.t-card`, `.t-label`, `--text-lead`; corners `--radius-lg` (cards), `--radius-md` (small boxes). Components set colour, margin and width only. Text sizes: 14px smallest, 12px only for uppercase labels, image captions and tooltips.
- Tailwind runs with Preflight (since Step 2.5). Old pages in public/ keep their own public/css/site.css and home.css; don't delete those.
- The 404 page is app/not-found.tsx, which Next writes to out/404.html. scripts/postbuild.mjs checks that file exists and removes the extra not-found files Next also writes.
- Plus Jakarta Sans is one variable font embedded in app/jakarta-embedded.css (generated by scripts/build-font-css.py), so it shows from the first paint. Do not go back to separate files with display "optional" or "swap": the first loses a race on first visits, the second shifts the layout.
- Hashed font files: scripts/postbuild.mjs writes out/_headers, which caches each content-hashed font file for a year (one rule per file, never a wildcard, so a 404 is not cached). HTML and files with fixed names keep max-age=0.
- components/home/card-lines.css reserves line counts so the home cards keep their height when the fallback font shows. It is generated: after changing card text, padding or font sizes, run scripts/build-card-lines.py (steps in the file), then again with --check.
- The CV sheet styles are components/cv/cv-sheet.css. To rebuild the CV PDF, run `npm run build`, then `python3 scripts/build-cv-pdf.py` (it reads out/cv/index.html).
- Preview: `npm run build && npx wrangler dev`.

## Repository layout
- app/ holds the Next.js routes, layout, fonts (next/font/local from public/fonts) and global CSS.
- components/ui/ holds UI components (shadcn and 21st.dev installs land here); lib/utils.ts has `cn()`.
- legacy/ holds the home page's Person and WebSite JSON-LD (the FAQPage is built from components/home/faq-data.ts). Not served directly.
- public/ is static files copied as they are into out/: old pages, images, fonts, CSS, JS, _redirects. out/ is the build output and is everything that gets served; it is not committed.
- docs/ holds the brief, the hero direction and the redesign proposal. Never copy these into public/.
- wrangler.jsonc configures the Worker "dawood-portfolio" (assets directory ./out).

## Branches and deploys
- main is production. Don't push to it, merge into it or run `wrangler deploy`, except the one baseline push the brief describes.
- All work happens on a work branch (portfolio-revamp; the Orbit hero stage uses hero-orbit), committed per step and pushed to GitHub.
- Previews: a pushed branch (once Workers Builds is connected), `npx wrangler versions upload`, or `npx wrangler dev` locally.
- Never commit secrets. Use `wrangler secret put` or .dev.vars.

## Rules that always apply
- Professional English, first person, plain and short sentences. Never "passionate". Rare em dashes.
- Never invent numbers, clients, testimonials, awards or results.
- myAlfred: no start or end beyond "From 2024"; never "present", "currently", "contract" or "2026" near it.
- Alfred Holdings products: only what is public on their live sites and released apps. Screenshots only of public live pages (logged out) and the public App Store / Google Play listings. Never logged-in screens, staging, internal tools or analytics. No analytics data, colleagues' names, internal project names, or staging/preview links. Name only InsuranceMarket.ae, HolidayMarket.ae, CreditMarket.ae and myAlfred (website and app); no other Alfred Holdings product.
- WCAG 2.2 AA, mobile-first, 8 pt grid, breakpoints 390/768/1024/1440/1536 (desktop designed at 1536). Respect prefers-reduced-motion and keep a "Pause all motion" button.
