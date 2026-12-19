"use client";

import { useEffect, useState, type ComponentType } from "react";

/*
  Mounts "Ask about my work" (assistant.tsx) once per page, from site-shell.tsx.
  Its script and stylesheet are a separate chunk, requested only after the
  page's load event and an idle moment (3 s at most), as on the old site, so
  they never compete with the page for bandwidth. Until then nothing renders.
*/
export function AssistantLoader() {
  const [Chat, setChat] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = () =>
      import("./assistant").then((m) => {
        if (!cancelled) setChat(() => m.Assistant);
      });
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
