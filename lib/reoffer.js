// Year-end gift for past customers: one unique, single-use 10% code per customer, sent on WhatsApp with the
// ch_yearend_gift template. Who got a code is remembered in shop metafields (phone -> [code, sent time, group]):
// mk_offered holds the earlier 10% offer, mk_gift the year-end gift. Earlier customers can get the gift too, once each.
import * as shop from "./shopify.js";
import { stores, withStore } from "./store.js";
import { normalizePhone, perStore } from "./sync.js";
import { sendTemplate } from "./notify.js";
import { pkWindow } from "./daily.js";
import { queue, seed, loadStatus, reason, key10 } from "./watrack.js";
import { OFFER_IMAGE_URL } from "./whatsapp.js";

const OFFER_KEY = "mk_offered";
const GIFT_KEY = "mk_gift";
const TEXT_TEMPLATE = "ch_yearend_gift";
const IMAGE_TEMPLATE = "ch_yearend_gift_img";
// Every code stops working at the same moment, and the message says so.
export const OFFER_ENDS = new Date("2026-12-31T23:59:59+05:00");
export const OFFER_ENDS_TEXT = "31 December 2026, 11:59 pm (Pakistan time)";
const MAX_ENTRIES = 20000;

async function loadMap(key) {
  // A list that cannot be read must stop the send: taking it as empty would message people twice.
  return JSON.parse((await shop.getSetting(key)).value || "{}");
}
const pkDay = (iso) => new Date(Date.parse(iso) + 5 * 3600e3).toISOString().slice(0, 10);

export async function offerState() {
  const [map, gift] = await Promise.all([loadMap(OFFER_KEY), loadMap(GIFT_KEY)]);
  const st = await loadStatus();
  const status = {};
  for (const ph of Object.keys({ ...map, ...gift })) { const e = st[key10(ph)]; if (e) status[ph] = [e.s, e.s === "failed" ? reason(e.c, e.t) : ""]; }
  return { sent: map, gift, total: Object.keys(gift).length, today: sentToday(map, gift), status };
}

const sentToday = (...maps) => {
  const today = pkDay(new Date().toISOString());
  return maps.flatMap((m) => Object.values(m)).filter((v) => pkDay(v[1]) === today).length;
};

const domains = new Map();
async function storefront(key) {
  if (domains.has(key)) return domains.get(key);
  const d = await withStore(key, () => shop.gql(`{ shop { primaryDomain { url } } }`));
  const url = String(d.shop.primaryDomain.url).replace(/\/$/, "");
  domains.set(key, url);
  return url;
}

async function makeCode(key) {
  const code = "THANKS10-" + Array.from({ length: 6 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  const now = Date.now();
  const d = await withStore(key, () => shop.gql(
    `mutation D($d: DiscountCodeBasicInput!) { discountCodeBasicCreate(basicCodeDiscount: $d) { codeDiscountNode { id } userErrors { field message } } }`,
    { d: {
      title: "Year-end gift 10% " + code, code, startsAt: new Date(now - 60000).toISOString(), endsAt: OFFER_ENDS.toISOString(),
      customerSelection: { all: true }, customerGets: { value: { percentage: 0.1 }, items: { all: true } },
      appliesOncePerCustomer: true, usageLimit: 1, combinesWith: { productDiscounts: false, orderDiscounts: false, shippingDiscounts: true },
    } }));
  const e = d.discountCodeBasicCreate.userErrors;
  if (e?.length) throw new Error("Couldn't create the code: " + e.map((x) => x.message).join("; "));
  return code;
}

const firstName = (n) => String(n || "").trim().split(/\s+/)[0] || "there";

// items: [{ phone, name, store }]. Sends at most the room left under today's cap.
export async function sendBatch(items, { cap = 1500, testTo = "", image = true, group = "" } = {}) {
  group = String(group || "").trim().slice(0, 40);
  if (Date.now() >= OFFER_ENDS.getTime()) throw new Error("The year-end gift ended on " + OFFER_ENDS_TEXT + ", so nothing was sent.");
  const [old, map] = await Promise.all([loadMap(OFFER_KEY), loadMap(GIFT_KEY)]);
  let room = Math.max(0, Number(cap) - sentToday(old, map));
  if (Object.keys(map).length > MAX_ENTRIES) throw new Error("The sent-offers list is full.");
  const todo = [], results = [];
  for (const it of items.slice(0, 40)) {
    const ph = normalizePhone(it.phone);
    if (testTo) { todo.push({ ...it, ph: normalizePhone(testTo) }); continue; }
    if (!ph) { results.push({ phone: it.phone, skipped: "no valid mobile number" }); continue; }
    if (map[ph]) { results.push({ phone: ph, skipped: "already sent the year-end gift" }); continue; }
    if (room <= 0) { results.push({ phone: ph, skipped: "daily limit reached" }); continue; }
    room--; todo.push({ ...it, ph });
  }
  if (testTo && !todo[0]?.ph) throw new Error("That is not a valid Pakistani mobile number.");
  const sentNow = {}, ids = {};
  const work = testTo ? todo.slice(0, 1) : todo;
  // Delivery tracking keeps one status per number, so save the earlier offer's status before the gift replaces it.
  const again = testTo ? [] : work.filter((x) => old[x.ph] && !old[x.ph][3]);
  if (again.length) {
    const st = await loadStatus();
    let changed = false;
    for (const { ph } of again) { const e = st[key10(ph)]; if (e) { old[ph][3] = e; changed = true; } }
    if (changed) await shop.setSetting(OFFER_KEY, JSON.stringify(old), "json");
  }
  if (!testTo && work.length) await queue(work.map((x) => x.ph)).catch(() => {});
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (work.length) {
      const it = work.shift();
      try {
        const key = stores().some((s) => s.key === it.store) ? it.store : "house";
        const code = await makeCode(key);
        const link = (await storefront(key)) + "/discount/" + code + "?redirect=%2F";
        const header = image ? [{ type: "header", parameters: [{ type: "image", image: { link: OFFER_IMAGE_URL() } }] }] : [];
        const sr = await sendTemplate("92" + it.ph.slice(1), image ? IMAGE_TEMPLATE : TEXT_TEMPLATE, [firstName(it.name), code, link, OFFER_ENDS_TEXT], header);
        if (!testTo) ids[it.ph] = sr?.messages?.[0]?.id || "";
        results.push({ phone: it.ph, ok: true, code, link });
        if (!testTo) sentNow[it.ph] = [code, new Date().toISOString(), group];
      } catch (e) { results.push({ phone: it.ph, error: e.message }); }
    }
  }));
  if (Object.keys(ids).length) await seed(ids).catch(() => {});
  if (Object.keys(sentNow).length) {
    const fresh = await loadMap(GIFT_KEY); // merge with anything saved meanwhile
    await shop.setSetting(GIFT_KEY, JSON.stringify({ ...fresh, ...sentNow }), "json");
  }
  return { results, sent: Object.keys(sentNow).length };
}

