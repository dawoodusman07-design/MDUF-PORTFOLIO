// After `next build`: Next writes the React 404 page (app/not-found.tsx) to
// out/404.html, which Cloudflare serves for missing URLs (wrangler.jsonc:
// not_found_handling "404-page"). Remove the extra copies Next also writes, so
// /404/ and /_not-found/ aren't served as pages with status 200.
//
// It also writes out/_headers, which Cloudflare applies to static assets: fonts
// whose file name holds a content hash are cached for a year. One rule per file,
// not a wildcard: a wildcard would also mark the 404 for a missing font as
// immutable. Everything else keeps the default (max-age=0, must-revalidate).
import { existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";

if (!existsSync("out/404.html")) throw new Error("postbuild: out/404.html is missing");
for (const p of ["out/404", "out/_not-found", "out/_not-found.html", "out/_not-found.txt", "out/404.txt"]) rmSync(p, { recursive: true, force: true });
console.log("postbuild: out/404.html is the React 404 page");

const MEDIA = "out/_next/static/media";
const fonts = readdirSync(MEDIA).filter((f) => f.endsWith(".woff2"));
const HASHED = /[.-][\w-]{13}\.woff2$/; // Next's content hash, e.g. .2ysn9gc82zk1v.woff2
if (!fonts.length || !fonts.every((f) => HASHED.test(f))) throw new Error(`postbuild: expected content-hashed fonts in ${MEDIA}, found ${fonts}`);
writeFileSync("out/_headers", fonts.map((f) => `/_next/static/media/${f}\n  Cache-Control: public, max-age=31536000, immutable\n`).join(""));
console.log(`postbuild: out/_headers caches ${fonts.length} hashed fonts for a year`);
