"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { HeaderSpy } from "./header-spy";
import { MotionToggle } from "./motion-toggle";
import "./site-header.css";

/*
  Shared site header (Stage 3.2), used by every React page through SiteShell.
  It took over what public/js/site.js did on "/": scroll state and progress
  bar, the mobile menu (Esc closes and returns focus, outside click closes) and
  "Pause all motion" (lib/motion.ts). header-spy.tsx adds the solid background,
  aria-current and menu focus order. Old static pages still use site.js.

  `home`: on "/" the section links are "#about"; on other pages "/#about".
  `current`: the page this header sits on, marked with aria-current="page".
*/

const NAV = [
  { href: "#services", label: "Capabilities" },
  { href: "/work/", label: "Work" },
  { href: "/process/", label: "Process" },
  { href: "#about", label: "About" },
  { href: "/cv/", label: "CV" },
  { href: "#contact", label: "Contact" },
];

type Props = { home?: boolean; current?: string };

const WA = "https://wa.me/923218876265";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 1a7 7 0 0 0-6.06 10.5L1 15l3.6-.93A7 7 0 1 0 8 1Zm0 12.7a5.7 5.7 0 0 1-2.9-.8l-.2-.12-2.13.55.57-2.07-.14-.21A5.7 5.7 0 1 1 8 13.7Zm3.13-4.27c-.17-.09-1.02-.5-1.18-.56-.16-.06-.27-.09-.39.09-.11.17-.44.56-.54.67-.1.11-.2.13-.37.04a4.66 4.66 0 0 1-2.33-2.04c-.18-.3.18-.28.5-.93.06-.11.03-.21-.01-.3l-.53-1.28c-.14-.34-.28-.29-.39-.3h-.33a.64.64 0 0 0-.46.21 1.94 1.94 0 0 0-.6 1.44 3.36 3.36 0 0 0 .71 1.79 7.7 7.7 0 0 0 2.95 2.6c1.1.47 1.53.51 2.08.43.34-.05 1.02-.42 1.17-.82.14-.4.14-.75.1-.82-.05-.08-.16-.12-.34-.21Z"
      />
    </svg>
  );
}

function Monogram() {
  return (
    <svg className="brand-monogram" viewBox="0 0 256 256" width="36" height="36" aria-hidden="true" focusable="false">
      <rect width="256" height="256" rx="52" fill="#0C0E1A" stroke="rgba(255,255,255,.22)" strokeWidth="6" />
      <g transform="translate(28,10)">
        <rect x="34" y="20" width="132" height="196" rx="1.5" fill="none" stroke="#fff" strokeWidth="4" />
        {/* MD sits between the same side margins as the divider below (x 56 to 144);
            textLength holds that width even where Georgia falls back to another serif. */}
        <text x="100" y="100" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="49" fontWeight="700" textLength="88" lengthAdjust="spacingAndGlyphs">MD</text>
        <line x1="56" y1="120" x2="92" y2="120" stroke="#fff" strokeWidth="3" />
        <line x1="108" y1="120" x2="144" y2="120" stroke="#fff" strokeWidth="3" />
        <polygon points="100,113 107,120 100,127 93,120" fill="#C8A24C" />
        <text x="76" y="190" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">U</text>
        <text x="124" y="190" textAnchor="middle" fill="#fff" fontFamily="Georgia, serif" fontSize="40" fontWeight="700">F</text>
      </g>
    </svg>
  );
}

export function SiteHeader({ home = false, current }: Props) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false); // > 8px: shadow
  const [solid, setSolid] = useState(false); // > 24px: blurred navy background
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Scroll shadow, solid background and the progress bar (--progress on <html>), one rAF per frame at most.
  useEffect(() => {
    setReady(true);
    const root = document.documentElement;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        setScrolled(y > 8);
        setSolid(y > 24);
        const max = root.scrollHeight - innerHeight;
        root.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : "0");
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Menu: Esc closes and returns focus to the button; a click outside closes; it closes at 1024+.
  useEffect(() => {
    if (!open) return;
    // Lock page scroll while the menu is open (the menu exists below 1024 only).
    const lock = !matchMedia("(min-width: 1024px)").matches;
    if (lock) document.documentElement.classList.add("menu-lock");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const mq = matchMedia("(min-width: 1024px)");
    const onMq = () => setOpen(false);
    addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.classList.remove("menu-lock");
      removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const cls = ["site-header", "site-header--orbit", !home && "site-header--page", ready && "has-menu", open && "menu-open", scrolled && "is-scrolled", solid && "is-solid"].filter(Boolean).join(" ");
  const href = (h: string) => (h.startsWith("#") && !home ? `/${h}` : h);

  return (
    <header className={cls} id="site-header" ref={headerRef}>
      <div className="container header-inner">
        <a className="brand-link" href="/">
          <Monogram />
          <span>
            Dawood<span className="brand-dot">.</span>
            <span className="sr-only"> Home</span>
          </span>
        </a>

        <nav className="site-nav" id="site-nav" aria-label="Primary">
          <ul className="nav-links" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={href(n.href)} aria-current={current === n.href ? "page" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="nav-wa">
              <a href={WA} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp<span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <a className="hdr-icon hdr-wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in new tab)">
            <WhatsAppIcon />
            <span className="hdr-tip" aria-hidden="true">WhatsApp</span>
          </a>
          <MotionToggle />
          <button
            ref={toggleRef}
            className="hdr-icon nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <Menu className="i-menu" aria-hidden="true" />
            <X className="i-close" aria-hidden="true" />
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <HeaderSpy />
    </header>
  );
}
