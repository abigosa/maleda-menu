# Maleda QR menu

One-page menu with WhatsApp ordering. No build step.

- `menu.js`: dishes, prices and translations. Edit this to change the menu.
- `index.html` + `app.js`: the menu page.
- `admin.html`: staff sold-out switch (needs the Cloudflare setup below).
- `functions/api/stock.js`: Cloudflare Pages Function that stores the sold-out list.

## QR links
- Table 5: `https://YOUR-SITE/?t=5`
- Takeaway/delivery: `https://YOUR-SITE/?t=takeaway`

## Cloudflare Pages setup (for the sold-out switch)
1. Workers & Pages → KV → create a namespace `maleda-stock`.
2. In the Pages project → Settings → Bindings → add KV binding `STOCK` → `maleda-stock`.
3. Settings → Variables and secrets → add secret `ADMIN_PIN` (a 4–6 digit staff PIN).
4. Redeploy. Staff open `https://YOUR-SITE/admin.html`.
