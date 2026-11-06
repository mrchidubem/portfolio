// Every page of the site is a static file. The one thing that isn't is /status, the live row on the first screen:
// it asks Ajo and The World Book whether they're up, through Cloudflare's own links between workers.
// A visitor can't make it ask more than once a minute per copy of this worker.
const FRESH_MS = 60_000;
let last = { at: 0, body: "" };

const answers = async (ask) => {
  try {
    return (await ask()).ok;
  } catch {
    return false;
  }
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== "/status") return env.ASSETS.fetch(request);

    if (Date.now() - last.at > FRESH_MS) {
      const signal = AbortSignal.timeout(5000);
      const [ajo, book] = await Promise.all([
        answers(() => env.AJO.fetch("https://ajo/health/ready", { signal })),
        answers(() => env.BOOK.fetch("https://worldbook/", { signal })),
      ]);
      last = { at: Date.now(), body: JSON.stringify({ ajo, book, at: new Date().toISOString() }) };
    }
    return new Response(last.body, {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=60", "x-content-type-options": "nosniff" },
    });
  },
};
