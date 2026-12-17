"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  "Every tool, by stage": a <details> that is open from 768 up (and without
  JavaScript) and starts closed on phones, where it opens on tap like "How I
  choose a prototype stack".
*/
export function GroupsDisclosure({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      if (ref.current) ref.current.open = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <details ref={ref} className="hp-disclosure hp-groups" open data-rv>
      {children}
    </details>
  );
}
