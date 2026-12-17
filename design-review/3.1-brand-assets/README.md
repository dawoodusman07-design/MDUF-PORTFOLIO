# Step 3.1 brand assets: candidates for approval

Nothing here is served or live. After approval these replace public/favicon.svg,
public/favicon-16.png, public/favicon-32.png, public/apple-touch-icon.png and
public/images/og-image.png.

- All files come from the MD/UF mark in components/site-header.tsx (same geometry).
- The letters are outlines, not live text, so the icons look the same on every
  device. Outlines are from Gelasio Bold (SIL Open Font License 1.1), a free font
  with Georgia's metrics, which is the font the header logo asks for.
- Favicon options: A (heavier lines), B (header-logo lines), C (no frame, letters
  larger; tab sizes only). See review-icons.png.
- apple-touch-icon: square and full-bleed; iOS rounds the corners.
- og-image.png: same layout as the current one, with the new mark (og-image.html).
- make-mark-svgs.py rebuilds the SVGs (needs fontTools and the Gelasio font file).
