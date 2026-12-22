"use client";

import { useEffect, useRef } from "react";
import { PHASES } from "./process-data";

/*
  Phase index for /process/: a sticky column at 1024+, a sticky bar under the
  header below that. The last phase that starts above a line in the upper part of
  the viewport is marked aria-current="step". It is worked out from the scroll
  position once per frame while scrolling (no React state), so a jump such as
  End or Home, which can skip whole phases, is right too. On the bar, the current link is
  scrolled into view. Plain in-page links, so it works without JavaScript.
*/
export function PhaseIndex() {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = nav.current;
    if (!root) return;
    const links = new Map(PHASES.map((p) => [p.id, root.querySelector<HTMLAnchorElement>(`a[href="#${p.id}"]`)!]));
    const sections = PHASES.map((p) => document.getElementById(p.id)).filter((s): s is HTMLElement => !!s);
    let current = "";
    const set = (id: string) => {
      if (id === current) return;
      current = id;
      links.forEach((a, key) => (key === id ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
      const a = links.get(id);
      const list = a?.closest("ol");
      // Bar below 1024: keep the current phase in view inside the horizontal list (no page scroll).
      if (a && list && list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - 16, behavior: "auto" });
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      // 30% down, but always below where an index link puts the start of a phase (short screens).
      const px = (v: string) => parseFloat(v) || 0;
      const landing = px(getComputedStyle(sections[0]).scrollMarginTop) + px(getComputedStyle(document.documentElement).scrollPaddingTop);
      const line = Math.max(innerHeight * 0.3, landing + 8);
      const started = sections.filter((s) => s.getBoundingClientRect().top <= line);
      set((started[started.length - 1] ?? sections[0]).id);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  return (
    <nav className="pr-index" aria-label="Phases" ref={nav}>
      <ol role="list">
        {PHASES.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`}>
              <span className="pr-index-range">{p.range}</span>
              <span className="pr-index-name">{p.name}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
