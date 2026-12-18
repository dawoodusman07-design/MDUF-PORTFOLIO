"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  "The main path" strip. Below 1024 it scrolls sideways (touch, trackpad, or
  arrow keys once focused). data-start / data-end tell the CSS which edge fades
  to show, so the fade hints at more screens and goes once the end is reached.
*/
export function PathScroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wrap = el.parentElement!;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      wrap.dataset.scrolls = max > 1 ? "true" : "false";
      wrap.dataset.start = el.scrollLeft <= 8 ? "true" : "false";
      wrap.dataset.end = el.scrollLeft >= max - 8 ? "true" : "false";
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);
  return (
    <ol ref={ref} className="cs-path" tabIndex={0} aria-label={label}>
      {children}
    </ol>
  );
}
