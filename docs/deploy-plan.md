# Deploy plan: hero-orbit → main → live

Status: waiting for Dawood's "deploy". Nothing below has run yet.

## Facts checked on 17 Dec 2026
- Live Worker: `dawood-portfolio`, deployed version `80ed3c89-68b4-4387-9fae-17e4e0db9dcb` (deployed 12 Dec 2026 from main at `ae8c70d`).
- Workers Builds is connected to the GitHub repo **dawoodusman07-design/Dawood_Portfolio** (a different repo from MDUF-PORTFOLIO), branch `main`, build command empty, deploy command `npx wrangler deploy`, non-production branch builds off.
- MDUF-PORTFOLIO `main` is `ae8c70d`, the same commit as live.
- The new site needs `npm run build` before deploy: out/ is not committed.

## 0. Switch Workers Builds to MDUF-PORTFOLIO (Dawood, in the dashboard)
1. Cloudflare dashboard → Workers & Pages → `dawood-portfolio` → Settings → Build.
2. Under Git repository, choose Disconnect, then Connect. Pick the GitHub account `dawoodusman07-design` and the repo `MDUF-PORTFOLIO`. If it isn't listed, choose to add or configure the Cloudflare GitHub app and give it access to MDUF-PORTFOLIO.
3. Branch control: production branch `main`. Leave "Builds for non-production branches" off for now. Turning it on would build every pushed branch as a preview.
4. Build configuration: build command `npm run build`, deploy command `npx wrangler deploy`, root directory `/`. Builds installs the dependencies from package-lock.json.
5. Save. Don't press "Retry build": main is still the old site, so a build would only redeploy it.

## 1. Tag the current live state
```
git tag -a live-before-revamp ae8c70d -m "Live site before the revamp (Worker version 80ed3c89)"
git push origin live-before-revamp
```

## 2. Merge hero-orbit into main
```
git checkout main && git pull --ff-only origin main
git merge --no-ff hero-orbit -m "Portfolio revamp: hero-orbit (Stages 1–3.3)"
npm ci && npm run build        # must pass locally before the push
git push origin main
```

## 3. How the deploy runs
The push to main starts Workers Builds on MDUF-PORTFOLIO. It runs `npm ci`, then `npm run build` (Next.js export to out/, plus postbuild restoring 404.html), then `npx wrangler deploy`, which uploads out/ and switches 100% of traffic to the new version. I'll watch the build log until it shows success, then run the checks below.

## 4. Checks on https://dawood-portfolio.dawoodusman07.workers.dev after the deploy
- Every page returns 200 with the right title, one h1, and no console errors: `/`, `/work/`, `/process/`, `/motion/`, `/case-study/neeo-wallet/`, `/cv/`, `/services/product-design/`, `/faq/`, `/thanks/`, `/brand-guidelines`. A made-up URL returns the 404 page with status 404.
- Redirects from `_redirects`: `/work/neeo-wallet` → 301 to `/case-study/neeo-wallet/`; the three old CV PDF URLs → 301 to the new PDF; the `/services/*` moves → 301; `/brand-guidelines.html` → 301; the hidden case-study URLs → 302 to `/`. The new PDF itself returns 200.
- Contact form: it renders, and its fields and validation work. No real submission: the one test is used up. Only on your go-ahead would I send one, and then you'd check it arrives.
- Favicon: `/favicon.ico` (16 and 32 px), `/favicon-16.png`, `/favicon-32.png` and `/apple-touch-icon.png` return 200 and match the C2 files; the tab icon is right on `/` and on an old page.
- og:image: `/images/og-image.png` returns 200 at 1200×630, and og:image on every page is that absolute URL. Then a share-debugger check (you paste the URL in LinkedIn Post Inspector / X).
- Analytics: GA4 (`G-NKSBVFQJKS`) and Clarity load on the live host after page load (network requests to googletagmanager.com / clarity.ms). You confirm one visit in GA4 Realtime and in Clarity.
- `robots.txt`, `sitemap.xml`, `llms.txt` and the Google verification file return 200.
- Mobile Lighthouse on `/` (5 runs, median), compared with the local figures.

## 5. Rollback
Instant, back to the version that is live now:
```
npx wrangler rollback 80ed3c89-68b4-4387-9fae-17e4e0db9dcb --message "Roll back revamp"
```
Dashboard equivalent: Workers & Pages → dawood-portfolio → Deployments → the 12 Dec deployment (version 80ed3c89) → Rollback.
Then make git match, so the next build doesn't redeploy the revamp:
```
git checkout main && git revert -m 1 <merge-commit> && git push origin main
```
The live-before-revamp tag (ae8c70d) marks the old source.
