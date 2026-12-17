"use client";

import { useEffect } from "react";
import { flatPose, flatStyle } from "./orbit-flat";

/*
  Orbit hero motion (rendered inside the hero, draws nothing).

  - Ring rotation: one turn in about 45 s. Hovering the portrait area, or
    keyboard focus inside the hero, eases it to a stop; leaving eases it back.
  - Each card's state (front / side / back) follows its angle as it turns.
  - Pointer parallax on desktop with a fine pointer: the 3D world tilts a few
    degrees and the side cards drift slightly.
  - One requestAnimationFrame loop for all of it. It stops while the hero is
    off screen, while the tab is hidden, and while motion is off.

  Motion is off when lib/motion.ts sets <html data-motion="paused"> (the
  "Pause all motion" button, or prefers-reduced-motion). The CSS animations
  (load sequence, line pulse, status blink, glow) stop through the
  same attribute in orbit-cards-hero.css.
*/

const TURN_SECONDS = 45;
const DEG_PER_MS = 360 / (TURN_SECONDS * 1000);

type Panel = { el: HTMLElement; phi: number; state: string };
type Ring = { spin: HTMLElement; world: HTMLElement; panels: Panel[]; scene: HTMLElement };
type Chip = { el: HTMLElement; phi: number; front: boolean };
type Flat = { scene: HTMLElement; chips: Chip[] };

function stateFor(deg: number) {
  const c = Math.cos((deg * Math.PI) / 180);
  return c > 0.75 ? "is-front" : c > 0.25 ? "is-side" : "is-back";
}

export function OrbitMotion() {
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

    // Desktop: the curved 3D ring. Small screens: flat chips (orbit-flat.ts).
    const rings: Ring[] = Array.from(hero.querySelectorAll<HTMLElement>(".oh-scene--lg")).map((scene) => ({
      scene,
      spin: scene.querySelector<HTMLElement>(".oh-spin")!,
      world: scene.querySelector<HTMLElement>(".oh-world")!,
      panels: Array.from(scene.querySelectorAll<HTMLElement>(".oh-pnl")).map((el) => ({
        el,
        phi: Number(el.dataset.phi) || 0,
        state: el.classList.contains("is-front") ? "is-front" : el.classList.contains("is-side") ? "is-side" : "is-back",
      })),
    }));
    const flats: Flat[] = Array.from(hero.querySelectorAll<HTMLElement>(".oh-scene--sm")).map((scene) => ({
      scene,
      chips: Array.from(scene.querySelectorAll<HTMLElement>(".oh-chip")).map((el) => ({
        el,
        phi: Number(el.dataset.phi) || 0,
        front: el.classList.contains("is-front"),
      })),
    }));
    const drifters = Array.from(hero.querySelectorAll<HTMLElement>(".oh-side"));

    let angle = 0; // ring angle, degrees
    let speed = 1; // 0..1 of full speed
    let hold = false; // pointer over the portrait, or keyboard focus in the hero
    let px = 0, py = 0, tx = 0, ty = 0; // parallax: current and target, -1..1
    let raf = 0, last = 0, onScreen = true;

    const motionOff = () => root.dataset.motion === "paused" || reduced.matches;
    const visibleRings = () => rings.filter((r) => r.scene.offsetParent !== null);
    const visibleFlats = () => flats.filter((f) => f.scene.offsetParent !== null);

    // Same direction as the desktop ring: the front chip moves to the right.
    function placeFlat(f: Flat) {
      for (const c of f.chips) {
        const pose = flatPose(c.phi + angle);
        Object.assign(c.el.style, flatStyle(pose));
        if (pose.front !== c.front) {
          c.el.classList.toggle("is-front", pose.front);
          c.front = pose.front;
        }
      }
    }

    function place(r: Ring) {
      r.spin.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
      for (const p of r.panels) {
        const s = stateFor(p.phi + angle);
        if (s !== p.state) {
          p.el.classList.replace(p.state, s);
          p.state = s;
        }
      }
    }

    function frame(now: number) {
      const dt = Math.min(now - last, 64);
      last = now;
      speed += ((hold ? 0 : 1) - speed) * Math.min(1, dt / 450);
      angle = (angle + DEG_PER_MS * dt * speed) % 360;
      px += (tx - px) * Math.min(1, dt / 220);
      py += (ty - py) * Math.min(1, dt / 220);
      for (const r of visibleRings()) {
        place(r);
        r.world.style.transform = `rotateX(${(-py * 3).toFixed(3)}deg) rotateY(${(px * 4).toFixed(3)}deg)`;
      }
      for (const f of visibleFlats()) placeFlat(f);
      drifters.forEach((el, i) => {
        const k = i === drifters.length - 1 ? 6 : 10;
        el.style.translate = `${(px * k).toFixed(2)}px ${(py * k * 0.6).toFixed(2)}px`;
      });
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf || motionOff() || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    function sync() {
      if (motionOff()) {
        stop();
        tx = ty = px = py = 0;
        for (const r of rings) r.world.style.transform = "";
        drifters.forEach((el) => (el.style.translate = ""));
      } else start();
    }

    // Hover over the portrait / ring, or keyboard focus inside the hero, eases the ring to a stop.
    const hits = Array.from(hero.querySelectorAll<HTMLElement>(".oh-hit"));
    const onEnter = () => (hold = true);
    const onLeave = () => (hold = false);
    hits.forEach((h) => {
      h.addEventListener("pointerenter", onEnter);
      h.addEventListener("pointerleave", onLeave);
    });
    const onFocusIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement).matches?.(":focus-visible")) hold = true;
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!hero.contains(e.relatedTarget as Node)) hold = false;
    };
    hero.addEventListener("focusin", onFocusIn);
    hero.addEventListener("focusout", onFocusOut);

    // Pointer parallax (desktop, fine pointer only).
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer.matches) return;
      const b = hero.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
    };
    const onOut = () => (tx = ty = 0);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onOut);

    // Stop when off screen or the tab is hidden.
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(hero);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    // Follow "Pause all motion" (lib/motion.ts sets data-motion) and the OS setting.
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ["data-motion"] });
    reduced.addEventListener("change", sync);

    sync();

    return () => {
      stop();
      io.disconnect();
      mo.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVis);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onOut);
      hero.removeEventListener("focusin", onFocusIn);
      hero.removeEventListener("focusout", onFocusOut);
      hits.forEach((h) => {
        h.removeEventListener("pointerenter", onEnter);
        h.removeEventListener("pointerleave", onLeave);
      });
    };
  }, []);
  return null;
}
