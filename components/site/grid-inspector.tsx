"use client";

import { useEffect } from "react";

/* Alt+G toggles the 8 pt grid overlay (html.show-grid). A design check; hidden from assistive tech. */
export function GridInspector() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "g" || e.key === "G" || e.code === "KeyG")) {
        e.preventDefault();
        document.documentElement.classList.toggle("show-grid");
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  return <div className="grid-inspector" aria-hidden="true" />;
}
