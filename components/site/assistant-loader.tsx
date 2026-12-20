"use client";

import { useEffect, useState, type ComponentType } from "react";

/*
  Mounts "Ask about my work" (assistant.tsx) once per page, from site-shell.tsx.
  Its script and stylesheet are a separate chunk, requested only after the
  page's load event and an idle moment (3 s at most), as on the old site, so
  they never compete with the page for bandwidth. Until then nothing renders.
  site-shell.tsx mounts it only when vars.ASSISTANT_ENABLED is "true".
*/
export function AssistantLoader() {
  const [Chat, setChat] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // The switch is inlined at build time, so with the chat off this branch is
    // dead code and the chat chunk is not even emitted.
    const load = () => {
      if (process.env.NEXT_PUBLIC_ASSISTANT_ENABLED !== "true") return;
      import("./assistant").then((m) => {
        if (!cancelled) setChat(() => m.Assistant);
      });
    };
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(load, { timeout: 3000 });
      else timer = setTimeout(load, 600);
    };
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });
    return () => {
      cancelled = true;
      removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return Chat ? <Chat /> : null;
}
