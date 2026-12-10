// Cloudflare Pages Function: /api/stock
// Needs a KV namespace bound as STOCK and a secret ADMIN_PIN (set in the Pages project settings).
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export async function onRequestGet({ env }) {
  if (!env.STOCK) return json({ out: [] });
  const out = (await env.STOCK.get("out", "json")) || [];
  return json({ out });
}

export async function onRequestPost({ request, env }) {
  if (!env.STOCK || !env.ADMIN_PIN) return json({ error: "not configured" }, 500);
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400); }
  if (String(body.pin || "") !== String(env.ADMIN_PIN)) return json({ error: "wrong pin" }, 401);
  const out = Array.isArray(body.out) ? body.out.filter((x) => typeof x === "string" && x.length < 60).slice(0, 200) : [];
  await env.STOCK.put("out", JSON.stringify(out));
  return json({ ok: true, out });
}
