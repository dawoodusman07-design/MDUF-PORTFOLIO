# 3.3b: mobile orbit ring

Live screenshots of the hero ring, taken from the live site (version f2c34e54) at 0°, 120° and 240° of rotation: 360, 390, 430 and 768 px at 2×, 1536 px at 2× scaled to 60%.

## What changed
- Below 1024: five flat chips, evenly spaced (72°) on a tilted ellipse. Back chips shrink to 55% and fade to 75% as they pass behind the portrait. "Fintech & Insurtech" is left out below 1024; it stays on desktop and in the screen-reader skills list.
- Smaller chips: 20-unit icon (was 26), 8/10-unit padding (was 14), 40 units tall (was 54).
- Wider ring: 172-unit horizontal radius, 10 px or more from the screen edge at 360.
- Marquee: below 1024 the pause button has its own column, 12 px clear of the text. A tap on play now resumes the strip.
- Reveals fire as soon as an element is on screen (the old −12% bottom margin left content hidden).

## Gates (final build)
1. Smallest gap between front chips over a full turn: 12.0 px at 360, 13.3 at 390, 14.8 at 430, 20.2 at 768 (all chips, front or back).
2. No sideways scroll; no chip clipped (closest to the edge: 10 px at 360).
3. 1536: 0 pixels different from the live site at 0°, 60°, 120°, 180°, 240° and 300°.
4. Reduced motion, header Pause (stops where it is, resumes) and marquee Pause all work at 360–1536.
5. `npm run build` passes; all pages export.
