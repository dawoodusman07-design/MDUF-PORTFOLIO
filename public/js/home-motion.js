(() => {
  const root = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const saveData = navigator.connection && navigator.connection.saveData;

  function motionDisabled() {
    return prefersReduced.matches || root.getAttribute("data-motion") === "paused";
  }

  // 1. Accessible USD / PKR budget switcher
  const currencyRadios = document.querySelectorAll('input[name="budget-currency"]');
  const budgetSelect = document.getElementById("contact-budget");
  if (currencyRadios.length && budgetSelect) {
    const groups = Array.from(budgetSelect.querySelectorAll("optgroup"));
    const updateCurrency = (currency) => {
      groups.forEach((grp) => {
        const match = grp.label === currency;
        grp.hidden = !match;
        grp.disabled = !match;
      });
      const firstVisible = budgetSelect.querySelector(`optgroup[label="${currency}"] option`);
      if (firstVisible) budgetSelect.value = firstVisible.value;
    };
    currencyRadios.forEach((radio) => {
      radio.addEventListener("change", () => {
        if (radio.checked) updateCurrency(radio.value);
      });
    });
    updateCurrency("USD");
  }

  // 2. Copy email button with 2s "Copied" feedback + screen reader announcement
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-email-text");
  const copyStatus = document.getElementById("copy-email-status");
  if (copyBtn && copyText && copyStatus) {
    copyBtn.addEventListener("click", async () => {
      const email = "dawoodusman07@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      copyText.textContent = "Copied";
      copyStatus.textContent = "Email address copied to clipboard.";
      window.setTimeout(() => {
        copyText.textContent = "Copy email";
        copyStatus.textContent = "";
      }, 2000);
    });
  }

  // 3. Custom cursor label over Selected Work cards (fine pointers only)
  const cursorPill = document.getElementById("cursor-pill");
  const workCards = document.querySelectorAll("[data-cursor-label]");
  if (cursorPill && workCards.length && finePointer.matches) {
    workCards.forEach((card) => {
      card.addEventListener("pointerenter", () => {
        if (motionDisabled()) return;
        cursorPill.textContent = card.getAttribute("data-cursor-label") || "";
        cursorPill.classList.add("is-visible");
      });
      card.addEventListener("pointermove", (ev) => {
        if (motionDisabled()) return;
        cursorPill.style.left = `${ev.clientX}px`;
        cursorPill.style.top = `${ev.clientY - 22}px`;
      });
      card.addEventListener("pointerleave", () => {
        cursorPill.classList.remove("is-visible");
      });
    });
  }

  // 4. Capability card pointer tilt (fine pointers only)
  if (finePointer.matches) {
    document.querySelectorAll("[data-tilt-card]").forEach((card) => {
      card.addEventListener("pointermove", (ev) => {
        if (motionDisabled()) return;
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 5. Deferred GSAP + ScrollTrigger for scroll-driven depth, process line & timeline
  if (!motionDisabled() && !saveData) {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.defer = true;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });

    const initScrollChoreography = async () => {
      try {
        await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js");
        await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js");
        if (!window.gsap || !window.ScrollTrigger || motionDisabled()) return;

        const { gsap, ScrollTrigger } = window;
        gsap.registerPlugin(ScrollTrigger);

        const procLine = document.getElementById("process-line-path");
        if (procLine) {
          const len = procLine.getTotalLength();
          gsap.set(procLine, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(procLine, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: "#process-preview", start: "top 75%", end: "center 55%", scrub: 0.6 }
          });
        }

        gsap.to(".stack-layer--figma", {
          y: -76,
          scrollTrigger: { trigger: "#tools", start: "top 80%", end: "bottom 35%", scrub: 0.6 }
        });
        gsap.to(".stack-layer--phone", {
          y: 44,
          scrollTrigger: { trigger: "#tools", start: "top 80%", end: "bottom 35%", scrub: 0.6 }
        });

        gsap.from(".device-frame", {
          rotateY: 14,
          y: 26,
          opacity: 0.85,
          stagger: 0.12,
          scrollTrigger: { trigger: "#responsive", start: "top 78%", end: "center 52%", scrub: 0.6 }
        });

        const tlFill = document.getElementById("timeline-fill");
        if (tlFill) {
          gsap.fromTo(
            tlFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 65%", scrub: 0.5 }
            }
          );
        }
      } catch (e) {}
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => initScrollChoreography(), { timeout: 1500 });
    } else {
      window.setTimeout(initScrollChoreography, 400);
    }
  }
})();
