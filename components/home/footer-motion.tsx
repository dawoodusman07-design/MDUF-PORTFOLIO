"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

/*
  A second "Pause all motion" control. It presses the header's button
  (#motion-toggle, run by site.js), so there is one source of truth, and
  mirrors its state in its label ("Pause all motion" / "Resume motion").
*/
export function FooterMotion() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const btn = document.getElementById("motion-toggle");
    if (!btn) return;
    const sync = () => setPaused(btn.getAttribute("aria-pressed") === "true");
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(btn, { attributes: true, attributeFilter: ["aria-pressed"] });
    return () => mo.disconnect();
  }, []);
  return (
    <button className="hp-ghost-btn hp-footer-motion" type="button" onClick={() => document.getElementById("motion-toggle")?.click()}>
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      <span>{paused ? "Resume motion" : "Pause all motion"}</span>
    </button>
  );
}
