# Step 3.1 brand assets: candidates for approval

Status: apple-touch-icon approved. og-image approved (1200 x 630, 172 KB:
256-colour PNG made with libimagequant, opaque). Favicon: C2 waiting for the pick.

Nothing here is served or live. After approval these replace public/favicon.svg,
public/favicon-16.png, public/favicon-32.png, public/apple-touch-icon.png and
public/images/og-image.png.

- All files come from the MD/UF mark in components/site-header.tsx (same geometry).
- The letters are outlines, not live text, so the icons look the same on every
  device. Outlines are from Gelasio Bold (SIL Open Font License 1.1), a free font
  with Georgia's metrics, which is the font the header logo asks for.
- Favicon options: A (heavier lines), B (header-logo lines), C (no frame, letters
  larger; tab sizes only). See review-icons.png.
- C2 (tab sizes): letters about 81% of the width, heavier; accent divider.
  favicon-c2-16.svg / favicon-16-c2.png: solid 2 px bar, no diamond.
  favicon-c2-32.svg / favicon-32-c2.png: bar split by the gold diamond.
  See review-favicon-c2-1x.png (true pixels) and -2x.png. make-favicon-c2.py rebuilds them.
- apple-touch-icon: square and full-bleed; iOS rounds the corners.
- og-image.png: same layout as the current one, with the new mark (og-image.html).
- make-mark-svgs.py rebuilds the SVGs (needs fontTools and the Gelasio font file).
