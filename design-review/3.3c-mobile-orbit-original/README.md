# 3.3c: original mobile ring, re-spaced

Mobile and tablet (below 1024) are back to the 3D ring from 25b7875: the same curved cards, size, icons, colours, tilt and all six cards (on small screens the cards show titles only, as in the original). The marquee button space and the reveal fix from 3.3b stay. Desktop is unchanged.

## What changed for the spacing (components/ui/orbit-cards-hero.tsx, RING_SM)
- Order round the ring: Design System (front at rest), Design Tokens, Lottie Motion, CRO, Fintech & Insurtech, Claude AI. The widest card sits between the two narrow ones; Lottie Motion and Fintech & Insurtech are no longer neighbours.
- Even spacing: 60° apart (was 0, 50, 125, 180, 235, 310).
- Radius 228 (was 188).
- Unchanged: 100% scale, 9° tilt, the same heights (6 in front, −40 behind; now y = −17 + 23·cos φ).

## Gates
1. Smallest gap between readable cards (front and side), every 1° over a full turn: 12.2 px at 360, 13.3 at 390, 14.6 at 430, 20.4 at 768. With the ring really turning: 12.5 / 13.6 / 14.4 / 21. Faded silhouettes may touch front cards (agreed rule).
2. No sideways scroll; every card at least 14 px from the screen edges and 48 px above the bottom of the scene.
3. 1536: 0 pixels different from the live site at 0°, 60°, 120°, 180°, 240°, 300°.
4. Reduced motion, header Pause (stops where it is, resumes) and marquee Pause work at 360, 390, 430, 768 and 1536.
5. `npm run build` passes; all pages export. axe: no WCAG 2.2 AA violations at 360, 390, 768, 1536.
- Contrast of dimmed side cards (25% navy veil): 5.15:1 or higher. Back cards are blank silhouettes with no text.
