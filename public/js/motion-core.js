(() => {
  const root = document.documentElement;
  const motionBtn = document.getElementById("motion-toggle");
  const motionLabel = document.getElementById("motion-toggle-label");
  const ledgerEl = document.getElementById("hero-ledger");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const saveData = navigator.connection && navigator.connection.saveData;
  const STORAGE_KEY = "mduf-motion-paused";

  let isPaused = false;
  try {
    isPaused = window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    isPaused = false;
  }

  function motionOff() {
    return isPaused || prefersReduced.matches || saveData;
  }

  function applyMotionState(paused) {
    isPaused = paused || prefersReduced.matches;
    root.setAttribute("data-motion", isPaused ? "paused" : "active");
    if (motionBtn && motionLabel) {
      motionBtn.setAttribute("aria-pressed", String(paused));
      motionLabel.textContent = paused ? "Resume motion" : "Pause all motion";
    }
    if (isPaused && ledgerEl) ledgerEl.style.transform = "";
  }

  applyMotionState(isPaused);

  if (motionBtn) {
    motionBtn.addEventListener("click", () => {
      const next = !isPaused;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch (e) {}
      applyMotionState(next);
    });
  }

  prefersReduced.addEventListener("change", () => applyMotionState(isPaused));

  // Subtle scroll parallax for Concept D ledger column
  if (ledgerEl) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (motionOff() || ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(24, window.scrollY * 0.08);
          ledgerEl.style.transform = `translateY(${y.toFixed(1)}px)`;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // Alt+G 8pt grid inspector
  window.addEventListener("keydown", (ev) => {
    if (ev.altKey && (ev.key === "g" || ev.key === "G")) {
      ev.preventDefault();
      root.classList.toggle("show-grid");
    }
  });
})();
