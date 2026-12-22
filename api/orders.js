// JSON API behind the orders page. /api/orders?key=<CONNECTOR_KEY>
import { createHash, timingSafeEqual } from "node:crypto";
import { keyOk, rawBody, publicBase } from "../lib/auth.js";
import * as sync from "../lib/sync.js";
import * as tcs from "../lib/tcs.js";
import * as shop from "../lib/shopify.js";
import * as wa from "../lib/whatsapp.js";
import * as notify from "../lib/notify.js";
import * as guard from "../lib/guard.js";
import { deliveryReport } from "../lib/report.js";
import { dailyReport, warmRange } from "../lib/daily.js";
import { codPayments, codPrepare } from "../lib/codpay.js";
import { adviceList, adviceAnswer } from "../lib/advice.js";
import { inProcess } from "../lib/inprocess.js";
import * as sheets from "../lib/sheets.js";
import { listReturns, setReturnStatus, rebookReturn, setReturnAddress, sendReturnMessage } from "../lib/returns.js";
import { listAbandoned, markAbandonedHandled, sendOffer, offerStats } from "../lib/abandoned.js";
import { stores, withStore, splitId } from "../lib/store.js";
import { offerState, sendBatch, offerResults } from "../lib/reoffer.js";
import { startExport, exportStatus, streamStore } from "../lib/marketing.js";
import { profitReport } from "../lib/profit.js";
import { adSpend } from "../lib/ads.js";
import * as meta from "../lib/meta.js";
import * as google from "../lib/google.js";
import { herbsOrders } from "../lib/herbs.js";
import { salesReport } from "../lib/sales.js";
import * as waorders from "../lib/waorders.js";
import { stockGet, stockMove, stockUndo, stockAlert, stockRoll } from "../lib/stock.js";
import { runAuto } from "../lib/stockauto.js";

const hookAllStores = () => Promise.all(stores().map((st) => withStore(st.key, () => shop.ensureWebhook(`${publicBase()}/api/shopify-webhook${st.key === "house" ? "" : "?store=" + st.key}`)).catch((e) => ({ store: st.label, error: e.message }))));

