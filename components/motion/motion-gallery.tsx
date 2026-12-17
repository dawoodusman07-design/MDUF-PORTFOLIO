"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { SHOWN } from "./motion-data";
import { useMotion } from "@/components/site/use-motion";

/*
  /motion/ circular gallery (approved plan, design-review/3.3-motion-plan.md).
  Technique taken from the 21st.dev "circular-gallery" (reference only, no code
  copied): cards on a CSS 3D ring, rotated by one angle.

  - The angle = this section's own scroll progress (sticky, about 200vh) plus a
    slow drift while the section is in view, plus any turn asked for with the
    arrow keys or the Previous / Next buttons. One rAF loop writes it to a CSS
    variable through a ref: no React state per frame. The loop runs only while
    the section is in view.
  - Pause all motion: no drift and no scroll rotation; the section loses its
    extra height and the ring stays still. Turning by key or button is instant.
  - Below 768 px or with prefers-reduced-motion the gallery is not shown (CSS);
    the plain project grid below it lists the same work.
  - Each card is a real link. Focusing one turns it to the front; Left and Right
    move between cards. Back faces are plain, so text is never mirrored.
*/
const STEP = 360 / SHOWN.length;
const DRIFT = 4; // degrees per second while in view

export function MotionGallery() {
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const extra = useRef({ now: 0, target: 0 }); // degrees from keys / buttons / focus
  const { userPaused, reduced } = useMotion();
  const still = userPaused || reduced;
  const stillRef = useRef(still);
  stillRef.current = still;

  // Angle that brings card i to the front, given the current scroll + drift part.
  const base = useRef(0);
  const restart = useRef<() => void>(() => {});
  const face = (i: number) => {
    const want = -i * STEP;
    const cur = base.current + extra.current.target;
    let d = (want - cur) % 360;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    extra.current.target += d;
    if (stillRef.current) extra.current.now = extra.current.target;
    paint();
  };

  const paint = () => {
    const a = base.current + extra.current.now;
    ring.current?.style.setProperty("--a", `${a.toFixed(2)}deg`);
  };

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const mq = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let raf = 0;
    let inView = false;
    let drift = 0;
    let scrollAngle = 0;
    let last = 0;

    const frame = (t: number) => {
      raf = 0;
      if (!inView || !mq.matches || stillRef.current) return; // paused: key turns repaint directly
      const dt = last ? Math.min(t - last, 64) / 1000 : 0;
      last = t;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      scrollAngle = -p * STEP * (SHOWN.length - 1);
      drift -= DRIFT * dt;
      base.current = scrollAngle + drift;
      const e = extra.current;
      e.now += (e.target - e.now) * Math.min(1, dt * 8);
      paint();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
    });
    io.observe(el);
    const onMq = () => inView && start();
    mq.addEventListener("change", onMq);
    restart.current = () => inView && start();
    return () => {
      io.disconnect();
      mq.removeEventListener("change", onMq);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Pause: freeze where it is (the loop stops; key and button turns repaint at once). Resume restarts the loop.
  useEffect(() => {
    if (still) {
      extra.current.now = extra.current.target;
      paint();
    } else restart.current();
  }, [still]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const i = links.current.findIndex((a) => a === document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + SHOWN.length) % SHOWN.length;
    links.current[next]?.focus({ preventScroll: true });
  };

  const turn = (dir: 1 | -1) => {
    extra.current.target -= dir * STEP;
    if (stillRef.current) extra.current.now = extra.current.target;
    paint();
  };

  const R = 0.5 / Math.tan(Math.PI / SHOWN.length) + 0.4; // ring radius as a multiple of card width

  return (
    <section ref={section} className="mg" aria-labelledby="mg-heading">
      <div className="mg-sticky">
        <div className="hp-wrap mg-bar">
          <h2 id="mg-heading" className="mg-heading">
            Selected motion work
          </h2>
          <p className="mg-hint">Scroll to turn the ring, or use the arrow keys on a card.</p>
          <div className="mg-btns">
            <button type="button" className="hp-car-btn" onClick={() => turn(-1)} aria-label="Previous project">
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="hp-car-btn" onClick={() => turn(1)} aria-label="Next project">
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="mg-scene">
          <div ref={ring} className="mg-ring" style={{ "--r": R } as React.CSSProperties} onKeyDown={onKey}>
            {SHOWN.map((m, i) => (
              <div key={m.id} className="mg-slot" style={{ "--i": i, "--step": `${STEP}deg` } as React.CSSProperties}>
                <a
                  ref={(a) => {
                    links.current[i] = a;
                  }}
                  className="mg-card"
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onFocus={() => face(i)}
                >
                  <span className="mg-art" aria-hidden="true">
                    <span className="mg-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mg-play">
                      <Play />
                    </span>
                  </span>
                  <span className="mg-meta">
                    <span className="mg-label">{m.label}</span>
                    <span className="mg-title">{m.title}</span>
                    <span className="mg-body">{m.body}</span>
                    <span className="mg-cta">Watch on YouTube</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
                <span className="mg-back" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