// How many of the codes were used on an order.
export async function offerResults() {
  const [map, gift] = await Promise.all([loadMap(OFFER_KEY), loadMap(GIFT_KEY)]);
  const all = [...Object.entries(map).map(([ph, v]) => ({ ph, v, gift: false })), ...Object.entries(gift).map(([ph, v]) => ({ ph, v, gift: true }))];
  const byCode = new Map(all.map((x) => [x.v[0], x]));
  const sentCount = byCode.size;
  if (!sentCount) return { sent: 0, used: 0, revenue: 0, discount: 0, orders: [], groups: [], bought: [] };
  // Offers sent before groups could be named: by send time, the first 100 were the 3+ orders batch and the next
  // ones the 30-90 days batch (as the owner described them).
  const legacy = Object.entries(map).filter(([, v]) => !v[2]).sort((a, b) => String(a[1][1]).localeCompare(String(b[1][1])));
  const legacyName = new Map(legacy.map(([ph], i) => [ph, i < 100 ? "First 100 (3+ orders)" : "Next batch (30-90 days)"]));
  const nameFor = (x) => (x.gift ? "Year-end gift: " + (x.v[2] || "Other") : x.v[2] || legacyName.get(x.ph) || "Other");
  const groupOf = (code) => nameFor(byCode.get(code));
  const groups = new Map();
  for (const x of all) { const g = nameFor(x); (groups.get(g) || groups.set(g, { name: g, sent: 0, used: 0, revenue: 0, discount: 0 }).get(g)).sent++; }
  const since = all.reduce((m, x) => (x.v[1] < m ? x.v[1] : m), "9999");
  const bought = new Set();
  const found = [];
  const { errors } = await perStore(async (st) => {
    let after = null, n = 0;
    while (n < 4000) {
      const d = await shop.gql(
        `query R($q: String!, $after: String) { orders(first: 250, after: $after, query: $q, sortKey: CREATED_AT, reverse: true) {
          pageInfo { hasNextPage endCursor } nodes { name createdAt cancelledAt discountCodes totalPriceSet { shopMoney { amount } } totalDiscountsSet { shopMoney { amount } } shippingAddress { name } } } }`,
        { q: `created_at:>='${since}'`, after });
      for (const o of d.orders.nodes) {
        n++;
        const code = (o.discountCodes || []).find((c) => byCode.has(c));
        if (code && !o.cancelledAt && !byCode.get(code).gift) bought.add(byCode.get(code).ph);
        if (code && !o.cancelledAt) found.push({ group: groupOf(code), store: st.label, name: o.name, customer: o.shippingAddress?.name || "", at: o.createdAt, amount: Math.round(Number(o.totalPriceSet?.shopMoney?.amount || 0)), discount: Math.round(Number(o.totalDiscountsSet?.shopMoney?.amount || 0)) });
      }
      if (!d.orders.pageInfo.hasNextPage) break;
      after = d.orders.pageInfo.endCursor;
    }
    return [];
  });
  const st = await loadStatus();
  const failed = [];
  for (const x of all) {
    const ph = x.ph, e = (!x.gift && x.v[3]) || st[key10(ph)], g = groups.get(nameFor(x)); if (!e || !g) continue;
    g.tracked = (g.tracked || 0) + 1;
    if (e.s === "failed") { g.failed = (g.failed || 0) + 1; failed.push({ phone: ph, group: g.name, reason: reason(e.c, e.t), at: e.a }); }
    else if (e.s === "delivered" || e.s === "read") { g.delivered = (g.delivered || 0) + 1; if (e.s === "read") g.read = (g.read || 0) + 1; }
  }
  for (const f of found) { const g = groups.get(f.group); if (g) { g.used++; g.revenue += f.amount; g.discount += f.discount; } }
  found.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return { groups: [...groups.values()].map((g) => ({ ...g, rate: +((100 * g.used) / g.sent).toFixed(1) })), failed, sent: sentCount, used: found.length, revenue: found.reduce((s, o) => s + o.amount, 0), discount: found.reduce((s, o) => s + o.discount, 0), orders: found, bought: [...bought], warnings: errors.map((e) => `${e.store}: ${e.error}`) };
}
