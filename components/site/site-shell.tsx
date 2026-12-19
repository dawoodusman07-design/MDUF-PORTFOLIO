import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { GridInspector } from "./grid-inspector";
import { AssistantLoader } from "./assistant-loader";

/*
  The shared page frame for every React page (Stage 3.2): skip link, header,
  <main id="main">, footer and the Alt+G grid. It replaces public/js/site.js on
  React pages. Pause all motion: lib/motion.ts (state on <html data-motion>, set
  before first paint by app/layout.tsx).

  home     the home page ("#about" links instead of "/#about")
  current  the header link to mark as the current page, e.g. "/work/"

  "Ask about my work" (stage 3.11) is mounted here once, so it is on every page;
  AssistantLoader loads it after the page has loaded and the browser is idle.
*/
export function SiteShell({ children, home = false, current }: { children: React.ReactNode; home?: boolean; current?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader home={home} current={current} />
      <main id="main">{children}</main>
      <div className="hp-stage--foot">
        <SiteFooter home={home} />
      </div>
      <GridInspector />
      <AssistantLoader />
    </>
  );
}
