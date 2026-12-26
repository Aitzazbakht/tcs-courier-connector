# TCS Courier connector for Claude

Lets Claude pull data from your TCS account: track parcels, delivered vs returned rates, COD payments and invoices, and book or cancel shipments (with a confirm step).

No dependencies. Runs as one serverless function on Vercel.

## Tools

| Tool | What it does |
|---|---|
| `test_connection` | Checks the token and login, lists missing settings and your cost centers |
| `track_shipment` | Status and checkpoint history for up to 20 CNs |
| `delivery_return_stats` | Delivered / returned counts and rates for a date range, with per-city return rates |
| `cod_payments` | COD records for a date range; `only_unpaid` finds delivered parcels TCS hasn't paid |
| `booking_report` | COD amount per parcel for a date range (by booking or delivery date), with delivered / returned / in-transit totals |
| `cod_payment_status` | Payment status of one CN |
| `payment_invoice` | All CNs in a TCS invoice with COD, charges and GST totals |
| `lookup_city` | TCS city codes for booking |
| `list_cost_centers` | Pickup locations on your account |
| `get_label` | Printable CN label |
| `book_shipment` | Book a COD shipment (preview first, then confirm) |
| `cancel_shipment` | Cancel before pickup (preview first, then confirm) |

## Orders page: Delivery report tab

The orders page (`/orders/<CONNECTOR_KEY>`) has a **TCS delivery report** tab next to **Blocked**. Pick a From/To date (or Last 30 days / 3 months / 6 months) and it pulls the parcels booked in that range from TCS and shows, overall and city by city: booked, delivered, returned and still in process. Delivered % is delivered ÷ (delivered + returned). Ranges up to about 6 months are fetched in monthly windows because TCS handles roughly 31 days per request.

### Total delivery report tab

Pick one order date (Pakistan time, default yesterday) to see the delivery ratio of every order placed that day across both stores: parcels booked on TCS (latest tracking checkpoint, cached 15 minutes; **Refresh TCS status** bypasses the cache) plus orders delivered by our own rider in Rawalpindi/Islamabad, matched by exact amount and similar name against the courier Google Sheet (`COURIER_SHEET_ID` / `COURIER_SHEET_GID` override the defaults; the sheet must be shared as "anyone with the link can view"). **Download PDF** opens a 2-page A4 print view; choose Save as PDF.

### Delivery problems tab

Lists every parcel still in process with TCS (booked in the last 60 days, from both stores), with its latest TCS status and events. Filter by status with the dropdown and by order date (default: All dates). Results are cached 15 minutes; **Refresh TCS status** checks again. **Mark done** hides the alert for that order.

### Abandoned carts tab

Replaces the old "Booked, last 2 days" tab. Lists checkouts from both stores that were started but never completed, only where the customer left a name and a phone number or email. Pick a From/To date (default last 7 days). **Mark done** is remembered in a shop metafield (`tcs_sync.abandoned_handled`) and the row becomes Handled; tick "Show handled" to see them again.

### Marketing Workflow tab

The last 2 months of orders from both stores, exported with Shopify's bulk export (runs on Shopify's side, no rate limits; a large history takes a few minutes) and kept in the browser (IndexedDB). Customers view groups orders by phone number across both stores; Orders view lists each order (name, order number, phone, product, amount, date). Filter by period (this week/month, last 7/30/90 days, custom), by number of orders (single, double, 3 or more), by store; sort by spend, order count, average, date. "Show" limits to the top N (e.g. a 2,000 batch). Download CSV exports the current view. **Send 10% offer to shown customers** creates a unique single-use 10% code per customer and sends it with the year-end gift WhatsApp template `ch_yearend_gift` or `ch_yearend_gift_img` (variables: first name, code, link, expiry date; every code ends 31 December 2026, 11:59 pm Pakistan time, after which sending stops), up to a daily limit; customers who got the earlier 10% offer can get the gift too, once (gifts are remembered in `tcs_sync.mk_gift`, the earlier offer stays in `tcs_sync.mk_offered`); the Offer filter splits earlier recipients into bought (used their code) and not bought, and **Check results** counts the codes used on orders. Orders older than 60 days need the `read_all_orders` access scope on each app.

