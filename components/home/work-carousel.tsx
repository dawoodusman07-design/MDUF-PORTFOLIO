"use client";

import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/*
  Swipeable carousel for Selected work.

  Structure and accessibility follow the 21st.dev "Snap Carousel" by ddoemonn
  (https://21st.dev/@ddoemonn/components/snap-carousel): a labelled carousel
  region, slides named "n of N", previous / next buttons, arrow / Home / End keys
  and a polite announcement. Its motion-driven drag is replaced by native CSS
  scroll-snap, so swiping is the browser's own, every card's links stay reachable
  (no inert slides), it works without JavaScript and adds no library code.

  Extras: a progress line under the track, and on desktop with a mouse a small
  cursor label ("Visit", "View case") over the cards. Motion off makes button
  scrolling instant and hides the cursor label.
*/

const TRACK_HEIGHT_BOOT = `(function(){var t=document.currentScript&&document.currentScript.previousElementSibling;if(!t||!matchMedia("(max-width: 767.98px)").matches)return;var f=t.firstElementChild;if(!f)return;var c=getComputedStyle(t);t.style.height=Math.ceil(f.offsetHeight+parseFloat(c.paddingTop)+parseFloat(c.paddingBottom))+"px"})()`;

const motionOff = () =>
  document.documentElement.dataset.motion === "paused" || matchMedia("(prefers-reduced-motion: reduce)").matches;

export function WorkCarousel({ label, titles, children }: { label: string; titles: string[]; children: ReactNode }) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [announce, setAnnounce] = useState("");

  const offsets = useCallback(() => {
    const el = scroller.current!;
    const items = Array.from(el.children) as HTMLElement[];
    const first = items[0]?.offsetLeft ?? 0;
    return items.map((it) => it.offsetLeft - first);
  }, []);

  // Track position: current card, end reached, progress line.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const narrow = matchMedia("(max-width: 767.98px)");
    let lastW = -1;
    // Cards with the same data-pair (the two Neeo cards) share one height under
    // 768, so their links line up. From 768 up the track stretches all cards.
    const pair = () => {
      const groups = new Map<string, HTMLElement[]>();
      el.querySelectorAll<HTMLElement>("[data-pair]").forEach((c) => {
        c.style.minHeight = "";
        const k = c.dataset.pair as string;
        groups.set(k, [...(groups.get(k) ?? []), c]);
      });
      if (!narrow.matches) return;
      groups.forEach((cards) => {
        const h = Math.max(...cards.map((c) => c.offsetHeight));
        cards.forEach((c) => (c.style.minHeight = `${h}px`));
      });
    };
    const update = () => {
      raf = 0;
      if (el.clientWidth !== lastW) {
        lastW = el.clientWidth;
        pair();
      }
      const max = el.scrollWidth - el.clientWidth;
      const x = el.scrollLeft;
      const offs = offsets();
      let i = 0;
      for (let k = 0; k < offs.length; k++) if (offs[k] <= x + 8) i = k;
      const end = x >= max - 4;
      setIndex(end ? count - 1 : i);
      setAtEnd(end);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.max(0.04, x / max) : 1})`;
      // Under 768 the track takes the height of the card(s) in view, so no gap
      // shows under a shorter card. From 768 up all cards share one height.
      if (narrow.matches) {
        const items = Array.from(el.children) as HTMLElement[];
        let lo = 0;
        for (let k = 0; k < offs.length; k++) if (offs[k] <= x + 1) lo = k;
        const hi = Math.min(items.length - 1, offs[lo] < x - 1 ? lo + 1 : lo);
        const cs = getComputedStyle(el);
        const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
        const h = Math.max(items[lo]?.offsetHeight ?? 0, items[hi]?.offsetHeight ?? 0) + pad;
        el.style.height = `${Math.ceil(h)}px`;
      } else if (el.style.height) {
        el.style.height = "";
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [count, offsets]);

  const goTo = useCallback(
    (i: number, say = true) => {
      const el = scroller.current;
      if (!el) return;
      const to = Math.max(0, Math.min(count - 1, i));
      el.scrollTo({ left: offsets()[to], behavior: motionOff() ? "auto" : "smooth" });
      if (say) setAnnounce(`${to + 1} of ${count}: ${titles[to]}`);
    },
    [count, offsets, titles],
  );

  const onKeyDown = (e: KeyboardEvent) => {
    // Only when the track itself has focus; links inside keep their own keys.
    if (e.target !== e.currentTarget) return;
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 };
    if (e.key in map) {
      e.preventDefault();
      goTo(map[e.key]);
    }
  };

  // Cursor label, desktop with a mouse only.
  useEffect(() => {
    const el = scroller.current;
    const tag = cursor.current;
    if (!el || !tag || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let shown = "";
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || motionOff()) return hide();
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      // The card's main link covers the card, so only its other links hide the label.
      const onLink = (e.target as HTMLElement).closest("a:not(.hp-card-main), button");
      const text = card && !onLink ? card.dataset.cursor! : "";
      if (text !== shown) {
        shown = text;
        tag.textContent = text;
        tag.classList.toggle("is-on", !!text);
      }
      tag.style.translate = `${e.clientX + 16}px ${e.clientY + 16}px`;
    };
    const hide = () => {
      shown = "";
      tag.classList.remove("is-on");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", hide);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", hide);
    };
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="hp-car" data-rv>
      <div
        ref={scroller}
        className="hp-car-track"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {slides.map((s, i) => (
          <div key={i} className="hp-car-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
            {s}
          </div>
        ))}
      </div>
      {/* Under 768 the track takes the height of the card in view (see update()).
          Set it here, while the page is still parsing, so it doesn't shrink when
          this component hydrates on a slow connection and move every section below
          (CLS 0.07-0.14 at 360-390). It runs before anything after it is on screen. */}
      <script dangerouslySetInnerHTML={{ __html: TRACK_HEIGHT_BOOT }} />

      <div className="hp-wrap hp-car-bar">
        <span className="hp-car-progress" aria-hidden="true">
          <span ref={bar} />
        </span>
        <span className="hp-car-count" aria-hidden="true">
          {pad(index + 1)} <span>/ {pad(count)}</span>
        </span>
        <span className="hp-car-btns">
          <button type="button" className="hp-car-btn" aria-label="Previous card" aria-disabled={index === 0} onClick={() => index > 0 && goTo(index - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="hp-car-btn" aria-label="Next card" aria-disabled={atEnd} onClick={() => !atEnd && goTo(index + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </span>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announce}
      </p>
      <span ref={cursor} className="hp-cursor" aria-hidden="true" />
    </div>
  );
}
