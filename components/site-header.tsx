import { Menu, X } from "lucide-react";
import { HeaderSpy } from "./header-spy";
import "./site-header.css";

/*
  Home page header (Orbit hero stage). Rebuilt in React with the same ids and
  classes public/js/site.js drives: #site-header (scroll shadow, progress bar),
  .nav-toggle + #site-nav (mobile menu, Esc closes) and #motion-toggle
  ("Pause all motion": site.js sets aria-pressed and the .label text).
  Other pages keep their own static header.
*/

const NAV = [
  { href: "#services", label: "Capabilities" },
  { href: "/work/", label: "Work" },
  { href: "/process/", label: "Process" },
  { href: "#about", label: "About" },
  { href: "/cv/", label: "CV" },
  { href: "#contact", label: "Contact" },
];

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

export function SiteHeader() {
  return (
    <header className="site-header site-header--orbit" id="site-header">
      <div className="container header-inner">
        <a className="brand-link" href="/">
          <Monogram />
          <span>
            Dawood<span className="brand-dot">.</span>
            <span className="sr-only"> Home</span>
          </span>
        </a>

        <nav className="site-nav" id="site-nav" aria-label="Primary">
          <ul className="nav-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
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
          {/* Accessible name comes from .label, which site.js switches to "Resume motion" when paused. */}
          <button className="hdr-icon motion-toggle" id="motion-toggle" type="button" aria-pressed="false">
            <svg className="i-pause" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor" />
            </svg>
            <svg className="i-play" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M4.5 2.8v10.4a.8.8 0 0 0 1.2.7l8.3-5.2a.8.8 0 0 0 0-1.4L5.7 2.1a.8.8 0 0 0-1.2.7Z" fill="currentColor" />
            </svg>
            <span className="label hdr-tip">Pause all motion</span>
          </button>
          <button className="hdr-icon nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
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
