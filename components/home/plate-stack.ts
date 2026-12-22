import { getMotion } from "@/lib/motion";

/*
  Scroll stacking for the tool plates (tool-plates.tsx), driven by scroll-vars.tsx.
  The sticking itself is CSS (position: sticky under [data-stack]); this decides
  when it may run and feeds it three numbers:
    --step  how much lower each plate sticks than the one before: the strip of a
            covered plate that stays visible. It holds the icon, the stage name and
            the first row of tool names; home.css keeps everything else below it.
            If those names don't fit in it (larger text), or a plate doesn't fit in
            the viewport, stacking stays off.
    --hold  extra bottom margin that makes all plates let go at the same moment, so
            the stack leaves as one block. The next plate's marker takes the same
            amount off again, so the page's height and positions never change.
    --p     0 to 1 as the next plate covers this one (scales it to 0.96).
  Switching on waits until it moves nothing on screen. Switching off (Pause all
  motion, a smaller window) keeps the plate being read where it is.
*/
const STEP = 72;
const OVERLAP = 28;
const GAP = 8;

export function plateStack(list: HTMLElement) {
  const plates = Array.from(list.querySelectorAll<HTMLElement>("[data-plate]"));
  const marks = Array.from(list.querySelectorAll<HTMLElement>("[data-plate-at]"));
  const room = window.matchMedia("(min-width: 1024px) and (min-height: 760px)");
  const last = plates.length - 1;
  let on = false;
  let step = 0; // 0: stacking is not possible or not wanted
  let first = 0; // where the first plate sticks
  let h: number[] = [];

  const top = (i: number) => first + i * step;

  const measure = () => {
    step = 0;
    const { userPaused, reduced } = getMotion();
    if (!room.matches || userPaused || reduced) return;
    first = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 0) + GAP;
    h = plates.map((p) => p.offsetHeight);
    const fits = h.every((v, i) => first + i * STEP + v + GAP <= window.innerHeight);
    const named = plates.every((p) =>
      [p.querySelector("h4"), ...Array.from(p.querySelectorAll(".hp-plate-tools li:nth-child(-n+2) strong"))].every(
        (el) => !el || el.getBoundingClientRect().bottom - p.getBoundingClientRect().top <= STEP,
      ),
    );
    if (fits && named) step = STEP;
  };

  const write = () => {
    list.style.setProperty("--step", `${step}px`);
    for (let i = 0; i < last; i++) {
      const hold = `${top(last) + h[last] - top(i) - h[i]}px`;
      plates[i].style.setProperty("--hold", hold);
      marks[i + 1].style.setProperty("--hold", hold);
    }
    list.dataset.stack = "on";
    on = true;
  };

  const clear = () => {
    // The plate with the most of itself on screen stays where it is.
    const tops = plates.map((p) => p.getBoundingClientRect().top);
    const end = list.getBoundingClientRect().bottom;
    let front = -1;
    let most = 0;
    tops.forEach((t, i) => {
      const seen = Math.min(window.innerHeight, tops[i + 1] ?? end) - Math.max(first, t);
      if (seen > most) {
        most = seen;
        front = i;
      }
    });
    delete list.dataset.stack;
    list.style.removeProperty("--step");
    for (const el of [...plates, ...marks]) {
      el.style.removeProperty("--hold");
      el.style.removeProperty("--p");
    }
    on = false;
    if (front < 0) return;
    const moved = plates[front].getBoundingClientRect().top - tops[front];
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: "instant" });
  };

  /* On scroll. Reads first, then writes. */
  const update = () => {
    if (!on) {
      if (!step) return;
      const still = marks[0].getBoundingClientRect().top >= first || list.getBoundingClientRect().bottom <= 0;
      if (!still) return;
      write();
    }
    const tops = plates.map((p) => p.getBoundingClientRect().top);
    for (let i = 0; i < last; i++) {
      const start = top(i) + h[i] - OVERLAP;
      const p = Math.min(1, Math.max(0, (start - tops[i + 1]) / Math.max(1, start - top(i + 1)))).toFixed(4);
      if (plates[i].style.getPropertyValue("--p") !== p) plates[i].style.setProperty("--p", p);
    }
  };

  /* After a resize, a text-size change or Pause all motion. */
  const sync = () => {
    const was = `${step} ${h}`;
    measure();
    if (on && !step) clear();
    else if (on && was !== `${step} ${h}`) write();
    update();
  };

  return { sync, update };
}
