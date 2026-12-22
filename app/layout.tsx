import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { caveat } from "./fonts";
import { MOTION_BOOT } from "@/lib/motion";
import "./globals.css";

/* The font is embedded in the CSS, but browsers decode it (15-35ms) only once text needs it. Asking for it here,
   as soon as the CSS is in, has it ready for the first paint, so no line re-wraps. */
const FONT_BOOT = `document.fonts&&document.fonts.load('400 1em "Plus Jakarta Sans"').catch(function(){});`;

const SITE = "https://dawood-portfolio.dawoodusman07.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  authors: [{ name: "Muhammad Dawood Usman Farooq" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: { google: "DFJg4BDMcgHb7t5OW8Ui_6DIPEZBZZqxuctuaMPSAt0" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060E1A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={caveat.variable} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: html.js (CSS can tell JS is available) and
            data-motion from "Pause all motion" / reduced motion (lib/motion.ts), so paused motion never flashes. */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT + FONT_BOOT }} />
      </head>
      <body>
        {children}

        {/* Google tag (GA4). The queue starts at once; gtag.js itself loads on the
            first scroll, tap, click or key press, so it stays off the critical path
            (Step 2.5, mobile Lighthouse). The queued page_view is sent when it loads. */}
        <Script id="gtag-init" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-NKSBVFQJKS');(function(){var ev=['scroll','pointerdown','keydown','touchstart'],done=false;function load(){if(done)return;done=true;ev.forEach(function(e){removeEventListener(e,load,true)});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-NKSBVFQJKS';document.head.appendChild(s);}ev.forEach(function(e){addEventListener(e,load,{capture:true,passive:true,once:true})});})();`}
        </Script>

        {/* Microsoft Clarity (form inputs carry data-clarity-mask). Don't give this
            script the id "clarity": it would create window.clarity and break the loader. */}
        <Script id="ms-clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zpuc56m7fd");`}
        </Script>
      </body>
    </html>
  );
}
