# Dawood Portfolio: instructions for Claude Code

This repository holds the redesign of Muhammad Dawood Usman Farooq's portfolio website and its move from Netlify to Cloudflare Workers (static assets).

## Start here
- The full brief is docs/portfolio-revamp-prompt.md. Follow it step by step, starting with "Before anything else". It is the only source for copy about Dawood's work.
- The approved hero direction is docs/hero-direction.html. Some parts of it are placeholders; the brief says which.
- Work in stages and stop for approval after each one, as the brief describes. Don't start the next stage until Dawood replies "go ahead".

## Repository layout
- public/ is everything that gets served. Nothing outside it is published.
- docs/ holds the brief, the hero direction and the redesign proposal. Never copy these into public/.
- wrangler.jsonc configures the Worker "dawood-portfolio".

## Branches and deploys
- main is production. Don't push to it, merge into it or run `wrangler deploy`, except the one baseline push the brief describes.
- All work happens on portfolio-revamp, committed per stage and pushed to GitHub.
- Previews: a pushed branch (once Workers Builds is connected), `npx wrangler versions upload`, or `npx wrangler dev` locally.
- Never commit secrets. Use `wrangler secret put` or .dev.vars.

## Rules that always apply
- Professional English, first person, plain and short sentences. Never "passionate". Rare em dashes.
- Never invent numbers, clients, testimonials, awards or results.
- myAlfred: no start or end beyond "From 2024"; never "present", "currently", "contract" or "2026" near it.
- Alfred Holdings products: only what is public on their live sites and released apps. No screenshots, analytics data, colleagues' names, internal project names, or staging/preview links. Name only InsuranceMarket.ae, HolidayMarket.ae, CreditMarket.ae and myAlfred (website and app); no other Alfred Holdings product.
- WCAG 2.2 AA, mobile-first, 8 pt grid, breakpoints 390/768/1024/1440/1536 (desktop designed at 1536). Respect prefers-reduced-motion and keep a "Pause all motion" button.
