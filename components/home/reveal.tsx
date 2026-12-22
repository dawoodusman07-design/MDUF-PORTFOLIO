"use client";

import { useEffect } from "react";

/*
  Scroll reveals for the home sections. Any element with data-rv rises and fades
  in when it first enters the viewport; children of data-rv-stagger follow in a
  short stagger (CSS, see home.css). Content is never hidden without JavaScript:
  the hiding CSS only applies once <html> has the rv-ready class, which is added
  here after elements already on screen have been marked as shown.

  [data-play] marks the tool plates' visuals. They get is-in the same way, but only
  once a good part of the visual itself is on screen, so its one short animation is
  seen (on phones it sits at the bottom of a tall plate). data-play="open" (the prototype
  stack map, inside a closed <details>) plays as soon as it is opened.

  Motion off (Pause all motion or prefers-reduced-motion) shows everything at once
  through the same CSS, so nothing here needs to watch it.
*/
export function HomeReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-rv],[data-play]"));
    if (!items.length || !("IntersectionObserver" in window)) return;

    // Anything already in view is shown straight away, before the hiding CSS turns on.
    const vh = innerHeight;
    const pending = items.filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        el.classList.add("is-in");
        return false;
      }
      return true;
    });
    root.classList.add("rv-ready");

    const show = (entries: IntersectionObserverEntry[], o: IntersectionObserver) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        o.unobserve(e.target);
      }
    };
    const io = new IntersectionObserver(
      show,
      // Reveal as soon as any part of an element is on screen. (A -12% bottom margin used to
      // leave content in the bottom eighth of the screen hidden when scrolling stopped there.)
      { rootMargin: "0px" },
    );
    const play = new IntersectionObserver(show, { threshold: 0.4 });
    pending.forEach((el) => (el.dataset.play !== undefined && el.dataset.play !== "open" ? play : io).observe(el));
    return () => {
      io.disconnect();
      play.disconnect();
    };
  }, []);
  return null;
}
