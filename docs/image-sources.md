# Image sources: Selected work (home page)

Rule (CLAUDE.md): screenshots only of public live pages (logged out) and the public App Store / Google Play listings. Never logged-in screens, staging, internal tools or analytics.

Captured on 17 December 2026 with Playwright (Chromium), logged out. No cookie banner was shown on any of the four sites at capture time. Each capture is the first screen of the home page, shown whole: resized only, not cropped or edited. Chat and call-back buttons that are part of the live pages were left as they appear.

The InsuranceMarket.ae and HolidayMarket.ae home pages were retaken on 22 December 2026: see "Live screens, 22 December 2026" below.

| Files in public/images/work/ | Source | Capture |
| --- | --- | --- |
| creditmarket-desktop-400 / -800 (.avif, .webp) | https://www.creditmarket.ae/ | 1440×900, desktop |
| creditmarket-mobile-130 / -260 / -520 (.avif, .webp) | https://www.creditmarket.ae/ | 390×844 at 2x, mobile user agent |
| myalfred-desktop-400 / -800 (.avif, .webp) | https://www.myalfred.com/ | 1440×900, desktop |
| myalfred-app-store-1-130 / -260 / -520 (.avif, .webp) | App Store listing https://apps.apple.com/ae/app/myalfred-insurance-rewards/id6443714956, screenshot 1: https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/0b/11/0d0b11aa-a397-c9f3-02dd-7f89e33945a5/Apple_Store_Screen_1_1260__U00d7_2736.png/630x1368bb.png | The listing's own image (630×1368), resized only |

The myAlfred website was also captured at 390×844 (mobile; now saved as myalfred-mobile, below); it is shown in the "More screens" gallery on /work/. The phone slot of the myAlfred card itself still shows the app's App Store screenshot.