## Deploy (about 10 minutes)

1. Put this folder in a new **private** GitHub repo.
2. In Vercel: **Add New → Project**, import the repo, keep the default settings, click **Deploy**.
3. In the project: **Settings → Environment Variables**. Add every variable from `.env.example` with your real values. For `CONNECTOR_KEY` use a long random string — it's the password for the connector.
4. **Deployments → ⋯ → Redeploy** so the variables take effect.
5. Your connector URL is:
   `https://<your-project>.vercel.app/mcp/<CONNECTOR_KEY>`

## Add to Claude

**Settings → Connectors → Add custom connector**. Name it `TCS Courier`, paste the URL above, save. Then enable it in a chat from the connectors menu.

Try: *"Track CN 779412326902"*, *"Delivered vs returned for September"*, *"Which delivered parcels from last week haven't been paid yet?"*

## First test

In a Claude chat with the connector enabled, say: *"Run test_connection on TCS."* It shows whether the token and login work and lists your cost centers (use one of those codes for `TCS_COST_CENTER`).

If TCS only gave you sandbox credentials, set `TCS_ENV=sandbox`.

## Security

- Never commit `.env` or put credentials in the code — only in Vercel's environment variables.
- Anyone with the full URL (including `?key=`) can use the connector. Treat it like a password; to revoke, change `CONNECTOR_KEY` and redeploy.

## If something doesn't work

The TCS guide is unclear in places (for example, whether GET calls take parameters in the query string or a body). This connector sends GET parameters as a query string. If a call returns an error after you add real credentials, open Vercel → **Logs**, copy the error, and send it over — the fix is usually a one-line change in `lib/tcs.js`.

## Setup tab (Daily Sales & Profit Report)

PIN-protected. Set `SETUP_PIN` in Vercel. Pick an order date (Pakistan time), press **Build report**, then **Download PDF**.
It uses the same data as the Total delivery report: every order placed that day from both stores, followed to its outcome (TCS delivered / returned / open, ISB/RWP rider from the courier sheet, or not traced), whenever it was booked. Each order is then costed per product.
Ad spend: press **Fetch from Windsor** (needs `WINDSOR_API_KEY`, and the Meta / TikTok / Google Ads accounts connected in Windsor.ai).
Accounts Windsor cannot find stay blank and are typed in by hand.

## Chitral Herbs orders feed (for the scheduled daily sales report)

Read-only: `GET /api/orders?herbs_orders=YYYY-MM-DD&feed_key=<HERBS_FEED_KEY>` returns that Pakistan day's Chitral Herbs orders
straight from the Herbs Shopify store (totals, payment type, items, time of the latest order). It uses its own key, `HERBS_FEED_KEY`
(16+ characters), which opens nothing else. It replaces the Windsor "shopify" connector for Herbs.

## Stock tracker (Stock tab)

The packaging-parts stock tracker that used to live in a Claude artifact is now its own Stock tab, just above Setup (no PIN, like the other tabs). Sections: Stock (levels and "Alert below"), Can pack, Record (dispatch / return / receive / stock count / write-off), History (with undo) and Tidy up. Data is one JSON document in the Chitral House shop setting `tcs_sync.stock_state`; the first time it is opened it starts from the data copied out of the artifact (`lib/stock-seed.js`). No new environment variables.

Automatic deduction: `/api/cron-stock` runs nightly at 23:50 PKT (Vercel cron, 18:50 UTC) and can be run from Stock > Auto & tidy up. It deducts parcels booked on TCS and adds back returned or cancelled ones, logging every CN once (`lib/stockauto.js`).

## Installable app (phone)
The orders page is an installable web app (PWA). On Android open the page in Chrome and tap "Install app" (or menu, Install app). On iPhone open it in Safari, tap Share, then "Add to Home Screen". It opens full screen with the Chitral House icon, and every update pushed to main shows up on the phone straight away. The files are `api/pwa.js` (manifest, tiny service worker, icons) and `lib/pwa-icons.js`. Nothing is cached offline, so orders are always live. On narrow screens the tables turn into cards.
