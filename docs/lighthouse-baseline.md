# Lighthouse baseline (before the redesign)

Mobile Lighthouse 12.8.2 report on the home page as it was then hosted on Netlify (historical baseline; the site now lives at https://dawood-portfolio.dawoodusman07.workers.dev/), run on 2026-12-04 from a cloud container with headless Chromium and the default mobile throttling. Three runs.

| Run | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| 1 | 91 | 95 | 100 | 100 | 2.1 s | 2.6 s | 200 ms | 0 |
| 2 | 94 | 95 | 100 | 100 | 2.1 s | 2.6 s | 80 ms | 0 |
| 3 | 94 | 95 | 100 | 100 | 2.1 s | 2.6 s | 100 ms | 0 |
| **Median** | **94** | **95** | **100** | **100** | 2.1 s | 2.6 s | 100 ms | 0 |

Targets for the final check (brief, "Final checks"): Performance at least 89 (no more than 5 points below 94), Accessibility at least 95.
