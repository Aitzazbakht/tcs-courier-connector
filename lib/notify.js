// Customer WhatsApp notifications for Shopify orders.
import * as wa from "./whatsapp.js";
import * as shop from "./shopify.js";
import { normalizePhone, productSummary, isPrepaid } from "./sync.js";
import * as tcs from "./tcs.js";
import { current, stores, withStore, tagId } from "./store.js";

export const TAG = {
  CONFIRM_SENT: "wa-confirm-sent",
  CONFIRMED: "wa-confirmed",
  CANCELLED: "wa-cancelled",
  RETRY: "wa-retry-requested",
  SHIPPED_SENT: "wa-shipped-sent",
  DONE: "wa-tracking-done",
  PROBLEM: "tcs-problem",
  PROBLEM_HANDLED: "tcs-problem-handled",
};

const numId = (gid) => String(gid).split("/").pop();
const gidOf = (n) => `gid://shopify/Order/${n}`;
const ref = (id) => `${current().key}|${numId(id)}`; // button payloads carry the store
const rs = (n) => Number(n || 0).toLocaleString("en-PK");
const firstName = (o) => {
  const n = (o.shippingAddress?.firstName || o.shippingAddress?.name || "").trim().split(/\s+/)[0] || "";
  return n.length >= 2 ? n[0].toUpperCase() + n.slice(1) : "Customer";
};
const clip = (s, n) => (String(s || "").replace(/\s+/g, " ").trim().slice(0, n) || "-");
export const waNumber = (o) => {
  const p = normalizePhone(o.shippingAddress?.phone) || normalizePhone(o.phone);
  return p ? "92" + p.slice(1) : null;
};
// COD to collect. Booked orders are marked paid in Shopify, so their "outstanding" is 0 —
// use the COD-<amount> tag saved at booking, else the order total.
export const codOf = (o) => {
  if (isPrepaid(o)) return 0;
  const tagged = (o.tags || []).map((t) => /^COD-(\d+)$/i.exec(t)?.[1]).find((x) => x != null);
  if (tagged != null) return Number(tagged);
  const booked = (o.tags || []).includes("tcs-booked");
  const amt = booked ? o.totalPriceSet?.shopMoney?.amount : (o.totalOutstandingSet?.shopMoney?.amount ?? o.totalPriceSet?.shopMoney?.amount);
  return Math.max(0, Math.round(Number(amt ?? 0)));
};
const codText = (o) => (codOf(o) === 0 ? "0 (already paid)" : rs(codOf(o)));

export async function isOn() {
  try { return (await shop.getSetting("wa_messages")).value === "true"; } catch { return false; }
}

export async function sendTemplate(to, name, bodyParams, extra = []) {
  const body = { type: "body", parameters: bodyParams.map((t) => ({ type: "text", text: String(t) })) };
  const components = [...extra.filter((c) => c.type === "header"), body, ...extra.filter((c) => c.type !== "header")]; // header first
  return wa.graph("POST", `${wa.PHONE_ID()}/messages`, {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: { name, language: { code: "en" }, components },
  });
}

const quickReplies = (payloads) =>
  payloads.map((p, i) => ({ type: "button", sub_type: "quick_reply", index: String(i), parameters: [{ type: "payload", payload: p }] }));

// force = send again even though the order is tagged as already sent (the first message never arrived).
export async function sendConfirm(order, { force = false } = {}) {
  const tags = order.tags || [];
  if (tags.includes(TAG.CONFIRMED)) return { skipped: "already confirmed" };
  if (force && tags.includes("wa-cancelled")) return { skipped: "customer cancelled" };
  if (tags.includes(TAG.CONFIRM_SENT) && !force) return { skipped: "already sent" };
  if (shop.isChatOrder(order)) return { skipped: "WhatsApp order (already confirmed in chat)" };
  const to = waNumber(order);
  if (!to) return { skipped: "no valid mobile number" };
  const a = order.shippingAddress || {};
  const address = clip([a.address1, a.address2, a.city].filter(Boolean).join(", "), 120);
  const id = ref(order.id);
  const r = await sendTemplate(to, "ch_order_confirm", [firstName(order), order.name, clip(productSummary(order), 200), codText(order), address],
    quickReplies([`confirm|${id}`, `cancel|${id}`]));
  if (!tags.includes(TAG.CONFIRM_SENT)) await shop.addTags(order.id, [TAG.CONFIRM_SENT]);
  return { sent: true, id: r.messages?.[0]?.id };
}

export async function sendShipped(order, cn) {
  if ((order.tags || []).includes(TAG.SHIPPED_SENT)) return { skipped: "already sent" };
  const to = waNumber(order);
  if (!to) return { skipped: "no valid mobile number" };
  await sendTemplate(to, "ch_order_shipped", [order.name, cn, codText(order)],
    [{ type: "button", sub_type: "url", index: "0", parameters: [{ type: "text", text: String(cn) }] }]);
  await shop.addTags(order.id, [TAG.SHIPPED_SENT]);
  return { sent: true };
}

