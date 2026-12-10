# Maleda QR menu

One-page menu with WhatsApp ordering. No build step.

- `public/menu.js`: dishes, prices and translations. Edit this to change the menu.
- `public/index.html` + `public/app.js`: the menu page.
- `public/admin.html`: staff sold-out switch (needs the Cloudflare setup below).
- `public/`: everything the browser loads.
- `src/worker.js` + `wrangler.jsonc`: Cloudflare Worker that serves `public/` and stores the sold-out list in KV (`STOCK`).

## QR links
- Table 5: `https://YOUR-SITE/?t=5`
- Takeaway/delivery: `https://YOUR-SITE/?t=takeaway`

## Cloudflare setup
Deployed as a Cloudflare Worker connected to this repo (Workers Builds). Every push to `main` redeploys.
- KV namespace `maleda-stock` is bound as `STOCK` in `wrangler.jsonc`.
- Add a secret `ADMIN_PIN` in the Worker's Settings → Variables and Secrets. Staff open `/admin.html`.

## QR cards
`pip install qrcode pillow`, then `python3 tools/qr_cards.py --tables 10`. For new tables later, e.g. 11 to 14: `python3 tools/qr_cards.py --start 11 --tables 14`. Output: PNG per card plus an A4 PDF (4 A6 cards per page).
