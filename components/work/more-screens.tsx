"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { Screen, ScreenSet } from "./screens-data";
import "./more-screens.css";

const SIZE = {
  desktop: {
    widths: [400, 800],
    dialogWidths: [400, 800, 1600], // 1600 is requested only by the dialog
    width: 1600,
    height: 1000,
    thumb: "(min-width: 768px) 320px, 256px",
    // The stage is the window less the dialog's padding and its two button rows (see .ms-dialog); 1.6 is the image's ratio.
    full: "(min-width: 768px) min(1600px, 100vw - 64px, (100vh - 168px) * 1.6), calc(100vw - 32px)",
  },
  mobile: { widths: [130, 260, 520], dialogWidths: [130, 260, 520], width: 390, height: 844, thumb: "128px", full: "390px" },
} as const;

function Shot({ s, full = false }: { s: Screen; full?: boolean }) {
  const z = SIZE[s.kind];
  const set = (ext: string) => (full ? z.dialogWidths : z.widths).map((w) => `${s.base}-${w}.${ext} ${w}w`).join(", ");
  const sizes = full ? z.full : z.thumb;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img
        src={`${s.base}-${z.widths[0]}.webp`}
        srcSet={set("webp")}
        sizes={sizes}
        width={z.width}
        height={z.height}
        alt={s.alt}
        loading={full ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

/*
  "More screens" under a product card on /work/: a row of thumbnails that scrolls
  sideways, and one modal <dialog> to enlarge them. showModal() makes the page
  behind inert and gives Esc; Tab is wrapped inside the dialog, Left and Right move
  between this product's screens, and focus goes back to the thumbnail that opened it.
*/
export function MoreScreens({ id, set }: { id: string; set: ScreenSet }) {
  const { product, screens } = set;
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [at, setAt] = useState<number | null>(null);
  const open = at !== null;

  useEffect(() => {
    const d = dialog.current;
    if (!open || !d) return;
    // Lock page scroll without moving the page: keep the scrollbar's width as padding.
    const root = document.documentElement;
    const bar = innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (bar > 0) root.style.paddingRight = `${bar}px`;
    d.showModal();
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, [open]);

  const move = (step: number) => setAt((i) => (i === null ? i : (i + step + screens.length) % screens.length));

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    } else if (e.key === "Tab") {
      const f = e.currentTarget.querySelectorAll<HTMLElement>("button");
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? f[f.length - 1] : f[0]).focus();
      }
    }
  };

  const onClose = () => {
    setAt(null);
    opener.current?.focus({ preventScroll: true });
  };

  return (
    <section className="ms" aria-labelledby={`ms-${id}`}>
      <h3 className="ms-title" id={`ms-${id}`}>
        More screens<span className="sr-only">: {product}</span>
      </h3>
      <ul className="ms-row" role="list">
        {screens.map((s, i) => (
          <li key={s.base}>
            <figure className={`ms-fig ms-fig--${s.kind}`}>
              <button
                type="button"
                className="ms-thumb"
                aria-haspopup="dialog"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setAt(i);
                }}
              >
                <Shot s={s} />
                <span className="ms-zoom" aria-hidden="true">
                  <Maximize2 />
                </span>
              </button>
              <figcaption className="ms-cap">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="ms-dialog on-navy"
        aria-label={`${product} screens`}
        onKeyDown={onKeyDown}
        onClose={onClose}
        onClick={(e) => {
          // A click beside the screen closes, like a click on a backdrop.
          if (!(e.target as Element).closest("button, img, p")) dialog.current?.close();
        }}
      >
        {at !== null && (
          <>
            <div className="ms-top">
              <p className="ms-now" aria-live="polite">
                {screens[at].caption}
                {screens[at].kind === "mobile" && <span className="sr-only">, mobile layout</span>}
              </p>
              <button type="button" className="ms-btn" onClick={() => dialog.current?.close()} aria-label="Close">
                <X aria-hidden="true" />
              </button>
            </div>
            <div className="ms-stage" key={at}>
              <Shot s={screens[at]} full />
            </div>
            <div className="ms-nav">
              <button type="button" className="ms-btn" onClick={() => move(-1)} aria-label="Previous screen">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="ms-btn" onClick={() => move(1)} aria-label="Next screen">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