// The Setup tab PIN lives in the SETUP_PIN environment variable and is never sent to the browser.
const sha = (s) => createHash("sha256").update(String(s)).digest();
async function pinGate(res, pin) {
  const want = String(process.env.SETUP_PIN || "");
  if (!want) { res.status(400).json({ error: "No Setup PIN is set yet. Add SETUP_PIN in Vercel and redeploy." }); return false; }
  if (timingSafeEqual(sha(pin ?? ""), sha(want))) return true;
  await new Promise((r) => setTimeout(r, 800));
  res.status(403).json({ error: "Wrong PIN" });
  return false;
}

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  const url = new URL(req.url, "http://x");
  if (req.method === "GET" && url.searchParams.get("herbs_orders")) {
    // Read-only Chitral Herbs orders for one day, for the scheduled daily sales report. It has its own key (HERBS_FEED_KEY)
    // that opens nothing else, so the main connector key never has to be pasted into a scheduled task.
    res.setHeader("Cache-Control", "no-store");
    const want = String(process.env.HERBS_FEED_KEY || "");
    if (want.length < 16) return res.status(403).json({ error: "The Herbs feed is off. Set HERBS_FEED_KEY (16 or more characters) in Vercel and redeploy." });
    if (!timingSafeEqual(sha(url.searchParams.get("feed_key") ?? ""), sha(want))) { await new Promise((r) => setTimeout(r, 800)); return res.status(403).json({ error: "Forbidden" }); }
    try { return res.status(200).json(await herbsOrders(String(url.searchParams.get("herbs_orders")))); }
    catch (e) { return res.status(500).json({ error: e.message }); }
  }
  if (req.method === "GET" && url.searchParams.get("metacb")) {
    // Facebook sends the owner back here (/meta-callback is rewritten to this). The signed state proves this server started the sign-in.
    res.setHeader("Cache-Control", "no-store");
    const back = (q) => res.writeHead(302, { Location: "/orders/" + encodeURIComponent(process.env.CONNECTOR_KEY || "") + "?meta=" + q + "#connections" }).end();
    // The redirect carries the private page key, so nothing is redirected until the signed state is proven (also for "cancelled").
    if (!meta.metaEnabled() || !meta.stateOk(url.searchParams.get("state"))) return res.status(400).send("This Meta sign-in link is not valid or has expired. Open your app and press Connect again.");
    if (url.searchParams.get("error")) return back("denied");
    if (!url.searchParams.get("code")) return res.status(400).send("This Meta sign-in link is not valid or has expired. Go back to the Profit tab and press Connect Meta Ads again.");
    try { await meta.connect(url.searchParams.get("code")); return back("ok"); } catch (e) { return back("failed"); }
  }
  if (req.method === "GET" && url.searchParams.get("googlecb")) {
    // Google sends the owner back here (/google-callback is rewritten to this). The signed state proves this server started the sign-in.
    res.setHeader("Cache-Control", "no-store");
    const back = (q) => res.writeHead(302, { Location: "/orders/" + encodeURIComponent(process.env.CONNECTOR_KEY || "") + "?google=" + q + "#connections" }).end();
    // The redirect carries the private page key, so nothing is redirected until the signed state is proven (also for "cancelled").
    if (!google.googleEnabled() || !google.stateOk(url.searchParams.get("state"))) return res.status(400).send("This Google sign-in link is not valid or has expired. Open your app and press Connect again.");
    if (url.searchParams.get("error")) return back("denied");
    if (!url.searchParams.get("code")) return res.status(400).send("This Google sign-in link is not valid or has expired. Go back and press Connect Google Ads again.");
    try { await google.connect(url.searchParams.get("code")); return back("ok"); } catch (e) { return back("failed"); }
  }
  if (!keyOk(url.searchParams.get("key"))) return res.status(403).json({ error: "Forbidden" });
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET" && url.searchParams.get("scopes")) {
      // Which Shopify permissions each store's app currently has, e.g. ?key=..&scopes=1
      const out = {};
      shop.forgetTokens();
      for (const st of stores()) {
        try { out[st.label] = (await withStore(st.key, () => shop.gql(`{ currentAppInstallation { accessScopes { handle } } }`))).currentAppInstallation.accessScopes.map((s) => s.handle).sort(); }
        catch (e) { out[st.label] = "error: " + e.message; }
      }
      return res.status(200).json(out);
    }
    if (req.method === "GET" && url.searchParams.get("explore")) {
      // Read-only peek at TCS inquiry/report/setup endpoints, e.g. ?key=..&explore=/ecom/api/report/loadsheetlogs&fromdate=2026-10-01&todate=2026-10-07
      const params = Object.fromEntries([...url.searchParams].filter(([k]) => !["key", "explore"].includes(k)));
      return res.status(200).json(await tcs.exploreGet(url.searchParams.get("explore"), params));
    }
    if (req.method === "GET") {
      const [pending, booked, cities, auto, waOn, blocked] = await Promise.all([
        sync.listPending(), sync.listRecentBooked(2), sync.cityOptions(), sync.isAutoOn(), notify.isOn(),
        guard.list().catch(() => ({ on: true, rows: [] })),
      ]);
      // Reinstalling an app deletes its webhooks, so make sure they exist whenever the page is opened and they are needed.
      if (auto || waOn) await hookAllStores();
      return res.status(200).json({ auto, waOn, webBlock: blocked.on, blocked: blocked.rows, pending, booked, cities, stores: stores().map((s) => s.label), storeErrors: sync.listPending.errors || [] });
    }
    if (req.method !== "POST") return res.status(405).json({ error: "Use GET or POST" });
    const body = JSON.parse((await rawBody(req)).toString("utf8") || "{}");

    if (body.action === "push") {
      const [code, name] = String(body.city || body.city_code || "").split("|");
      const r = await sync.pushOrder(body.id, { cityCode: code || undefined, cityName: name || undefined, force: !!body.force });
      return res.status(200).json(r);
    }
    if (typeof body.action === "string" && body.action.startsWith("sheet_")) {
      const u = String(body.user || "").trim().slice(0, 40) || "Someone";
      const a = body.action;
      if (a === "sheet_list") return res.status(200).json(await sheets.sheetsList());
      if (a === "sheet_create") return res.status(200).json({ sheet: await sheets.createSheet(body.name, u, String(body.kind || "")) });
      if (a === "sheet_import") return res.status(200).json({ sheet: await sheets.importGoogle(body.url, body.name, u, String(body.kind || "")) });
      if (a === "sheet_relabel") return res.status(200).json(await sheets.relabelFromGoogle(body.sheet, u));
      if (a === "sheet_kind") return res.status(200).json({ sheets: await sheets.setKind(body.sheet, String(body.kind || ""), u) });
      if (a === "sheet_rename") return res.status(200).json({ sheet: await sheets.renameSheet(body.sheet, body.name, u) });
      if (a === "sheet_delete") { await sheets.deleteSheet(body.sheet); return res.status(200).json({ ok: true }); }
      if (a === "sheet_tab_add") return res.status(200).json({ sheet: await sheets.addTab(body.sheet, body.name, u) });
      if (a === "sheet_tab_rename") return res.status(200).json({ sheet: await sheets.renameTab(body.sheet, body.tab, body.name, u) });
      if (a === "sheet_tab_delete") return res.status(200).json({ sheet: await sheets.deleteTab(body.sheet, body.tab, u) });
      if (a === "sheet_get") return res.status(200).json(await sheets.getTab(body.sheet, body.tab));
      if (a === "sheet_edit") return res.status(200).json(await sheets.editCells(body.sheet, body.tab, body.edits, u));
      if (a === "sheet_rows_add") return res.status(200).json(await sheets.insertRows(body.sheet, body.tab, body.at, body.count, u));
      if (a === "sheet_rows_delete") return res.status(200).json(await sheets.deleteRows(body.sheet, body.tab, body.at, body.count, u));
      if (a === "sheet_history") return res.status(200).json(await sheets.history(body.sheet, 300));
      if (a === "sheet_revert") return res.status(200).json(await sheets.revert(body.sheet, String(body.at || ""), u));
      return res.status(400).json({ error: "Unknown sheet action" });
    }
    if (body.action === "blocked_list") {
      return res.status(200).json(await guard.list());
    }
    if (body.action === "block_add") {
      const r = await guard.blockManual({ order: body.order, name: body.name, phone: body.phone, store: String(body.store || "") });
      return res.status(200).json({ ...r, blockedList: (await guard.list()).rows });
    }
    if (body.action === "unblock") {
      return res.status(200).json(await guard.unblock(Array.isArray(body.ids) ? body.ids : []));
    }
    if (body.action === "web_block") {
      return res.status(200).json({ webBlock: await guard.setOn(body.value === true) });
    }
    if (body.action === "cancel_fake") {
      return res.status(200).json(await sync.cancelFakeOrder(body.id));
    }
    if (body.action === "delivery_report") {
      return res.status(200).json(await deliveryReport(String(body.from || ""), String(body.to || "")));
    }
    if (body.action === "advice_answer") return res.status(200).json(await adviceAnswer({ cn: body.cn, ticket: body.ticket, answer: String(body.answer || ""), address: body.address, phone: body.phone, remarks: body.remarks, confirm: body.confirm === true }));
    if (body.action === "advice_list") return res.status(200).json(await adviceList());
    if (body.action === "cod_prepare" || body.action === "cod_payments") {
      const work = body.action === "cod_prepare"
        ? codPrepare(String(body.from || ""), String(body.to || ""), 40000)
        : codPayments(String(body.from || ""), String(body.to || ""));
      work.catch(() => {});
      const stop = new Promise((_, rej) => setTimeout(() => rej(new Error("TCS is slow right now. Press Show payments again: what was already read is kept, so it goes faster.")), 56000));
      return res.status(200).json(await Promise.race([work, stop]));
    }
    if (body.action === "daily_warm") {
      const work = warmRange(String(body.date || ""), String(body.to || ""), { refresh: body.refresh === true, budgetMs: 34000 });
      work.catch(() => {});
      return res.status(200).json(await Promise.race([work, new Promise((_, rej) => setTimeout(() => rej(new Error("Warm-up took too long; press the button again, what was saved is kept.")), 56000))]));
    }
    if (body.action === "daily_report") {
      // Answer before Vercel's own 60 second cut-off (which sends an HTML error page, not JSON). TCS results already fetched stay cached, so pressing Refresh again gets further.
      const work = dailyReport(String(body.date || ""), { refresh: body.refresh === true, to: String(body.to || "") });
      work.catch(() => {});
      const stop = new Promise((_, rej) => setTimeout(() => rej(new Error("TCS was slow this time. Press Refresh TCS status: the parcels already checked are kept, so each press gets further.")), 56000));
      return res.status(200).json(await Promise.race([work, stop]));
    }
    if (body.action === "mk_offers") return res.status(200).json(await offerState());
    if (body.action === "mk_send") return res.status(200).json(await sendBatch(Array.isArray(body.items) ? body.items : [], { days: body.days, cap: body.cap, testTo: String(body.testTo || ""), image: body.image !== false, group: String(body.group || "") }));
    if (body.action === "mk_results") return res.status(200).json(await offerResults());
    if (body.action === "mk_start") return res.status(200).json(await startExport(Math.max(0, Math.min(3650, Number(body.days) || 0))));
    if (body.action === "mk_status") return res.status(200).json(await exportStatus());
    if (body.action === "mk_data") return await streamStore(String(body.store || ""), res);
    if (body.action === "abandoned") return res.status(200).json(await listAbandoned(String(body.from || ""), String(body.to || "")));
    if (body.action === "abandoned_stats") return res.status(200).json(await offerStats(String(body.from || ""), String(body.to || "")));
    if (body.action === "abandoned_offer") return res.status(200).json(await sendOffer(String(body.id || ""), { testTo: String(body.testTo || "") }));
    if (body.action === "abandoned_handled") return res.status(200).json(await markAbandonedHandled(String(body.id || "")));
    if (body.action === "in_process") return res.status(200).json(await inProcess({ refresh: body.refresh === true }));
    if (body.action === "returns_list") {
      // Answer before Vercel's own 60 second cut-off (which sends a plain-text error, not JSON). What was already read from TCS is kept, so pressing again gets further.
      const work = listReturns({ from: String(body.from || ""), to: String(body.to || ""), refresh: body.refresh === true });
      work.catch(() => {});
      const stop = new Promise((_, rej) => setTimeout(() => rej(new Error("TCS is slow right now. Press Show returns again: what was already read is kept, so it goes faster.")), 56000));
      return res.status(200).json(await Promise.race([work, stop]));
    }
    if (body.action === "return_status") return res.status(200).json(await setReturnStatus(String(body.id || ""), String(body.status || ""), String(body.text || "")));
    if (body.action === "return_address") return res.status(200).json(await setReturnAddress(String(body.id || ""), { address: body.address, city: body.city, phone: body.phone }));
    if (body.action === "return_message") return res.status(200).json(await sendReturnMessage(String(body.id || ""), String(body.reason || ""), body.status ? String(body.status) : ""));
    if (body.action === "return_rebook") return res.status(200).json(await rebookReturn(String(body.id || "")));
    if (body.action === "problems") {
      return res.status(200).json({ problems: await notify.listProblems() });
    }
    if (body.action === "problem_handled") {
      return res.status(200).json(await notify.markProblemHandled(body.id));
    }
    if (body.action === "setup_unlock") {
      if (!(await pinGate(res, body.pin))) return;
      return res.status(200).json({ ok: true });
    }
    if (body.action === "profit_report") {
      // Everything on the Setup tab checks the PIN again on the server, so the data can't be fetched without it.
      if (!(await pinGate(res, body.pin))) return;
      // Answer before Vercel's own 60 second cut-off (which sends a plain-text error page, not JSON). Parcels already checked stay saved, so pressing Build report again gets further.
      const work = profitReport({
        date: String(body.date || ""), to: String(body.to || ""), usdRate: Number(body.usdRate) || undefined,
        ads: body.ads && typeof body.ads === "object" ? body.ads : {}, adsDaily: body.adsDaily && typeof body.adsDaily === "object" ? body.adsDaily : {}, refresh: body.refresh === true,
      });
      work.catch(() => {});
      const stop = new Promise((_, rej) => setTimeout(() => rej(new Error("The report took too long this time. Press Build report again: what was already read is kept, so it goes faster.")), 56000));
      return res.status(200).json(await Promise.race([work, stop]));
    }
    if (typeof body.action === "string" && body.action.startsWith("stock_")) {
      // No PIN here: like the other tabs, the page link's connector key is the protection.
      if (body.action === "stock_auto") { const run = await runAuto(); return res.status(200).json({ ...(await stockGet()), run }); }
      if (body.action === "stock_get") return res.status(200).json(await stockGet());
      if (body.action === "stock_move") return res.status(200).json(await stockMove(body.move));
      if (body.action === "stock_undo") return res.status(200).json(await stockUndo(String(body.id || "")));
      if (body.action === "stock_alert") return res.status(200).json(await stockAlert(String(body.id || ""), body.reorder));
      if (body.action === "stock_roll") return res.status(200).json(await stockRoll());
    }
    if (typeof body.action === "string" && body.action.startsWith("waord_")) {
      // WhatsApp Orders tab: no PIN (the page link's connector key is the protection, like the other tabs).
      const list = (x) => (Array.isArray(x) ? x : []).slice(0, 60);
      try {
        if (body.action === "waord_analyze") return res.status(200).json(await waorders.analyze(String(body.text || "")));
        if (body.action === "waord_check") return res.status(200).json(await waorders.recheck(list(body.orders)));
        if (body.action === "waord_create") return res.status(200).json(await waorders.createOrders(list(body.orders)));
        if (body.action === "waord_log") return res.status(200).json({ log: await waorders.readLog() });
        if (body.action === "waord_undo") return res.status(200).json(await waorders.undoOrder(String(body.id || "")));
      } catch (e) { return res.status(200).json({ error: e.message }); }
    }
    if (body.action === "sales_report") return res.status(200).json(await salesReport(String(body.date || ""), { to: String(body.to || "") }));
    if (body.action === "google_status") return res.status(200).json(await google.googleView());
    if (body.action === "google_start") {
      if (!google.googleEnabled()) return res.status(400).json({ error: "Google is not switched on yet: add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Vercel and redeploy." });
      return res.status(200).json({ url: google.authUrl() });
    }
    if (body.action === "google_disconnect") {
      await google.removeGoogle(); return res.status(200).json(await google.googleView());
    }
    if (body.action === "meta_status") return res.status(200).json(await meta.metaView());
    if (body.action === "meta_start") {
      if (!meta.metaEnabled()) return res.status(400).json({ error: "Meta is not switched on yet: add META_APP_SECRET in Vercel (the Merchixo Meta app secret) and redeploy." });
      return res.status(200).json({ url: meta.authUrl() });
    }
    if (body.action === "meta_disconnect") {
      await meta.removeMeta(); return res.status(200).json(await meta.metaView());
    }
    if (body.action === "ad_spend") {
      if (!(await pinGate(res, body.pin))) return;
      return res.status(200).json(await adSpend(String(body.date || ""), String(body.to || "")));
    }
    if (body.action === "env_check") {
      const names = ["CONNECTOR_KEY", "TCS_BEARER_TOKEN", "TCS_USERNAME", "TCS_PASSWORD", "TCS_ENV",
        "SHOPIFY_CLIENT_ID", "SHOPIFY_CLIENT_SECRET", "SHOPIFY_CLIENT_ID_HERBS", "SHOPIFY_CLIENT_SECRET_HERBS",
        "WHATSAPP_TOKEN", "WHATSAPP_APP_SECRET", "CRON_SECRET", "SHOPIFY_SHOP", "SHOPIFY_SHOP_HERBS"];
      return res.status(200).json(Object.fromEntries(names.map((n) => [n, process.env[n] ? `set (${String(process.env[n]).length} chars)` : "missing"])));
    }
    if (body.action === "stores_check") {
      const info = await Promise.all(stores().map((st) => withStore(st.key, async () => {
        try { const d = await shop.gql("query { shop { name myshopifyDomain } }"); return { store: st.label, ok: true, shop: d.shop }; }
        catch (e) { return { store: st.label, ok: false, error: e.message }; }
      })));
      const [auto, waOn] = await Promise.all([sync.isAutoOn(), notify.isOn()]);
      const webhooks = auto || waOn ? await hookAllStores() : "not needed (auto-book and WhatsApp are off)";
      return res.status(200).json({ stores: info, webhooks });
    }
    if (body.action === "wa_toggle") {
      const on = !!body.value;
      if (on) await hookAllStores();
      await shop.setSetting("wa_messages", on ? "true" : "false");
      return res.status(200).json({ waOn: on });
    }
    if (body.action === "wa_confirm_send") {
      const { store, gid } = splitId(body.id);
      return res.status(200).json(await withStore(store, async () => notify.sendConfirm(await shop.getOrder(gid), { force: body.force === true })));
    }
    if (body.action === "wa_tracking_run") {
      return res.status(200).json(await notify.runTracking({ dryRun: !!body.dryRun }));
    }
    if (body.action === "cod_fix") {
      return res.status(200).json(await notify.codCorrection({ send: body.send === true }));
    }
    if (body.action === "wa_templates_create") {
      return res.status(200).json({ ok: true, templates: await wa.createTemplates(body.name ? String(body.name) : undefined) });
    }
    if (body.action === "wa_templates") {
      return res.status(200).json({ ok: true, templates: await wa.listTemplates() });
    }
    if (body.action === "wa_status") {
      return res.status(200).json({ ok: true, phone: await wa.phoneStatus() });
    }
    if (body.action === "wa_register") {
      if (!/^\d{6}$/.test(String(body.pin || ""))) return res.status(400).json({ error: "PIN must be 6 digits" });
      const r = await wa.register(body.pin);
      let sub = null; try { sub = await wa.subscribeApp(); } catch (e) { sub = { error: e.message }; }
      return res.status(200).json({ ok: true, register: r, subscribe: sub, phone: await wa.phoneStatus().catch(() => null) });
    }
    if (body.action === "auto") {
      const on = !!body.value;
      let webhook = null;
      if (on) webhook = await hookAllStores();
      await shop.setSetting("auto_book", on ? "true" : "false");
      return res.status(200).json({ auto: on, webhook });
    }
    return res.status(400).json({ error: "Unknown action" });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
