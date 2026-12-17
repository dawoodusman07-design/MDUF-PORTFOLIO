// After `next build`: keep the hand-written 404 page (public/404.html) as the
// one Cloudflare serves for missing URLs (wrangler.jsonc: not_found_handling
// "404-page"). Next writes its own 404 into out/; replace it until the 404
// page is rebuilt in React.
import { copyFileSync, rmSync } from "node:fs";

copyFileSync("public/404.html", "out/404.html");
for (const p of ["out/404", "out/_not-found"]) rmSync(p, { recursive: true, force: true });
console.log("postbuild: restored public/404.html as out/404.html");
