"use client";

import { useEffect, useRef } from "react";
import { PHASES } from "./process-data";

/*
  Phase index for /process/: a sticky column at 1024+, a sticky bar under the
  header below that. The phase whose section crosses the upper part of the
  viewport is marked aria-current="step" (no React state per scroll: one
  IntersectionObserver writes the attribute). On the bar, the current link is
  scrolled into view. Plain in-page links, so it works without JavaScript.
*/
export function PhaseIndex() {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = nav.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const links = new Map(PHASES.map((p) => [p.id, root.querySelector<HTMLAnchorElement>(`a[href="#${p.id}"]`)!]));
    const sections = PHASES.map((p) => document.getElementById(p.id)).filter((s): s is HTMLElement => !!s);
    const visible = new Set<string>();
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
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        const first = sections.find((s) => visible.has(s.id));
        if (first) return set(first.id);
        // Between sections or above the first: the last phase that starts above the line, else the first phase.
        const line = innerHeight * 0.3;
        const above = sections.filter((s) => s.getBoundingClientRect().top < line);
        set((above[above.length - 1] ?? sections[0]).id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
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
