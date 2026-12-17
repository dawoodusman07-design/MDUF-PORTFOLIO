/* Dawood portfolio · site.js
   Pause all motion, hero portrait tilt, header state, scroll progress, Alt+G grid.
   Everything here is an enhancement: with JavaScript off all content is visible. */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  /* Same key as the React pages (lib/motion.ts), so Pause carries between old and new pages. */
  const KEY = "mduf-motion-paused";

  /* ---------- Pause all motion ---------- */
  const btn = document.getElementById("motion-toggle");
  const label = btn && btn.querySelector(".label");
  let paused = false;
  try { paused = sessionStorage.getItem(KEY) === "1"; } catch (e) {}

  const motionOff = () => paused || reduced.matches;

  function applyMotion() {
    root.setAttribute("data-motion", motionOff() ? "paused" : "active");
    if (btn) {
      btn.setAttribute("aria-pressed", String(paused));
      if (label) label.textContent = paused ? "Play all motion" : "Pause all motion";
    }
    if (motionOff()) resetTilt();
  }

  if (btn) {
    btn.addEventListener("click", () => {
      paused = !paused;
      try { sessionStorage.setItem(KEY, paused ? "1" : "0"); } catch (e) {}
      applyMotion();
    });
  }
  reduced.addEventListener("change", applyMotion);

  /* ---------- Hero portrait: soft 3D tilt toward the pointer (fine pointers only) ---------- */
  const hero = document.getElementById("top");
  const stage = document.getElementById("hero-stage");
  const tilt = document.getElementById("hero-tilt");
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

  function render() {
    if (!tilt) return;
    tilt.style.transform = `rotateX(${(-cy * 6).toFixed(2)}deg) rotateY(${(cx * 8).toFixed(2)}deg)`;
    stage.style.setProperty("--px", cx.toFixed(3));
    stage.style.setProperty("--py", cy.toFixed(3));
  }
  function loop() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    render();
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(loop) : 0;
  }
  function resetTilt() {
    cancelAnimationFrame(raf);
    raf = 0; tx = ty = cx = cy = 0;
    if (tilt) { tilt.style.transform = ""; stage.style.removeProperty("--px"); stage.style.removeProperty("--py"); }
  }
  const clamp = (n) => Math.max(-1, Math.min(1, n));

  if (hero && stage && tilt) {
    hero.addEventListener("pointermove", (e) => {
      if (motionOff() || e.pointerType !== "mouse" || !finePointer.matches) return;
      const r = stage.getBoundingClientRect();
      tx = clamp((e.clientX - r.left - r.width / 2) / r.width);
      ty = clamp((e.clientY - r.top - r.height / 2) / r.height);
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener("pointerleave", () => {
      tx = ty = 0;
      if (!motionOff() && !raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------- Header shadow and scroll progress ---------- */
  const header = document.getElementById("site-header");
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      const max = document.documentElement.scrollHeight - innerHeight;
      root.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : "0");
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu: button with aria-expanded, Esc closes and returns focus ---------- */
  const navToggle = header && header.querySelector(".nav-toggle");
  const nav = navToggle && document.getElementById(navToggle.getAttribute("aria-controls"));
  if (navToggle && nav) {
    header.classList.add("has-menu");
    const isOpen = () => navToggle.getAttribute("aria-expanded") === "true";
    const setOpen = (open, refocus) => {
      header.classList.toggle("menu-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      if (!open && refocus) navToggle.focus();
    };
    navToggle.addEventListener("click", () => setOpen(!isOpen()));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) setOpen(false, true); });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (e) => { if (isOpen() && !header.contains(e.target)) setOpen(false); });
    matchMedia("(min-width: 768px)").addEventListener("change", () => setOpen(false));
  }

  /* ---------- Alt+G: 8 pt grid overlay ---------- */
  addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "g" || e.key === "G")) {
      e.preventDefault();
      root.classList.toggle("show-grid");
    }
  });

  applyMotion();
})();
