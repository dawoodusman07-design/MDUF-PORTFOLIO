"use client";

import { useEffect } from "react";

/*
  One passive scroll listener (rAF-throttled) for every scroll-linked element on
  the home page. Each [data-progress] element gets --p from 0 to 1:
    enter: 0 when its top reaches the bottom of the viewport, 1 when it reaches 25%.
    line:  how far its length has passed 60% of the viewport (draws a line).
    pin:   how far a tall scroller has moved under its sticky child; with
           data-steps="n" it also gets data-active (0..n-1).
  CSS decides what --p does, and ignores it under prefers-reduced-motion or
  "Pause all motion". Links marked [data-pin-go] inside a pinned scroller jump to
  their step instead of to an anchor that is not on screen.
*/
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function ScrollVars() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    if (!els.length) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // far away: skip
        const mode = el.dataset.progress;
        let p: number;
        if (mode === "pin") p = clamp(-r.top / Math.max(1, r.height - vh));
        else if (mode === "line") p = clamp((vh * 0.6 - r.top) / Math.max(1, r.height));
        else p = clamp((vh - r.top) / (vh * 0.75));
        el.style.setProperty("--p", p.toFixed(4));
        const n = Number(el.dataset.steps);
        if (n) {
          const a = String(Math.min(n - 1, Math.floor(p * n)));
          if (el.dataset.active !== a) el.dataset.active = a;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Phase links in a pinned scroller: scroll to that step's share of the scroller.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-pin-go]");
      if (!a) return;
      const scroller = a.closest<HTMLElement>('[data-progress="pin"]');
      const pin = scroller?.querySelector<HTMLElement>("[data-pin]");
      if (!scroller || !pin || getComputedStyle(pin).position !== "sticky") return; // not pinned: plain anchor
      e.preventDefault();
      const n = Number(scroller.dataset.steps) || 1;
      const i = Number(a.dataset.pinGo);
      const top = scroller.getBoundingClientRect().top + window.scrollY;
      const span = scroller.offsetHeight - window.innerHeight;
      const reduce =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.motion === "paused";
      window.scrollTo({ top: top + span * ((i + 0.5) / n), behavior: reduce ? "auto" : "smooth" });
      document.getElementById(a.hash.slice(1))?.focus({ preventScroll: true });
    };

    // An in-page link to something inside a closed <details> opens it first.
    const openFor = (hash: string) => {
      const t = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      for (let d = t?.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true;
    };
    const onHashLink = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (a) openFor(a.hash);
    };
    const onHash = () => openFor(location.hash);
    openFor(location.hash);

    update();
    document.addEventListener("click", onHashLink, true);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onHashLink, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