// Called by the WhatsApp webhook when a customer taps a quick-reply button.
export async function handleButton(payload) {
  const parts = String(payload || "").split("|");
  const action = parts[0];
  const storeKey = parts.length === 3 ? parts[1] : "house";
  const n = parts[parts.length - 1];
  if (!n || !/^\d+$/.test(n) || !stores().some((s) => s.key === storeKey)) return { ignored: true };
  return withStore(storeKey, () => handleButtonHere(action, gidOf(n), storeKey));
}

async function handleButtonHere(action, id, storeKey) {
  if (action === "confirm") {
    await shop.addTags(id, [TAG.CONFIRMED]);
    await shop.removeTags(id, [TAG.CANCELLED]).catch(() => {});
    // If auto-booking is on, book it now that the customer confirmed.
    const sync = await import("./sync.js");
    if (await sync.isAutoOn()) return { confirmed: true, booking: await sync.pushOrder(tagId(storeKey, id)) };
    return { confirmed: true };
  }
  if (action === "rbyes" || action === "rbno") return (await import("./returns.js")).answerReturn(action === "rbyes", storeKey, id);
  if (action === "cancel") { await shop.addTags(id, [TAG.CANCELLED]); return { cancelled: true }; }
  if (action === "retry") { await shop.addTags(id, [TAG.RETRY]); return { retry: true }; }
  return { ignored: true };
}

