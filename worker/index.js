// Every page of the site is a static file. The one thing that isn't is /status, the live row on the first screen:
// it asks Ajo, The World Book and Enuona whether they're up, through Cloudflare's own links between workers,
// and Beacon (on its own account) at its public address.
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

// Beacon's demo status page, for the proof a visitor runs: read from Beacon's public address (Beacon has its own
// Cloudflare account since 8 Nov 2026, so a service binding can't reach it), at most once a minute.
const BEACON_URL = "https://beacon-core.josephbeacon.workers.dev";
const beaconCache = {};
async function beacon(pathname, env) {
  const file = pathname.endsWith("seal") ? "seal.json" : "summary.json";
  const hit = beaconCache[file];
  if (!hit || Date.now() - hit.at > FRESH_MS) {
    try {
      const r = await fetch(`${BEACON_URL}/status/kola-foods/${file}`, { signal: AbortSignal.timeout(5000) });
      beaconCache[file] = { at: Date.now(), status: r.status, body: await r.text() };
    } catch {
      return new Response(JSON.stringify({ error: "Beacon couldn't be reached just now" }), { status: 502, headers: { "content-type": "application/json" } });
    }
  }
  const { status, body } = beaconCache[file];
  return new Response(body, { status, headers: { "content-type": "application/json", "cache-control": "public, max-age=60", "x-content-type-options": "nosniff" } });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/beacon/summary" || pathname === "/beacon/seal") return beacon(pathname, env);
    if (pathname !== "/status") return env.ASSETS.fetch(request);

    if (Date.now() - last.at > FRESH_MS) {
      const signal = AbortSignal.timeout(5000);
      const [ajo, book, enuona, beaconUp] = await Promise.all([
        answers(() => env.AJO.fetch("https://ajo/health/ready", { signal })),
        answers(() => env.BOOK.fetch("https://worldbook/", { signal })),
        answers(() => env.ENUONA.fetch("https://enuona/", { signal })),
        answers(() => fetch(`${BEACON_URL}/health`, { signal })),
      ]);
      last = { at: Date.now(), body: JSON.stringify({ ajo, book, enuona, beacon: beaconUp, at: new Date().toISOString() }) };
    }
    return new Response(last.body, {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=60", "x-content-type-options": "nosniff" },
    });
  },
};
