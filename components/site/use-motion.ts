"use client";

import { useSyncExternalStore } from "react";
import { getMotion, getServerMotion, subscribeMotion } from "@/lib/motion";

/* { userPaused, reduced } from lib/motion.ts. `userPaused` drives the Pause buttons' pressed state. */
export function useMotion() {
  return useSyncExternalStore(subscribeMotion, getMotion, getServerMotion);
}
