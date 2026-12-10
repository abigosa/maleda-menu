// Maleda menu Worker: serves the static site from ./public and a tiny sold-out API.
// KV binding STOCK holds the sold-out list; secret ADMIN_PIN protects writes.
const json = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/stock") {
      if (request.method === "GET") {
        const out = (await env.STOCK.get("out", "json")) || [];
        return json({ out });
      }
      if (request.method === "POST") {
        if (!env.ADMIN_PIN) return json({ error: "not configured" }, 500);
        let body;
        try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
        if (String(body.pin || "") !== String(env.ADMIN_PIN)) return json({ error: "wrong pin" }, 401);
        const out = Array.isArray(body.out) ? body.out.filter((x) => typeof x === "string" && x.length < 60).slice(0, 200) : [];
        await env.STOCK.put("out", JSON.stringify(out));
        return json({ ok: true, out });
      }
      return json({ error: "method not allowed" }, 405);
    }
    return env.ASSETS.fetch(request);
  },
};
