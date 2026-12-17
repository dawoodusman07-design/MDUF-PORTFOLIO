"use client";

import { useEffect } from "react";

/* Highlights the pill-nav item for the on-page section in view (aria-current). */
export function HeaderSpy() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#site-nav a[href^="#"]'));
    const byId = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
    const sections = Array.from(byId.keys())
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => !!s);
    if (!sections.length) return;
    const visible = new Set<string>();
    const update = () => {
      const current = sections.find((s) => visible.has(s.id))?.id;
      links.forEach((a) => {
        const on = a.getAttribute("href") === `#${current}`;
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        update();
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
