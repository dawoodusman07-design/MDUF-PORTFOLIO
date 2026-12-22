"use client";

import { Pause, Play } from "lucide-react";
import { toggleMotion } from "@/lib/motion";
import { useMotion } from "./use-motion";

/*
  "Pause all motion" (lib/motion.ts). The header's round icon button and the
  footer's labelled button share one state. The header button carries
  aria-pressed; both switch their name to "Play all motion" while paused.
*/
export function MotionToggle() {
  const { userPaused } = useMotion();
  return (
    <button className="hdr-icon motion-toggle" id="motion-toggle" type="button" aria-pressed={userPaused} onClick={toggleMotion}>
      <svg className="i-pause" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
        <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
      </svg>
      <svg className="i-play" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
      </svg>
      <span className="label hdr-tip">{userPaused ? "Play all motion" : "Pause all motion"}</span>
    </button>
  );
}

export function FooterMotionToggle() {
  const { userPaused } = useMotion();
  return (
    <button className="btn btn-ghost hp-footer-motion" type="button" onClick={toggleMotion}>
      {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      <span>{userPaused ? "Play all motion" : "Pause all motion"}</span>
    </button>
  );
}
