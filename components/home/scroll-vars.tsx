"use client";

import { useEffect } from "react";
import { subscribeMotion } from "@/lib/motion";
import { plateStack } from "./plate-stack";

/*
  One passive scroll listener (rAF-throttled) for every scroll-linked element on
  the home page. Each [data-progress] element gets --p from 0 to 1:
    enter: 0 when its top reaches the bottom of the viewport, 1 when it reaches 25%.
    line:  how far its length has passed 60% of the viewport (draws a line).
    pin:   how far a tall scroller has moved under its sticky child; with
           data-steps="n" it also gets data-active (0..n-1).
  The tool plates ([data-plates]) are fed from here too; see plate-stack.ts.
  CSS decides what --p does, and ignores it under prefers-reduced-motion or
  "Pause all motion". Links marked [data-pin-go] inside a pinned scroller jump to
  their step instead of to an anchor that is not on screen.
*/
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function ScrollVars() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    const list = document.querySelector<HTMLElement>("[data-plates]");
    if (!els.length && !list) return;
    let raf = 0;
    const plates = list && plateStack(list);

    /* Sticky child of a pinned scroller: where it sticks and how tall it is. It is only as
       tall as its content and sticks centred below the header (home.css), so the scroller
       gets --pin-h to size itself, and progress runs while the child is stuck. */
    const pinGeom = (el: HTMLElement) => {
      const pin = el.querySelector<HTMLElement>("[data-pin]");
      if (!pin) return null;
      const cs = getComputedStyle(pin);
      if (cs.position !== "sticky") return null;
      const h = pin.offsetHeight;
      if (el.style.getPropertyValue("--pin-h") !== `${h}px`) el.style.setProperty("--pin-h", `${h}px`);
      return { top: parseFloat(cs.top) || 0, h };
    };

    const update = () => {
      raf = 0;
      plates?.update();
      const vh = window.innerHeight;
      for (const el of els) {
        const mode = el.dataset.progress;
        const g = mode === "pin" ? pinGeom(el) : null; // keeps --pin-h current even when far away
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue; // far away: skip
        let p: number;
        if (mode === "pin") {
          p = g ? clamp((g.top - r.top) / Math.max(1, r.height - g.h)) : clamp(-r.top / Math.max(1, r.height - vh));
        }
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
      const g = scroller && pinGeom(scroller);
      if (!scroller || !g) return; // not pinned: plain anchor
      e.preventDefault();
      const n = Number(scroller.dataset.steps) || 1;
      const i = Number(a.dataset.pinGo);
      const top = scroller.getBoundingClientRect().top + window.scrollY;
      const span = scroller.offsetHeight - g.h;
      const reduce =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.dataset.motion === "paused";
      window.scrollTo({ top: top - g.top + span * ((i + 0.5) / n), behavior: reduce ? "auto" : "smooth" });
      document.getElementById(a.hash.slice(1))?.focus({ preventScroll: true });
    };

    // An in-page link to something inside a closed <details> opens it first. A link to a tool
    // plate (its marker) opens that plate's tools, which are folded on phones only.
    const openFor = (hash: string) => {
      const t = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      for (let d = t?.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true;
      const fold = t?.hasAttribute("data-plate-at") ? t.nextElementSibling?.querySelector("details") : null;
      if (fold?.getClientRects().length) fold.open = true;
    };
    const onHashLink = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (a) openFor(a.hash);
    };
    const onHash = () => openFor(location.hash);
    openFor(location.hash);

    // Runs in the same task as the change, so nothing is painted in between.
    const offMotion = plates ? subscribeMotion(plates.sync) : undefined;
    const sized = plates ? new ResizeObserver(plates.sync) : undefined;
    if (list) sized?.observe(list);
    if (plates) window.addEventListener("resize", plates.sync);

    plates?.sync();
    update();
    document.addEventListener("click", onHashLink, true);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      offMotion?.();
      sized?.disconnect();
      if (plates) window.removeEventListener("resize", plates.sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onHashLink, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  return null;
}
