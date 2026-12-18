# Open items for stage 3.7 (final checks)

Collected during stages 3.3 to 3.5 so nothing lives only in session notes.

## Wording
- "Token transfers": the Neeo Wallet case study's description now says what its seven screens show (several wallets, adding tokens, an in-app exchange for pairs such as ETH/NEEO, the BEEC teaser). Align these places with it:
  - the Neeo Wallet card on the home page and /work/ (components/home/work-data.ts, "Crypto wallet app with multi-chain wallets, token transfers and exchange.");
  - the NeeoPal line in Experience (components/home/experience-data.ts, "Designed the Neeo Wallet crypto app end to end: wallets, token transfers and exchange.");
  - the case study line in public/llms.txt ("end-to-end UX/UI for multi-chain wallet, token transfers, and decentralized exchange").
- Show Dawood each new line before changing it.

## Clean-up
- Remove public/css/case-study.css. Only the old static case study used it, and that page is now React (stage 3.4).
- Sitemap (public/sitemap.xml): update the lastmod dates of the pages rebuilt in stage 3, including /case-study/neeo-wallet/.

## Checks
- Google verification file: /google8cff7d4273918673.html returns 307 to the extensionless URL (the old site did the same). Google's HTML-file method may not follow redirects. Check whether verification still works, or serve the file without the redirect.

## Decide
- /brand-guidelines.html: still an old static page (public/brand-guidelines.html, served at /brand-guidelines, with a 301 from the .html address). It isn't in the sitemap or the nav. Decide whether to rebuild it in React, keep it as it is, or remove it.
