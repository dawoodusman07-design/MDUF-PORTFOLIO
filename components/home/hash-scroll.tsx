"use client";

import { useEffect } from "react";

/*
  Arriving on /#faq or /#contact: the browser jumps to the anchor while the page
  still has its server-rendered height. On phones "Every tool, by stage" then
  closes (GroupsDisclosure), the page gets shorter, and the jump overshoots.
  Once the layout has settled, scroll to the anchor again, unless the visitor
  has already started scrolling. html's scroll-padding-top keeps it clear of the
  sticky header.
*/
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let touched = false;
    const stop = () => {
      touched = true;
    };
    const opts = { passive: true, once: true } as const;
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchstart", stop, opts);
    window.addEventListener("keydown", stop, opts);
    const go = () => {
      if (touched) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    };
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(go);
    });
    const onLoad = () => requestAnimationFrame(go);
    if (document.readyState !== "complete") window.addEventListener("load", onLoad, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);
  return null;
}
