import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

// "Ask about my work" switch: one setting, vars.ASSISTANT_ENABLED in
// wrangler.jsonc, read here at build time so the site and the Worker always
// agree. Only the exact value "true" turns the chat UI on.
const wrangler = readFileSync(new URL("./wrangler.jsonc", import.meta.url), "utf8");
const assistantEnabled = /"ASSISTANT_ENABLED"\s*:\s*"true"/.test(wrangler) ? "true" : "false";

// Static export: `next build` writes one real HTML file per URL into out/,
// which Cloudflare Workers static assets serves (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  env: { NEXT_PUBLIC_ASSISTANT_ENABLED: assistantEnabled },
};

export default nextConfig;