// ---------------- Delivery tracking (run by cron) ----------------
const ISSUE_PATTERNS = [
  [/refused/i, "you were not available to receive it"],
  [/not home|not available/i, "nobody was available at the address"],
  [/address information|incomplete address|address/i, "the rider could not find the address"],
  [/no such receiver|consignee moved/i, "the rider could not find the receiver"],
];
const pkDate = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");
// TCS checkpoint times are Pakistan time, e.g. "Monday Oct 05, 2026 14:30"
export function eventTime(s) {
  const t = Date.parse(String(s).replace(/^\w+day\s+/i, "").replace(/(\d{1,2}),/, "$1") + " UTC");
  return isNaN(t) ? null : t - 5 * 3600e3;
}
const ymd = (ms) => new Date(ms + 5 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");
const isToday = (s) => { const t = eventTime(s); return t !== null && ymd(t) === pkDate(); };

export async function runTracking(opts = {}) {
  const all = { checked: 0, results: [] };
  for (const st of stores()) {
    try {
      const r = await withStore(st.key, () => runTrackingHere(opts));
      all.checked += r.checked; all.today = r.today;
      all.results.push(...r.results.map((x) => ({ store: st.label, ...x })));
    } catch (e) { all.results.push({ store: st.label, error: e.message }); }
  }
  return all;
}

async function runTrackingHere({ dryRun = false } = {}) {
  const since = new Date(Date.now() - 14 * 86400e3).toISOString().slice(0, 10);
  const orders = await shop.listOrders(`tag:tcs-booked -tag:${TAG.DONE} created_at:>=${since}`, 400);
  const today = pkDate();
  const results = [];
  const queue = [...orders];
  async function worker() {
    while (queue.length) {
      const o = queue.shift();
      const cn = (o.tags || []).map((t) => /^TCS-(\d{6,})$/i.exec(t)?.[1]).find(Boolean);
      if (!cn) continue;
      try {
        const d = await tcs.track([cn]);
        const code = String(d?.deliveryinfo?.[0]?.code || "").toUpperCase();
        const last = d?.checkpoints?.[0] || {};
        const lastStatus = String(last.status || "");
        if (["OK", "RS", "RO", "RT"].includes(code) || /delivered|returned/i.test(d?.deliveryinfo?.[0]?.status || "")) {
          if (!dryRun) await shop.addTags(o.id, [TAG.DONE]);
          results.push({ order: o.name, cn, action: "closed", code });
          continue;
        }
        const issue = ISSUE_PATTERNS.find(([re]) => re.test(lastStatus));
        const evt = eventTime(last.datetime);
        const recent = evt && Date.now() - evt < 24 * 3600e3; // catches evening failures on the next morning run
        if (issue && recent && !(o.tags || []).includes(TAG.PROBLEM) && !dryRun) await shop.addTags(o.id, [TAG.PROBLEM]);
        const to = waNumber(o);
        if (!to) { results.push({ order: o.name, cn, action: issue && recent ? "problem (no phone)" : "no phone" }); continue; }
        const tags = o.tags || [];
        const issuesSent = tags.filter((t) => t.startsWith("wa-issue-")).length;
        if (/out for delivery/i.test(lastStatus) && isToday(last.datetime)) {
          const tag = `wa-ofd-${today}`;
          if (tags.includes(tag)) continue;
          // After a failed attempt the customer already knows the parcel is coming: no more "out for delivery".
          if (issuesSent > 0 || tags.includes(TAG.PROBLEM)) { results.push({ order: o.name, cn, action: "skipped out_for_delivery (after a failed attempt)" }); continue; }
          if (!dryRun) { await sendTemplate(to, "ch_out_for_delivery", [firstName(o), codText(o)]); await shop.addTags(o.id, [tag]); }
          results.push({ order: o.name, cn, action: "out_for_delivery" });
          continue;
        }
        if (issue && recent) {
          const tag = `wa-issue-${ymd(evt)}`; // one message per failed-attempt day
          if (tags.includes(tag)) continue;
          // At most 2 "couldn't deliver" messages per order; after that it stays on the Delivery problems list.
          if (issuesSent >= 2) { results.push({ order: o.name, cn, action: "skipped delivery_issue (limit 2 reached)" }); continue; }
          const id = ref(o.id);
          if (!dryRun) {
            await sendTemplate(to, "ch_delivery_issue", [firstName(o), issue[1]], quickReplies([`retry|${id}`, `cancel|${id}`]));
            await shop.addTags(o.id, [tag]);
          }
          results.push({ order: o.name, cn, action: "delivery_issue", status: lastStatus });
        }
      } catch (e) {
        results.push({ order: o.name, cn, error: e.message });
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  return { checked: orders.length, today, results };
}

// ---------------- Delivery problems list (orders page) ----------------
export async function listProblems() {
  const since = new Date(Date.now() - 30 * 86400e3).toISOString().slice(0, 10);
  const rows = [];
  for (const st of stores()) {
    try {
      const orders = await withStore(st.key, () =>
        shop.listOrders(`tag:${TAG.PROBLEM} -tag:${TAG.PROBLEM_HANDLED} -tag:${TAG.DONE} created_at:>=${since}`, 100));
      const queue = [...orders];
      await Promise.all(Array.from({ length: 6 }, async () => {
        while (queue.length) {
          const o = queue.shift();
          const tags = o.tags || [];
          const cn = tags.map((t) => /^TCS-(\d{6,})$/i.exec(t)?.[1]).find(Boolean);
          let status = "", when = "", code = "";
          try {
            const d = await tcs.track([cn]);
            const last = d?.checkpoints?.[0] || {};
            status = String(last.status || d?.deliveryinfo?.[0]?.status || "").replace(/\s*\(For Additional Info.*\)$/i, "");
            when = last.datetime || "";
            code = String(d?.deliveryinfo?.[0]?.code || "").toUpperCase();
          } catch (e) { status = "Tracking unavailable: " + e.message; }
          if (["OK", "RS", "RO", "RT"].includes(code)) continue; // already delivered/returned
          rows.push({
            id: tagId(st.key, o.id), store: st.key, storeLabel: st.label, name: o.name, createdAt: o.createdAt,
            customer: o.shippingAddress?.name || "", phone: o.shippingAddress?.phone || o.phone || "",
            city: o.shippingAddress?.city || "", cn, status, when,
            reply: tags.includes(TAG.RETRY) ? "retry" : tags.includes(TAG.CANCELLED) ? "cancel" : tags.some((t) => t.startsWith("wa-issue-")) ? "asked" : "",
            cod: codText(o),
          });
        }
      }));
    } catch (e) { rows.push({ store: st.key, storeLabel: st.label, error: e.message }); }
  }
  return rows.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export async function markProblemHandled(taggedId) {
  const { splitId } = await import("./store.js");
  const { store, gid } = splitId(taggedId);
  await withStore(store, () => shop.addTags(gid, [TAG.PROBLEM_HANDLED]));
  return { ok: true };
}

// ---------------- One-off: correct "out for delivery" messages that said Rs 0 ----------------
// Before the fix, booked COD orders (marked paid in Shopify) got "Amount to pay: Rs 0 (already paid)".
// Finds those customers whose parcel is not yet delivered/returned and sends ch_cod_correction once.
export const TAG_COD_FIXED = "wa-cod-corrected";
export async function codCorrection({ send = false } = {}) {
  const since = new Date(Date.now() - 30 * 86400e3).toISOString().slice(0, 10);
  const out = [];
  await Promise.all(stores().map((st) => withStore(st.key, async () => {
    const orders = await shop.listOrders(`tag:tcs-booked -tag:${TAG_COD_FIXED} created_at:>=${since}`, 500);
    for (const o of orders) {
      const tags = o.tags || [];
      if (!tags.some((t) => t.startsWith("wa-ofd-"))) continue;      // never got an out-for-delivery message
      const cod = codOf(o);
      if (cod <= 0) continue;                                          // genuinely prepaid: Rs 0 was correct
      const row = { store: st.label, name: o.name, customer: o.shippingAddress?.name || "", cod, delivered: tags.includes(TAG.DONE) };
      if (row.delivered) { row.action = "skipped (already delivered/returned)"; out.push(row); continue; }
      const to = waNumber(o);
      if (!to) { row.action = "skipped (no WhatsApp number)"; out.push(row); continue; }
      if (send) {
        try {
          await sendTemplate(to, "ch_cod_correction", [firstName(o), o.name, rs(cod)]);
          await shop.addTags(o.id, [TAG_COD_FIXED]);
          row.action = "sent";
        } catch (e) { row.action = "failed: " + e.message; }
      } else row.action = "will send";
      out.push(row);
    }
  }).catch((e) => out.push({ store: st.label, error: e.message }))));
  return { send, affected: out.filter((r) => !r.error).length, toSend: out.filter((r) => r.action === "will send" || r.action === "sent").length, rows: out };
}
