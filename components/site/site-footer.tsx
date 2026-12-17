import { MonogramMark } from "./monogram-mark";
import { FooterMotionToggle } from "./motion-toggle";
import "./site-footer.css";

const LINKS = [
  { label: "Work", href: "/work/" },
  { label: "Process", href: "/process/" },
  { label: "Motion", href: "/motion/" },
  { label: "CV", href: "/cv/" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/*
  Shared footer: MD / UF mark, main links, Pause all motion, the experience note
  and copyright. `home`: on "/" the FAQ and Contact links are "#faq"; elsewhere "/#faq".
*/
export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="hp-footer on-navy">
      <div className="hp-wrap hp-footer-inner">
        <div className="hp-footer-top">
          <p className="hp-footer-brand">
            <MonogramMark className="hp-footer-mark" />
            <span>Muhammad Dawood Usman Farooq</span>
          </p>
          <nav aria-label="Footer">
            <ul className="hp-footer-links" role="list">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href.startsWith("#") && !home ? `/${l.href}` : l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <FooterMotionToggle />
        </div>
        <div className="hp-footer-bottom">
          <p>
            The marketplace products on this site belong to the Alfred Holdings group. They are shown as experience, not as client projects.
          </p>
          <p>© 2026 Muhammad Dawood Usman Farooq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