Google Play listing (https://play.google.com/store/apps/details?id=com.myalfred.app): checked and reachable; no image taken from it.

Neeo Wallet card: existing case-study images, unchanged:
- public/images/optimized/case-study-neeo-wallet-img-wallets-320 / -640 (.avif, .webp)
- public/images/optimized/case-study-neeo-wallet-img-pair-chart-320 / -640 (.avif, .webp)

## Live screens, 22 December 2026

Same method as above: Playwright (Chromium), logged out, one screen each (the first, except the two insurancemarket-business captures), resized only. No forms, quotes, logins or submits. Every URL comes from the site's own links.

Elements in the "Hidden" column were hidden in the page (CSS `display: none`) before the capture, so the page closed up around them. The InsuranceMarket.ae logo is one flat image, so its rating line and badge were masked with a CSS `clip-path` on that image in the page. No screenshot was cropped or retouched. The metro station picture on the InsuranceMarket.ae home page was kept; only its text line is hidden. The mobile HolidayMarket.ae header shows no "Sign In" button.

| Files in public/images/work/ | Source | Capture | Hidden |
| --- | --- | --- | --- |
| insurancemarket-desktop-400 / -800 (.avif, .webp) | https://insurancemarket.ae/ | 1440×900, desktop | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line |
| insurancemarket-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/ | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line |
| insurancemarket-car-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/car-insurance/ | 1440×900, desktop; -1600 from a second capture at 2x | Logo: the Google rating line and the Great Place to Work badge; stats strip |
| insurancemarket-car-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/car-insurance/ | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge |
| insurancemarket-travel-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/travel-insurance/ | 1440×900, desktop; -1600 from a second capture at 2x | Logo: the Google rating line and the Great Place to Work badge; stats strip |
| insurancemarket-travel-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/travel-insurance/ | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; Google rating line |
| insurancemarket-business-section-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/ (Business Insurance section, scrolled into view) | 1440×900 at 2x, desktop | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line; stats strip; "Save up to AED ... UAE brands" line; partner brands count |
| insurancemarket-business-section-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/ (Business Insurance section, scrolled into view) | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line; stats strip; "Save up to AED ... UAE brands" line; partner brands count |
| insurancemarket-business-picker-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/ (after clicking "View all business products"; nothing selected) | 1440×900 at 2x, desktop | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line; stats strip; "Save up to AED ... UAE brands" line; partner brands count |
| insurancemarket-business-picker-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/ (after clicking "View all business products"; nothing selected) | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; "UAE's largest insurance platform" line; Google rating line; "Highest rated insurance platform" badge; "honoured to be recognised" metro station line; stats strip; "Save up to AED ... UAE brands" line; partner brands count |
| insurancemarket-group-health-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/group-health-insurance/ (linked in the site menu) | 1440×900 at 2x, desktop | Logo: the Google rating line and the Great Place to Work badge; Google rating line; stats strip |
| insurancemarket-group-health-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/group-health-insurance/ (linked in the site menu) | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; Google rating line; stats strip |
| insurancemarket-savings-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/savings-plan/ | 1440×900, desktop; -1600 from a second capture at 2x | Logo: the Google rating line and the Great Place to Work badge; Google score; "Highest rated insurance platform" badge; stats strip; Savings Calculator section |
| insurancemarket-savings-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/savings-plan/ | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; Google rating line; "Highest rated insurance platform" badge |
| insurancemarket-cyber-desktop-400 / -800 / -1600 (.avif, .webp) | https://insurancemarket.ae/cyber-insurance/ | 1440×900, desktop; -1600 from a second capture at 2x | Logo: the Google rating line and the Great Place to Work badge; Google score; "Highest rated insurance platform" badge; stats strip |
| insurancemarket-cyber-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/cyber-insurance/ | 390×844 at 2x, mobile user agent | Logo: the Google rating line and the Great Place to Work badge; Google rating line; "Highest rated insurance platform" badge; stats strip |
| holidaymarket-desktop-400 / -800 (.avif, .webp) | https://www.holidaymarket.ae/ | 1440×900, desktop | WhatsApp / travel expert widget; Christmas section (with the "Selling fast" and "Most-booked" labels and the deal cards); "Sign In" button |
| holidaymarket-mobile-130 / -260 / -520 (.avif, .webp) | https://www.holidaymarket.ae/ | 390×844 at 2x, mobile user agent | WhatsApp / travel expert widget; Christmas section (with the "Selling fast" and "Most-booked" labels and the deal cards); star ratings, scores and Google review counts |
| holidaymarket-packages-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.holidaymarket.ae/packages | 1440×900, desktop; -1600 from a second capture at 2x | WhatsApp / travel expert widget; star ratings, scores and Google review counts; "Sign In" button |
| holidaymarket-packages-mobile-130 / -260 / -520 (.avif, .webp) | https://www.holidaymarket.ae/packages | 390×844 at 2x, mobile user agent | WhatsApp / travel expert widget; star ratings, scores and Google review counts |
| holidaymarket-staycations-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.holidaymarket.ae/staycations | 1440×900, desktop; -1600 from a second capture at 2x | WhatsApp / travel expert widget; star ratings, scores and Google review counts; "Sign In" button |
| holidaymarket-staycations-mobile-130 / -260 / -520 (.avif, .webp) | https://www.holidaymarket.ae/staycations | 390×844 at 2x, mobile user agent | WhatsApp / travel expert widget; star ratings, scores and Google review counts |
| holidaymarket-visas-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.holidaymarket.ae/visas | 1440×900, desktop; -1600 from a second capture at 2x | WhatsApp / travel expert widget; "Sign In" button |
| holidaymarket-visas-mobile-130 / -260 / -520 (.avif, .webp) | https://www.holidaymarket.ae/visas | 390×844 at 2x, mobile user agent | WhatsApp / travel expert widget |
| creditmarket-credit-cards-mobile-130 / -260 / -520 (.avif, .webp) | https://www.creditmarket.ae/credit-card | 390×844 at 2x, mobile user agent | Nothing |
| creditmarket-car-loan-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.creditmarket.ae/car-loan | 1440×900, desktop; -1600 from a second capture at 2x | Nothing |
| creditmarket-car-loan-mobile-130 / -260 / -520 (.avif, .webp) | https://www.creditmarket.ae/car-loan | 390×844 at 2x, mobile user agent | Nothing |
| creditmarket-personal-loan-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.creditmarket.ae/personal-loan | 1440×900, desktop; -1600 from a second capture at 2x | Nothing |
| creditmarket-personal-loan-mobile-130 / -260 / -520 (.avif, .webp) | https://www.creditmarket.ae/personal-loan | 390×844 at 2x, mobile user agent | Nothing |
| myalfred-mobile-130 / -260 / -520 (.avif, .webp) | https://www.myalfred.com/ | 390×844 at 2x, mobile user agent | Nothing |
| myalfred-rewards-desktop-400 / -800 / -1600 (.avif, .webp) | https://www.myalfred.com/alfred-coins/ | 1440×900, desktop; -1600 from a second capture at 2x | Nothing |
| myalfred-rewards-mobile-130 / -260 / -520 (.avif, .webp) | https://www.myalfred.com/alfred-coins/ | 390×844 at 2x, mobile user agent | Nothing |

The -1600 files are used only by the More screens dialog on /work/. Except for the three InsuranceMarket.ae business screens, captured once at 2x, they come from a second capture of the same pages on 22 December 2026: 1440×900 at 2x (2880×1800), with exactly the same elements hidden, resized down to 1600. The CreditMarket.ae pages serve slightly smaller side panel artwork at 2x, so that panel differs a little from the -400 / -800 files.

Removed on 22 December 2026:
- insurancemarket-business (desktop and mobile): the /business-insurance/ page is not the journey shown in this portfolio. Replaced by insurancemarket-business-section, insurancemarket-business-picker and insurancemarket-group-health.
- creditmarket-credit-cards-desktop: its side panel illustration shows a cardholder name and sample digits, and hiding it left an obvious gap. The mobile layout of that page does not have the illustration, so it stays.

Not replaced: creditmarket-desktop, creditmarket-mobile, myalfred-desktop and myalfred-app-store-1.

## Neeo Messenger (NeeoPal)

Store listings (public, checked 17 December 2026):
- App Store: https://apps.apple.com/us/app/neeo-messenger-with-translator/id629518300
- Google Play: https://play.google.com/store/apps/details?id=com.neeo.chatmessenger.ui
- NeeoPal website: https://neeopal.com/

No image has been taken yet. The rule for this card: only public App Store listing screenshots, skipping any that shows a real person's name, photo or a phone number. All six iPhone screenshots on the App Store listing were reviewed (Playwright, logged out) and every one shows photos of people, and most show names, so none qualifies:
1. LIVE Streaming: a streamer's photo and name
2. Group Calls: video tiles with people's photos
3. HD Audio and video calls: people's photos
4. Social Feed: photos and names ("Cassie Donk", "Sara Smith", "Johan Smith")
5. HD Video Streaming: a photo and a name
6. Text Translation: profile photos and names in the chat ("David", "Jenny", "Jennifer Aniston")

Until a screen is approved, the card shows a plain decorative chat visual (CSS only, no product UI).
