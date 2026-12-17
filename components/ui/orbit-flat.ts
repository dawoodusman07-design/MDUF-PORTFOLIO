/*
  Small-screen ring (below 1024): flat skill chips on a tilted ellipse around the portrait.

  The desktop ring bends each card around a cylinder. At phone widths that needs
  cards so wide that they overlap, so small screens use flat chips instead, evenly
  spaced (360° ÷ chip count). A chip's size and opacity follow its depth: full size in
  front of the portrait, smaller and fainter as it goes round the back, where it
  passes behind the photo (lower z-index).

  All values are design units (--u) of the 520-wide small scene. The geometry was
  checked so that no two chips come closer than about 19 units (13 px at 360 px)
  at any angle, and no chip comes closer than 12 units to the scene's side edges.
*/

export const FLAT = {
  cx: 260, // ring centre in the 520 × 430 scene
  cy: 226,
  rx: 172, // horizontal radius
  ry: 108, // vertical radius (the ring's tilt)
  backScale: 0.55, // chip scale at the very back
  backOpacity: 0.75, // chip opacity at the very back: 75% keeps every chip at 5.1:1 or more (WCAG AA)
};

export type FlatPose = { x: number; y: number; s: number; o: number; z: number; front: boolean };

const RAD = Math.PI / 180;

// phi = the chip's angle on the ring; 0 is front centre.
export function flatPose(phi: number): FlatPose {
  const t = phi * RAD;
  const c = Math.cos(t);
  const k = (1 + c) / 2; // 0 at the back, 1 at the front
  return {
    x: FLAT.cx + FLAT.rx * Math.sin(t),
    y: FLAT.cy + FLAT.ry * c,
    s: FLAT.backScale + (1 - FLAT.backScale) * k,
    o: FLAT.backOpacity + (1 - FLAT.backOpacity) * k,
    z: c >= 0 ? 3 : 0, // in front of the portrait (z 1) or behind it
    front: c > 0.75,
  };
}

const n = (v: number) => v.toFixed(2);

// Inline style for a chip, used for the server render and by orbit-motion.tsx.
export function flatStyle(p: FlatPose) {
  return {
    transform: `translate(calc(${n(p.x)} * var(--u)), calc(${n(p.y)} * var(--u))) translate(-50%, -50%) scale(${n(p.s)})`,
    opacity: n(p.o),
    zIndex: String(p.z),
  };
}
