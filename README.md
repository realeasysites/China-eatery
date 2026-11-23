# China Eatery — Website

Chinese takeout & dine-in, 5 Ocean Park Rd, Old Orchard Beach, ME 04064 · 207-934-2888

Built by [Real Easy Sites](https://getrealeasysites.com).

## What's in it
- One-page site: hero + order ticket, favorites strip, full menu, hours & map, live Facebook feed, contact form.
- **Pickup ordering:** customers add menu items to a bag and send a pickup order. Orders land in the owner dashboard (and email, if SMTP is set). The restaurant calls to confirm, customer pays at pickup.
- **Owner dashboard** at `/admin`: password-only login, order + message status tracking, delete any entry.

## Stack
Node 20 + Express + SQLite (better-sqlite3).
`server.js` (entry) · `routes/` (public + admin) · `lib/` (auth, mailer, menu) · `db/` · `public/` · `views/` (admin pages)

## Edit the menu
`lib/menu.js` is the single source for menu items and prices. `price: null` shows "Ask" and is priced at pickup.

## Hours
`HOURS` at the top of `public/app.js` (drives open/closed status, hours table and pickup times). Also update the JSON-LD in `public/index.html`.

## Photos
See `public/img/README.md`.

## Environment (Render)
| Var | Purpose |
|---|---|
| `ADMIN_PASSWORD` | Owner dashboard password (login disabled until set) |
| `SESSION_SECRET` | Signs the login cookie |
| `NOTIFY_EMAIL` + `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional order email alerts |
| `DATA_DIR` | Optional path to a persistent disk for the SQLite file |
