/* Dawood portfolio · pages.js
   Small inner-page helpers. Content and links work without this file.
   - /process/: marks the phase you are reading in the phase index (aria-current="step").
   - /cv/: the Print / Save as PDF button. */
(() => {
  /* ---------- Process phase index ---------- */
  const links = [...document.querySelectorAll('.phase-index a[href^="#"]')];
  const blocks = [...document.querySelectorAll("[data-phase]")];
  if (links.length && blocks.length && "IntersectionObserver" in window) {
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const visible = new Map();
    const mark = (id) => links.forEach((a) => { if (a === byId.get(id)) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      // The first phase (in page order) that is on screen is the current one
      const current = blocks.find((b) => (visible.get(b.id) || 0) > 0);
      if (current) mark(current.id);
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.01] });
    blocks.forEach((b) => io.observe(b));
    mark(blocks[0].id);
  }

  /* ---------- Print ---------- */
  document.querySelectorAll("[data-print]").forEach((b) => b.addEventListener("click", () => window.print()));
})();
