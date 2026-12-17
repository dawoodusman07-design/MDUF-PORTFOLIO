# Image sources: Selected work (home page)

Rule (CLAUDE.md): screenshots only of public live pages (logged out) and the public App Store / Google Play listings. Never logged-in screens, staging, internal tools or analytics.

Captured on 17 December 2026 with Playwright (Chromium), logged out. No cookie banner was shown on any of the four sites at capture time. Each capture is the first screen of the home page, shown whole: resized only, not cropped or edited. Chat and call-back buttons that are part of the live pages were left as they appear.

| Files in public/images/work/ | Source | Capture |
| --- | --- | --- |
| insurancemarket-desktop-400 / -800 (.avif, .webp) | https://insurancemarket.ae/ | 1440×900, desktop |
| insurancemarket-mobile-130 / -260 / -520 (.avif, .webp) | https://insurancemarket.ae/ | 390×844 at 2x, mobile user agent |
| holidaymarket-desktop-400 / -800 (.avif, .webp) | https://www.holidaymarket.ae/ | 1440×900, desktop |
| holidaymarket-mobile-130 / -260 / -520 (.avif, .webp) | https://www.holidaymarket.ae/ | 390×844 at 2x, mobile user agent |
| creditmarket-desktop-400 / -800 (.avif, .webp) | https://www.creditmarket.ae/ | 1440×900, desktop |
| creditmarket-mobile-130 / -260 / -520 (.avif, .webp) | https://www.creditmarket.ae/ | 390×844 at 2x, mobile user agent |
| myalfred-desktop-400 / -800 (.avif, .webp) | https://www.myalfred.com/ | 1440×900, desktop |
| myalfred-app-store-1-130 / -260 / -520 (.avif, .webp) | App Store listing https://apps.apple.com/ae/app/myalfred-insurance-rewards/id6443714956, screenshot 1: https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/0d/0b/11/0d0b11aa-a397-c9f3-02dd-7f89e33945a5/Apple_Store_Screen_1_1260__U00d7_2736.png/630x1368bb.png | The listing's own image (630×1368), resized only |

The myAlfred website was also captured at 390×844 (mobile); that capture is not used on the page, because the phone slot of the myAlfred card shows the app's App Store screenshot instead.

Google Play listing (https://play.google.com/store/apps/details?id=com.myalfred.app): checked and reachable; no image taken from it.

Neeo Wallet card: existing case-study images, unchanged:
- public/images/optimized/case-study-neeo-wallet-img-wallets-320 / -640 (.avif, .webp)
- public/images/optimized/case-study-neeo-wallet-img-pair-chart-320 / -640 (.avif, .webp)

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
