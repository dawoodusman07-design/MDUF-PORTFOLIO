// The only server code in the site. Static assets answer every request except
// the Google Search Console file below (assets.run_worker_first in wrangler.jsonc).
// Workers' default HTML handling redirects "/name.html" to "/name" (307), and
// Google's HTML-file verification wants a 200 at the exact path, so serve the
// same file from its extensionless address with a 200.
const GOOGLE_FILE = "/google8cff7d4273918673.html";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === GOOGLE_FILE) {
      const res = await env.ASSETS.fetch(new URL(GOOGLE_FILE.slice(0, -5), url));
      return new Response(res.body, { status: res.status, headers: res.headers });
    }
    return env.ASSETS.fetch(request);
  },
};
