import type { NextConfig } from "next";

// Static export: `next build` writes one real HTML file per URL into out/,
// which Cloudflare Workers static assets serves (see wrangler.jsonc).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
