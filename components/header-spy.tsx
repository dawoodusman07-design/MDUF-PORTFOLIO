"use client";

import { useEffect } from "react";

/*
  Header helpers: the header turns solid (blurred navy) after 24px of scroll,
  the pill-nav item for the on-page section in view gets aria-current, and
  keyboard focus moves between the menu button and the open menu (the menu
  comes before the button in the DOM, so Tab would otherwise skip it).
*/
export function HeaderSpy() {
  useEffect(() => {
    const header = document.getElementById("site-header");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header?.classList.toggle("is-solid", scrollY > 24);
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#site-nav a[href^="#"]'));
    const byId = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
    const sections = Array.from(byId.keys())
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => !!s);
    if (!sections.length) return;
    const visible = new Set<string>();
    const update = () => {
      const current = sections.find((s) => visible.has(s.id))?.id;
      links.forEach((a) => {
        const on = a.getAttribute("href") === `#${current}`;
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        update();
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const header = document.getElementById("site-header");
    const toggle = header?.querySelector<HTMLButtonElement>(".nav-toggle");
    if (!header || !toggle) return;
    const menuLinks = () =>
      Array.from(header.querySelectorAll<HTMLAnchorElement>("#site-nav a")).filter((a) => a.offsetParent);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !header.classList.contains("menu-open")) return;
      if (getComputedStyle(toggle).display === "none") return; // 1024+: no menu
      const links = menuLinks();
      if (!links.length) return;
      if (!e.shiftKey && document.activeElement === toggle) {
        e.preventDefault();
        links[0].focus();
      } else if (e.shiftKey && document.activeElement === links[0]) {
        e.preventDefault();
        toggle.focus();
      } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
        // Leave the menu for whatever follows the menu button (the hero buttons).
        const all = Array.from(
          document.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])"),
        ).filter((el) => el.offsetParent || el === toggle);
        const next = all[all.indexOf(toggle) + 1];
        if (next) {
          e.preventDefault();
          next.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
