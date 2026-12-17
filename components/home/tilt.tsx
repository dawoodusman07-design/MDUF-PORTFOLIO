"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  A list whose [data-tilt] items lean a little toward the pointer (at most 4°).
  Mouse and pen only; nothing happens with prefers-reduced-motion or when
  "Pause all motion" is on. Only CSS variables change; home.css does the rest.
*/
export function TiltList({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const off = () => reduce.matches || document.documentElement.dataset.motion === "paused";

    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (!card || off()) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    };
    const leave = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (!card) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerout", leave);
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerout", leave);
    };
  }, []);

  return (
    <ul ref={ref} className={className} role="list">
      {children}
    </ul>
  );
}
