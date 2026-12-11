// Sets the site's own address in every page, the sitemap, robots.txt and llms.txt.
// The address lives in SITE_URL below; change it there, then run:
//   node scripts/set-site-url.mjs
// It replaces whatever address the files hold now (recorded in scripts/.site-url) with SITE_URL.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = "https://dawood-portfolio.dawoodusman07.workers.dev"; // workers.dev for now; change when a custom domain is added

const root = new URL("../public/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const stateFile = new URL("./.site-url", import.meta.url);
const current = existsSync(stateFile) ? readFileSync(stateFile, "utf8").trim() : "https://dawood-portfolio.dawoodusman07.workers.dev";
const next = SITE_URL.replace(/\/$/, "");
if (current === next) { console.log("Already set to", next); process.exit(0); }

const exts = /\.(html|xml|txt)$/;
let files = 0, hits = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!exts.test(name) || name === "brand-guidelines.html") continue;
    const s = readFileSync(p, "utf8");
    const n = s.split(current).length - 1;
    if (n) { writeFileSync(p, s.split(current).join(next)); files++; hits += n; }
  }
})(root);
writeFileSync(stateFile, next + "\n");
console.log(`Replaced ${hits} occurrences in ${files} files: ${current} -> ${next}`);
