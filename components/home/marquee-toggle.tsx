"use client";

import { useState } from "react";

// Pause button for the marquee strip alone (the header button pauses everything).
export function MarqueeToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      className="hp-mq-toggle"
      aria-pressed={paused}
      onClick={(e) => {
        const next = !paused;
        setPaused(next);
        e.currentTarget.closest(".hp-mq")?.classList.toggle("is-paused", next);
      }}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
          <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
        </svg>
      )}
      {/* A toggle keeps one name; aria-pressed says whether it is on. */}
      <span className="sr-only">Pause the moving list</span>
    </button>
  );
}
