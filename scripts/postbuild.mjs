// After `next build`: Next writes the React 404 page (app/not-found.tsx) to
// out/404.html, which Cloudflare serves for missing URLs (wrangler.jsonc:
// not_found_handling "404-page"). Remove the extra copies Next also writes, so
// /404/ and /_not-found/ aren't served as pages with status 200.
import { existsSync, rmSync } from "node:fs";

if (!existsSync("out/404.html")) throw new Error("postbuild: out/404.html is missing");
for (const p of ["out/404", "out/_not-found", "out/_not-found.html", "out/_not-found.txt", "out/404.txt"]) rmSync(p, { recursive: true, force: true });
console.log("postbuild: out/404.html is the React 404 page");
