/*
  "Pause all motion": one source of truth for every React page.
  State lives on <html data-motion="paused|active">, which all CSS and the
  hero already read. Paused = the visitor pressed Pause (kept for the tab's
  session) or the OS asks for reduced motion. The inline script in
  app/layout.tsx sets the attribute before first paint; this module keeps it
  in step afterwards and lets components subscribe.
*/

export const MOTION_KEY = "mduf-motion-paused";
const REDUCED = "(prefers-reduced-motion: reduce)";

type Snapshot = { userPaused: boolean; reduced: boolean };

let state: Snapshot = { userPaused: false, reduced: false };
let started = false;
const listeners = new Set<() => void>();

function apply() {
  document.documentElement.setAttribute("data-motion", state.userPaused || state.reduced ? "paused" : "active");
  listeners.forEach((l) => l());
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  let userPaused = false;
  try {
    userPaused = sessionStorage.getItem(MOTION_KEY) === "1";
  } catch {}
  const mq = matchMedia(REDUCED);
  state = { userPaused, reduced: mq.matches };
  mq.addEventListener("change", (e) => {
    state = { ...state, reduced: e.matches };
    apply();
  });
  apply();
}

export function subscribeMotion(cb: () => void) {
  start();
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function getMotion(): Snapshot {
  start();
  return state;
}

const SERVER: Snapshot = { userPaused: false, reduced: false };
export function getServerMotion(): Snapshot {
  return SERVER;
}

export function toggleMotion() {
  start();
  state = { ...state, userPaused: !state.userPaused };
  try {
    sessionStorage.setItem(MOTION_KEY, state.userPaused ? "1" : "0");
  } catch {}
  apply();
}

/* Inline, before first paint (app/layout.tsx). Kept in sync with the logic above. */
export const MOTION_BOOT = `(function(){var d=document.documentElement,p=false;d.classList.add("js");try{p=sessionStorage.getItem("${MOTION_KEY}")==="1"}catch(e){}d.setAttribute("data-motion",p||matchMedia("${REDUCED}").matches?"paused":"active")})();`;
