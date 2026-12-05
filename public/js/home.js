/* Dawood portfolio · home.js
   Home page enhancements. Everything is readable without this file.
   - Reveals: [data-reveal] fade up once, when motion is on.
   - Scroll scenes: [data-scene] get --p from 0 to 1 as they cross the screen (scrubbed, reversible).
     With Pause, reduced motion, Save-Data or low memory, --p is removed and CSS shows the final frame (--p: 1).
   - Capability card tilt and glare, cursor label over work cards (fine pointers only).
   - Marquee pause button, copy email, contact form (Web3Forms) with inline success and error states. */
(() => {
  const root = document.documentElement;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const conn = navigator.connection || {};
  const lowPower = !!conn.saveData || (navigator.deviceMemory && navigator.deviceMemory < 4);
  const motionOn = () => root.getAttribute("data-motion") === "active";
  const scenesOn = () => motionOn() && !lowPower;

  /* ---------- Process intro: split into words (accessible text unchanged) ---------- */
  document.querySelectorAll("[data-words]").forEach((el) => {
    const text = el.textContent.trim(), words = text.split(/\s+/);
    const sr = document.createElement("span"); sr.className = "sr-only"; sr.textContent = text;
    const vis = document.createElement("span"); vis.setAttribute("aria-hidden", "true");
    words.forEach((w, i) => {
      const s = document.createElement("span"); s.className = "w"; s.textContent = w;
      s.style.setProperty("--wi", (i / words.length).toFixed(3));
      vis.append(s, i < words.length - 1 ? " " : "");
    });
    el.replaceChildren(sr, vis);
  });

  /* ---------- Reveals ---------- */
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-in"));

  /* ---------- Scroll scenes ---------- */
  const scenes = [...document.querySelectorAll("[data-scene]")];
  let ticking = false;
  function updateScenes() {
    ticking = false;
    if (!scenesOn()) return;
    const vh = innerHeight;
    for (const el of scenes) {
      const r = el.getBoundingClientRect();
      // 0 when the top reaches 85% of the screen, 1 when the bottom reaches 55% (or 1.1 screens later for tall scenes)
      const start = vh * 0.85, span = Math.min(r.height + vh * 0.3, vh * 1.1);
      const p = Math.min(1, Math.max(0, (start - r.top) / span));
      el.style.setProperty("--p", p.toFixed(3));
    }
  }
  const requestScenes = () => { if (!ticking) { ticking = true; requestAnimationFrame(updateScenes); } };
  function resetScenes() { scenes.forEach((el) => el.style.removeProperty("--p")); }
  addEventListener("scroll", requestScenes, { passive: true });
  addEventListener("resize", requestScenes);

  /* ---------- Capability card tilt and glare ---------- */
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (!motionOn() || e.pointerType !== "mouse" || !finePointer.matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
      card.style.setProperty("--gx", (x * 60).toFixed(1));
      card.style.setProperty("--gy", (y * 60).toFixed(1));
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; card.classList.remove("is-tilting"); });
  });

  /* ---------- Cursor label over work cards ---------- */
  const label = document.querySelector("[data-cursor-label]");
  if (label) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, active = null;
    const step = () => {
      cx += (tx - cx) * 0.25; cy += (ty - cy) * 0.25;
      label.style.setProperty("--cx", `${cx.toFixed(1)}px`);
      label.style.setProperty("--cy", `${cy.toFixed(1)}px`);
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    document.querySelectorAll("[data-cursor]").forEach((card) => {
      card.addEventListener("pointerenter", (e) => {
        if (!motionOn() || e.pointerType !== "mouse" || !finePointer.matches) return;
        active = card; label.textContent = card.dataset.cursor;
        tx = cx = e.clientX + 16; ty = cy = e.clientY + 16; step();
        label.classList.add("is-on");
      });
      card.addEventListener("pointermove", (e) => {
        if (active !== card) return;
        // Hide the label over links and buttons, so it never covers what is being clicked
        label.classList.toggle("is-on", !e.target.closest("a:not(.card-link), button"));
        tx = e.clientX + 16; ty = e.clientY + 16;
        if (!raf) raf = requestAnimationFrame(step);
      });
      card.addEventListener("pointerleave", () => { if (active === card) { active = null; label.classList.remove("is-on"); } });
    });
  }

  /* ---------- Marquee pause button ---------- */
  document.querySelectorAll("[data-marquee-toggle]").forEach((btn) => {
    const band = btn.closest(".marquee-band"), text = btn.querySelector(".sr-only");
    btn.addEventListener("click", () => {
      const paused = band.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", String(paused));
      text.textContent = paused ? "Play the moving lists" : "Pause the moving lists";
    });
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const lbl = btn.querySelector("[data-copy-label]"), status = btn.parentElement.querySelector("[data-copy-status]");
    const original = lbl.textContent; let timer = 0;
    btn.addEventListener("click", async () => {
      const address = btn.dataset.copyEmail;
      try { await navigator.clipboard.writeText(address); }
      catch (e) {
        const t = document.createElement("textarea"); t.value = address; t.setAttribute("readonly", "");
        t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); } catch (e2) {} t.remove();
      }
      lbl.textContent = "Copied"; btn.classList.add("is-copied");
      if (status) status.textContent = "Email address copied";
      clearTimeout(timer);
      timer = setTimeout(() => { lbl.textContent = original; btn.classList.remove("is-copied"); if (status) status.textContent = ""; }, 2000);
    });
  });

  /* ---------- Contact form ---------- */
  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const status = form.querySelector("[data-form-status]");
    const submit = form.querySelector('button[type="submit"]');
    const say = (msg, kind) => { status.textContent = msg; status.className = "form-status" + (kind ? " is-" + kind : ""); };
    const failMsg = "Sorry, your message didn't send. Please email me at dawoodusman07@gmail.com or message me on WhatsApp.";
    form.addEventListener("submit", async (e) => {
      // Let the browser show its own messages for empty or invalid fields
      let firstBad = null;
      form.querySelectorAll("input, select, textarea").forEach((f) => {
        if (f.type === "hidden" || f.name === "botcheck") return;
        const bad = !f.checkValidity(); f.setAttribute("aria-invalid", String(bad));
        if (bad && !firstBad) firstBad = f;
      });
      e.preventDefault();
      if (firstBad) { firstBad.reportValidity(); firstBad.focus(); return; }
      const key = form.querySelector('[name="access_key"]').value;
      if (!key || key.startsWith("[TODO")) { say(failMsg, "error"); return; }
      submit.disabled = true; say("Sending…");
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) { form.reset(); form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid")); say("Thanks, your message has been sent. I'll reply by email.", "ok"); }
        else say(failMsg, "error");
      } catch (err) { say(failMsg, "error"); }
      submit.disabled = false;
    });
  }

  /* ---------- React to Pause and reduced motion (site.js sets data-motion) ---------- */
  function onMotionChange() {
    if (scenesOn()) requestScenes(); else resetScenes();
    if (!motionOn()) { label && label.classList.remove("is-on"); document.querySelectorAll("[data-tilt]").forEach((c) => { c.style.transform = ""; c.classList.remove("is-tilting"); }); }
  }
  new MutationObserver(onMotionChange).observe(root, { attributes: true, attributeFilter: ["data-motion"] });
  onMotionChange();
})();
