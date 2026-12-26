// Return orders: parcels TCS sent back, matched to their Shopify orders, with a short return reason, a follow-up status
// (kept as a tag on the Shopify order, so it shows in Shopify too) and a one-click "Book this order" that creates a fresh,
// WhatsApp-confirmed copy of the order in the same store and marks the old one as rebooked.
import * as tcs from "./tcs.js";
import * as shop from "./shopify.js";
import { stores, withStore, tagId, splitId } from "./store.js";
import { bulkStatuses } from "./report.js";
import { bucketOf, isoOf } from "./tools.js";
import { TAG, codOf, waNumber, sendTemplate } from "./notify.js";
import { normPhone } from "./waorders.js";
import { adviceRts } from "./shipperadvice.js";

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const DAY = 86400000;
// Parcels booked before this day were already dealt with by hand, so the tab never shows them.
export const START = process.env.RETURNS_START || "2026-10-21";
const MAX_DAYS = 186; // TCS status lists are fetched in weekly windows; ~6 months keeps one request inside the 60s limit

// ---- return reasons: short codes shown in the table, with the full wording as a tooltip ----
export const REASONS = {
  RD: "Refused delivery",
  NH: "Customer not home / not available",
  NR: "No response, phone off",
  BA: "Bad or incomplete address",
  UL: "Unable to locate address",
  WN: "Wrong or missing phone number",
  CL: "Premises closed",
  SH: "Receiver shifted",
  CC: "Customer cancelled",
  DM: "Parcel damaged",
  OA: "Out of delivery area",
  HO: "On hold too long",
  OT: "Other / not stated",
};
// TCS delivery-status codes (see the delivery problems tab) mapped to the short codes above
const FROM_TCS = {
  HN: "NH", CN: "NH", MO: "NR", NM: "NR", NR: "NR", BA: "BA", BD: "BA", WA: "BA", IA: "BA", UL: "UL", NP: "SH", CS: "SH",
  RC: "CL", CA: "CL", HC: "CL", WM: "WN", WP: "WN", NT: "WN", AN: "WN", NS: "OA", OS: "OA", DM: "DM", RD: "RD", OH: "HO", TH: "HO", HP: "HO",
};
const TEXTS = [
  [/refus/i, "RD"], [/cancel/i, "CC"], [/not home|consignee not|not available|nobody|no one/i, "NH"],
  [/switched off|no response|not respond|unreachable|not answer/i, "NR"], [/unable to locate/i, "UL"],
  [/bad address|wrong address|incomplete address|address (not found|problem)/i, "BA"],
  [/wrong (phone|number|mobile)|invalid (phone|number|mobile)|no phone/i, "WN"],
  [/premises closed|address closed|shop closed|closed/i, "CL"], [/shifted|moved/i, "SH"], [/damag/i, "DM"],
  [/out of (delivery )?area|not serviceable/i, "OA"], [/on hold/i, "HO"],
];

// Reads a TCS tracking answer and returns the most likely reason the parcel came back. A refusal anywhere in the history wins.
export function reasonOfTrack(d) {
  const cands = [];
  for (const x of d?.deliveryinfo || []) cands.push({ code: String(x.code || "").toUpperCase(), text: String(x.status || "") });
  for (const c of d?.checkpoints || []) cands.push({ code: "", text: String(c.status || "") });
  const hit = (c) => FROM_TCS[c.code] || (TEXTS.find(([re]) => re.test(c.text)) || [])[1] || "";
  const rd = cands.find((c) => hit(c) === "RD");
  if (rd) return { code: "RD", label: REASONS.RD, text: rd.text };
  for (const c of cands) { const k = hit(c); if (k) return { code: k, label: REASONS[k], text: c.text }; }
  return { code: "OT", label: REASONS.OT, text: cands[0]?.text || "" };
}

// ---- follow-up status, stored as one "ret-st:<status>" tag on the Shopify order ----
export const ST_PREFIX = "ret-st:";
export const PRESET = { contacted: "contacted", reorder: "reorder confirm", dontneed: "dont need", rts: "rts", rebooked: "rebooked", waiting: "waiting", notbooked: "not booked" };
export function statusOfTags(tags) {
  const t = (tags || []).find((x) => String(x).toLowerCase().startsWith(ST_PREFIX));
  if (!t) return { key: "", text: "" };
  const text = t.slice(ST_PREFIX.length).trim();
  const key = Object.keys(PRESET).find((k) => PRESET[k] === text.toLowerCase());
  return key ? { key, text: PRESET[key] } : { key: "custom", text };
}
export function tagForStatus(key, text) {
  if (!key) return "";
  if (PRESET[key]) return ST_PREFIX + PRESET[key];
  if (key === "custom") {
    const t = String(text || "").replace(/[,\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
    if (!t) throw new Error("Type the status text first.");
    return ST_PREFIX + t;
  }
  throw new Error("Unknown status");
}
const rebookedAsOf = (tags) => { const t = (tags || []).find((x) => /^rebooked-as:/i.test(x)); return t ? t.slice(t.indexOf(":") + 1) : ""; };

// ---- finding the Shopify order behind each returned parcel (the app tags every booked order TCS-<cn>) ----
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
async function pool(items, n, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; await fn(items[k]); } }));
}
export async function ordersByCn(cns, warnings, deadline) {
  const map = new Map();
  if (!cns.length) return map;
  await Promise.all(stores().map((st) => withStore(st.key, async () => {
    try {
      await pool(chunk(cns, 25), 4, async (b) => {
        if (Date.now() > deadline) return;
        const list = await shop.listOrders("(" + b.map((c) => "tag:TCS-" + c).join(" OR ") + ")", 300);
        for (const o of list) for (const t of o.tags || []) { const m = /^TCS-(\d{6,})$/i.exec(t); if (m && !map.has(m[1])) map.set(m[1], { o, st }); }
      });
    } catch (e) { warnings.push(st.label + ": couldn't read orders (" + e.message + ")"); }
  })));
  return map;
}

// ---- reasons come from TCS tracking, once per parcel (returns never change, so keep them for hours) ----
const reasonCache = new Map();
const REASON_TTL = 6 * 3600e3;
async function reasonsFor(cns, refresh, deadline) {
  const out = new Map(), todo = [];
  for (const cn of cns) { const c = reasonCache.get(cn); if (c && !refresh && Date.now() - c.at < REASON_TTL) out.set(cn, c.r); else todo.push(cn); }
  await pool(todo, 12, async (cn) => {
    if (Date.now() > deadline) return;
    try {
      const d = await tcs.track([cn]);
      const sh = d?.shipmentinfo?.[0] || {};
      const r = { ...reasonOfTrack(d), consignee: sh.consignee || "", dest: sh.destination || "", address: sh.consigneeaddress || sh.consigneeAddress || sh.address || "", phone: sh.consigneephone || sh.consigneeContact || sh.consigneecontact || sh.mobile || "" };
      reasonCache.set(cn, { at: Date.now(), r }); out.set(cn, r);
    } catch { /* shown as "checking" and retried next time */ }
  });
  return out;
}

const pkDay = (iso) => new Date(Date.parse(iso) + 5 * 3600e3).toISOString().slice(0, 10);
// ---- parcels booked outside the app have no TCS-<cn> tag: find their order by consignee name, amount and city ----
const words = (s) => String(s || "").toLowerCase().replace(/[^a-z\u0600-\u06ff0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
const sameCity = (a, b) => { const x = words(a).join(" "), y = words(b).join(" "); return !!x && !!y && (x === y || x.includes(y) || y.includes(x)); };
export function nameScore(a, b) {
  const x = new Set(words(a)), y = new Set(words(b));
  if (!x.size || !y.size) return 0;
  const [small, big] = x.size <= y.size ? [x, y] : [y, x];
  if (![...small].every((w) => big.has(w))) return 0;
  return small.size === big.size ? 2 : small.size >= 2 ? 1 : 0;
}
const amountOf = (o) => { const t = (o.tags || []).map((g) => /^COD-(\d+)$/i.exec(g)?.[1]).find((v) => v !== undefined); return t !== undefined ? Number(t) : Number(o.totalPriceSet?.shopMoney?.amount) || null; };
const shiftDay = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);
const beats = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
// Pure: pick the best order for each parcel. confident = the whole name matches AND the amount is the same.
export function pickLoose(parcels, orders) {
  const out = new Map(), taken = new Set();
  const live = orders.filter((x) => !x.o.cancelledAt && !(x.o.tags || []).some((t) => /^TCS-\d{6,}$/i.test(t)));
  for (const u of parcels) {
    let best = null, bestKey = null;
    for (const x of live) {
      if (taken.has(x.o.id)) continue;
      const od = pkDay(x.o.createdAt);
      if (u.day && (od > shiftDay(u.day, 1) || od < shiftDay(u.day, -21))) continue;
      const ns = nameScore(u.name, x.o.shippingAddress?.name);
      if (!ns) continue;
      const am = u.amount > 0 && amountOf(x.o) === u.amount, ct = sameCity(u.city, x.o.shippingAddress?.city);
      if (!am && !ct) continue;
      const key = [ns, am ? 1 : 0, ct ? 1 : 0, u.day ? -Math.abs((Date.parse(u.day) - Date.parse(od)) / DAY) : 0];
      if (!bestKey || beats(key, bestKey)) { best = x; bestKey = key; }
    }
    if (best) { taken.add(best.o.id); out.set(u.cn, { ...best, loose: { confident: bestKey[0] === 2 && bestKey[1] === 1, how: bestKey[1] ? "name and amount" : "name and city" } }); }
  }
  return out;
}
async function looseMatches(parcels, warnings, deadline) {
  const days = parcels.map((u) => u.day).filter(Boolean).sort();
  if (!parcels.length || !days.length) return new Map();
  const list = [];
  await Promise.all(stores().map((st) => withStore(st.key, async () => {
    try { const r = await shop.listOrdersForMatch(shiftDay(days[0], -21), shiftDay(days[days.length - 1], 1), { deadline }); for (const o of r.orders) list.push({ o, st }); }
    catch (e) { warnings.push(st.label + ": couldn't look for the order by name (" + e.message + ")"); }
  })));
  const picked = pickLoose(parcels, list), out = new Map();
  await Promise.all([...picked].map(async ([cn, x]) => {
    try { const full = await withStore(x.st.key, () => shop.getOrder(x.o.id)); if (full) out.set(cn, { o: full, st: x.st, loose: x.loose }); } catch { /* stays unmatched */ }
  }));
  return out;
}

const bookedIso = (v) => (ISO.test(String(v || "").slice(0, 10)) ? String(v).slice(0, 10) : isoOf(v) || "");

export async function listReturns({ from, to, refresh = false } = {}) {
  if (!ISO.test(from) || !ISO.test(to) || to < from) throw new Error("Pick a valid date range.");
  if (from < START) from = START;
  if (to < from) throw new Error("There is nothing to show before " + START + ".");
  if ((Date.parse(to) - Date.parse(from)) / DAY + 1 > MAX_DAYS) throw new Error("Pick a range of 6 months or less.");
  const deadline = Date.now() + 48000, warnings = [];
  // The range is by the day the parcel was BOOKED. Ask TCS a little further ahead, because a parcel booked on the last day only comes back weeks later.
  const today = pkDay(new Date().toISOString()), reach = new Date(Date.parse(to) + 30 * DAY).toISOString().slice(0, 10);
  const bs = await bulkStatuses(from, reach > today ? today : reach);
  warnings.push(...bs.errors.map((e) => "TCS status list: " + e));
  const rets = bs.rows.filter((r) => bucketOf(r.status_code) === "returned");
  const byCn = await ordersByCn(rets.map((r) => String(r.cn)), warnings, deadline);
  // booking day = when this app booked it on TCS (the fulfilment), else TCS's own booking date, else the order date
  const dayOf = (r, o) => { const f = (o?.fulfillments || []).map((x) => x.createdAt).sort().pop(); return (f && pkDay(f)) || bookedIso(r.booked) || (o?.createdAt ? pkDay(o.createdAt) : ""); };
  const inRange = rets.map((r) => ({ r, o: byCn.get(String(r.cn))?.o, day: dayOf(r, byCn.get(String(r.cn))?.o) })).filter((x) => !x.day || (x.day >= from && x.day <= to));
  const [why, adv] = await Promise.all([
    reasonsFor(inRange.map((x) => String(x.r.cn)), refresh, deadline),
    adviceRts({ refresh }).catch((e) => { warnings.push("Couldn't read the shipper advice sheet, so RTS parcels are not marked from it: " + e.message); return null; }),
  ]);
  if (adv?.errors?.length) warnings.push("Shipper advice sheet: " + adv.errors.slice(0, 3).join("; "));
  const loose = await looseMatches(inRange.filter((x) => !byCn.has(String(x.r.cn))).map((x) => ({ cn: String(x.r.cn), name: why.get(String(x.r.cn))?.consignee || "", city: x.r.city || why.get(String(x.r.cn))?.dest || "", amount: x.r.amount, day: x.day })), warnings, deadline);
  for (const [cn, v] of loose) byCn.set(cn, v);
  for (const x of inRange) { const v = byCn.get(String(x.r.cn)); if (v && !x.o) x.o = v.o; }
  const rows = inRange.map(({ r, o, day }) => {
    const cn = String(r.cn), hit = byCn.get(cn), rz = why.get(cn);
    const st = o ? statusOfTags(o.tags) : { key: "", text: "" }, as = o ? rebookedAsOf(o.tags) : "";
    const items = (o?.lineItems?.nodes || []).map((i) => ({ title: i.title + (i.variantTitle ? " (" + i.variantTitle + ")" : ""), qty: i.quantity }));
    const a = o?.shippingAddress;
    const done = st.key === "rebooked" || !!as, sheet = adv?.map.get(cn);
    const fromSheet = !!sheet && !done;
    return {
      id: o ? tagId(hit.st.key, o.id) : "", store: hit?.st.key || "", storeLabel: hit?.st.label || "", cn, order: o?.name || "", createdAt: o?.createdAt || "",
      booked: day, customer: a?.name || rz?.consignee || "", phone: a?.phone || o?.phone || rz?.phone || "",
      address: [a?.address1, a?.address2].filter(Boolean).join(", ") || rz?.address || "", city: a?.city || r.city || rz?.dest || "",
      items, products: items.map((i) => i.title + " x" + i.qty).join(", "),
      amount: r.amount > 0 ? r.amount : o ? codOf(o) : 0,
      tcsState: r.status_code === "RT" ? "Return in transit" : "Returned",
      reason: rz ? { code: rz.code, label: rz.label, text: rz.text } : null,
      status: done ? { key: "rebooked", text: "rebooked" } : fromSheet ? { key: "rts", text: "rts" } : st, rebookedAs: as,
      rts: fromSheet ? { day: sheet.day || "" } : null, loose: hit?.loose || null,
      asked: !!o && (o.tags || []).includes(ASKED_TAG),
      askedOn: askedOnOf(o?.tags),
      canBook: !!o && !done && !fromSheet && st.key !== "rts" && items.length > 0 && (!hit?.loose || hit.loose.confident),
    };
  }).sort((x, y) => String(y.booked).localeCompare(String(x.booked)) || String(y.order).localeCompare(String(x.order)));
  const waiting = rows.filter((r) => !r.reason).length;
  if (waiting) warnings.push(waiting + " return reason(s) are still loading from TCS. Press Refresh to load the rest.");
  const noOrder = rows.filter((r) => !r.id).length;
  if (noOrder) warnings.push(noOrder + " returned parcel(s) have no Shopify order I can match (booked outside the app, or the name and amount do not match), so they can't be rebooked here.");
  return { rows, warnings, from, to, start: START, reasons: REASONS };
}

// ---- setting the follow-up status ----
export async function setReturnStatus(id, key, text) {
  const { store, gid } = splitId(id);
  const tag = tagForStatus(key, text);
  return withStore(store, async () => {
    const o = await shop.getOrder(gid);
    if (!o) throw new Error("Order not found");
    const old = (o.tags || []).filter((t) => String(t).toLowerCase().startsWith(ST_PREFIX));
    if (old.length) await shop.removeTags(gid, old);
    if (tag) await shop.addTags(gid, [tag]);
    return { ok: true, status: statusOfTags(tag ? [tag] : []) };
  });
}

// ---- Ask customer: a WhatsApp message with Yes / No buttons ----
// Template ch_return_rebook. Yes -> the order is rebooked (confirmed, shows in Waiting to book). No -> status "not booked", no order.
const CUSTOMER_REASON = {
  RD: "the parcel was not accepted when the rider came",
  NH: "nobody was available to receive it",
  NR: "the rider could not reach you by phone",
  BA: "the address was not complete",
  UL: "the rider could not find the address",
  WN: "the phone number on the order was not working",
  CL: "the address was closed when the rider came",
  SH: "the rider could not find you at the address",
  CC: "the delivery was cancelled",
  DM: "the parcel was damaged on the way",
  OA: "the address is outside the TCS delivery area",
  HO: "the parcel could not be delivered in time",
  OT: "TCS could not deliver it",
};
export const customerReason = (code) => CUSTOMER_REASON[code] || CUSTOMER_REASON.OT;
const firstNameOf = (o) => { const n = String(o.shippingAddress?.firstName || o.shippingAddress?.name || "").trim().split(/\s+/)[0] || ""; return n.length >= 2 ? n[0].toUpperCase() + n.slice(1) : "Customer"; };
// Pure: the four values the template needs, in order: name, order number, reason, amount to pay.
export function returnMessageParams(o, code) {
  return [firstNameOf(o), o.name, customerReason(code), Number(codOf(o)).toLocaleString("en-PK")];
}

export const ASKED_TAG = "ret-asked";
export const ASKED_ON = "ret-asked-on:"; // + the Pakistan day the message was last sent
export const askedOnOf = (tags) => (tags || []).map((t) => /^ret-asked-on:(\d{4}-\d{2}-\d{2})$/i.exec(t)?.[1]).filter(Boolean).sort().pop() || "";
export async function sendReturnMessage(id, reasonCode, setStatusText) {
  const { store, gid } = splitId(id);
  return withStore(store, async () => {
    const o = await shop.getOrder(gid);
    if (!o) throw new Error("Order not found in Shopify.");
    if (rebookedAsOf(o.tags)) throw new Error("Already rebooked as " + rebookedAsOf(o.tags) + ".");
    const st = statusOfTags(o.tags).key;
    if (st === "rts") throw new Error("This order is marked RTS. It is not sent again.");
    if (st === "rebooked") throw new Error("This order is already rebooked.");
    const to = waNumber(o);
    if (!to) throw new Error("This order has no valid mobile number for WhatsApp.");
    const n = String(gid).split("/").pop();
    const r = await sendTemplate(to, "ch_return_rebook", returnMessageParams(o, reasonCode),
      ["yes", "no"].map((a, i) => ({ type: "button", sub_type: "quick_reply", index: String(i), parameters: [{ type: "payload", payload: `rb${a}|${store}|${n}` }] })));
    // The status is kept (for example "working"), except when it is empty, waiting or not booked: then it becomes "waiting".
    // setStatusText = the caller picked a status at the same moment (the "working" status sends the message by itself).
    const cur = statusOfTags(o.tags);
    const newTag = setStatusText ? tagForStatus("custom", setStatusText) : ["", "waiting", "notbooked"].includes(cur.key) ? ST_PREFIX + PRESET.waiting : "";
    if (newTag) {
      const old = (o.tags || []).filter((t) => String(t).toLowerCase().startsWith(ST_PREFIX));
      if (old.length) await shop.removeTags(gid, old);
    }
    const askedOn = pkDay(new Date().toISOString());
    const oldDays = (o.tags || []).filter((t) => String(t).toLowerCase().startsWith(ASKED_ON) && t !== ASKED_ON + askedOn);
    if (oldDays.length) await shop.removeTags(gid, oldDays);
    await shop.addTags(gid, [ASKED_TAG, ASKED_ON + askedOn, ...(newTag ? [newTag] : [])]);
    return { ok: true, asked: true, askedOn, status: newTag ? statusOfTags([newTag]) : cur, messageId: r.messages?.[0]?.id || "" };
  });
}

// Customer tapped Yes or No (called from the WhatsApp button handler, already inside the right store).
export async function answerReturn(yes, storeKey, gid) {
  const o = await shop.getOrder(gid);
  if (!o) return { ignored: "order not found" };
  if (rebookedAsOf(o.tags) || statusOfTags(o.tags).key === "rebooked") return { ignored: "already rebooked" };
  if (statusOfTags(o.tags).key === "rts") return { ignored: "marked RTS" };
  if (!yes) { await setReturnStatus(tagId(storeKey, gid), "notbooked", ""); return { notBooked: true }; }
  const r = await rebookReturn(tagId(storeKey, gid));
  return { booked: r.order };
}

// ---- Edit address: fix a bad address (or use the one the customer just gave) before rebooking; the copy is built from the order ----
const ADDR_Q = `query A($id: ID!) { order(id: $id) { id name note phone tags shippingAddress { firstName lastName address1 address2 city province zip countryCodeV2 phone company } } }`;
const ADDR_M = `mutation U($input: OrderInput!) { orderUpdate(input: $input) { order { id shippingAddress { address1 city phone } } userErrors { field message } } }`;
const clean1 = (v, n) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

// Pure: the update we send to Shopify. Names, country and the rest of the address stay as they were.
export function buildAddressUpdate(o, { address, city, phone }, today = new Date().toISOString().slice(0, 10)) {
  const a = o.shippingAddress || {}, addr = clean1(address, 300), cty = clean1(city, 60) || a.city || "", ph = phone ? normPhone(phone) : "";
  if (!addr) throw new Error("Type the new address.");
  if (!cty) throw new Error("Type the city.");
  if (phone && !ph) throw new Error("That phone number does not look right. Use a Pakistani number like 0300 1234567, or leave it empty to keep the old one.");
  const was = [a.address1, a.address2, a.city].filter(Boolean).join(", ");
  const input = {
    id: o.id,
    shippingAddress: { firstName: a.firstName || "", lastName: a.lastName || ".", address1: addr, address2: "", city: cty, countryCode: a.countryCodeV2 || "PK", ...(a.province ? { province: a.province } : {}), ...(a.zip ? { zip: a.zip } : {}), ...(a.company ? { company: a.company } : {}), ...(ph ? { phone: ph } : a.phone ? { phone: a.phone } : {}) },
    note: [o.note, "Address changed " + today + " before rebooking. Was: " + was + (ph ? " (new phone " + ph + ")" : "")].filter(Boolean).join("\n"),
  };
  if (ph) input.phone = ph;
  return { input, address: addr, city: cty, phone: ph || a.phone || o.phone || "" };
}

export async function setReturnAddress(id, body) {
  const { store, gid } = splitId(id);
  return withStore(store, async () => {
    const o = (await shop.gql(ADDR_Q, { id: gid })).order;
    if (!o) throw new Error("Order not found in Shopify.");
    if (rebookedAsOf(o.tags)) throw new Error("This order is already rebooked as " + rebookedAsOf(o.tags) + ". Edit the new order in Shopify instead.");
    const u = buildAddressUpdate(o, body || {});
    const r = (await shop.gql(ADDR_M, { input: u.input })).orderUpdate;
    if (r.userErrors?.length) throw new Error(r.userErrors.map((e) => e.message).join("; "));
    try { await shop.addTags(gid, ["address-edited"]); } catch { /* the address is saved; the tag is only a marker */ }
    return { ok: true, address: u.address, city: u.city, phone: u.phone };
  });
}

// ---- Book this order: a new, confirmed copy of the returned order ----
const ORDER_Q = `query R($id: ID!) { order(id: $id) { id name tags phone note currencyCode cancelledAt
  shippingAddress { firstName lastName address1 address2 city province zip countryCodeV2 phone company }
  shippingLines(first: 5) { nodes { title discountedPriceSet { shopMoney { amount } } } }
  lineItems(first: 50) { nodes { title quantity sku requiresShipping variant { id } discountedUnitPriceSet { shopMoney { amount } } } } } }`;
const MUT = `mutation Create($order: OrderCreateOrderInput!, $options: OrderCreateOptionsInput) {
  orderCreate(order: $order, options: $options) {
    order { id name totalPriceSet { shopMoney { amount } } }
    userErrors { field message code }
  }
}`;
const money = (n, cur) => ({ shopMoney: { amount: Number(n || 0).toFixed(2), currencyCode: cur || "PKR" } });
const numId = (gid) => String(gid).split("/").pop();

// Pure: the order we ask Shopify to create. Same items, same prices (discounts already applied), same address, cash on delivery,
// already confirmed on WhatsApp (so the confirmation message is not sent again) and tagged as a rebooking.
export function buildRebookInput(o) {
  const cur = o.currencyCode || "PKR", a = o.shippingAddress || {};
  const lineItems = (o.lineItems?.nodes || []).map((n) => {
    const price = money(n.discountedUnitPriceSet?.shopMoney?.amount, cur);
    return n.variant?.id ? { variantId: n.variant.id, quantity: n.quantity, priceSet: price }
      : { title: n.title, quantity: n.quantity, priceSet: price, requiresShipping: n.requiresShipping !== false, taxable: false, ...(n.sku ? { sku: n.sku } : {}) };
  });
  const input = {
    currency: cur,
    ...(normPhone(a.phone || o.phone) ? { phone: normPhone(a.phone || o.phone) } : {}),
    tags: [TAG.CONFIRMED, "rebooked", "rebook-of:" + o.name],
    note: "Rebooked from " + o.name + " (returned by TCS)",
    sourceIdentifier: "rebook-" + numId(o.id),
    lineItems,
    financialStatus: "PENDING",
    shippingAddress: { firstName: a.firstName || "", lastName: a.lastName || ".", address1: a.address1 || "", ...(a.address2 ? { address2: a.address2 } : {}), city: a.city || "", ...(a.province ? { province: a.province } : {}), ...(a.zip ? { zip: a.zip } : {}), countryCode: a.countryCodeV2 || "PK", ...(normPhone(a.phone || o.phone) ? { phone: normPhone(a.phone || o.phone) } : {}), ...(a.company ? { company: a.company } : {}) },
  };
  const ship = (o.shippingLines?.nodes || []).filter((s) => Number(s.discountedPriceSet?.shopMoney?.amount) > 0);
  if (ship.length) input.shippingLines = ship.map((s) => ({ title: s.title || "Delivery", priceSet: money(s.discountedPriceSet.shopMoney.amount, cur) }));
  return input;
}

// Find the customer by phone, or create one, so the new order shows the customer's name in Shopify (same idea as the WhatsApp orders).
async function linkCustomer(a, phone) {
  if (!phone) return { id: null, note: "customer not linked: no usable phone number" };
  const run = async () => {
    const f = async () => (await shop.gql(`query F($q: String!) { customers(first: 1, query: $q) { nodes { id } } }`, { q: "phone:" + phone })).customers.nodes[0]?.id || null;
    const found = await f();
    if (found) return found;
    const d = await shop.gql(`mutation M($i: CustomerInput!) { customerCreate(input: $i) { customer { id } userErrors { field message } } }`,
      { i: { firstName: a.firstName || "Customer", ...(a.lastName && a.lastName !== "." ? { lastName: a.lastName } : {}), phone } });
    if (d.customerCreate.customer?.id) return d.customerCreate.customer.id;
    const again = await f();
    if (again) return again;
    throw new Error((d.customerCreate.userErrors || []).map((e) => e.message).join("; ") || "customer not created");
  };
  try {
    try { return { id: await run(), note: "" }; }
    catch (e1) { if (!/access|scope|permission/i.test(e1.message)) throw e1; shop.forgetTokens(); return { id: await run(), note: "" }; }
  } catch (e) {
    return { id: null, note: /access|scope|permission|write_customers|read_customers/i.test(e.message) ? "customer not linked: the app needs the read_customers and write_customers permissions, so the order shows \"No customer\"" : "customer not linked: " + e.message };
  }
}

export async function rebookReturn(id) {
  const { store, gid } = splitId(id);
  return withStore(store, async () => {
    const d = await shop.gql(ORDER_Q, { id: gid });
    const o = d.order;
    if (!o) throw new Error("Order not found in Shopify.");
    const already = rebookedAsOf(o.tags);
    if (already) throw new Error("Already rebooked as " + already + ".");
    if (statusOfTags(o.tags).key === "rts") throw new Error("This order is marked RTS. It is not sent again.");
    const cn = (o.tags || []).map((t) => /^TCS-(\d{6,})$/i.exec(t)?.[1]).find(Boolean);
    if (cn) { const adv = await adviceRts().catch(() => null); if (adv?.map.has(cn)) throw new Error("This parcel is marked RTS in the shipper advice sheet. It is not sent again."); }
    if (!(o.lineItems?.nodes || []).length) throw new Error("This order has no items to copy.");
    const input = buildRebookInput(o);
    const cust = await linkCustomer(o.shippingAddress || {}, input.phone);
    if (cust.id) input.customer = { toAssociate: { id: cust.id } };
    const r = (await shop.gql(MUT, { order: input, options: { inventoryBehaviour: "DECREMENT_IGNORING_POLICY", sendReceipt: false, sendFulfillmentReceipt: false } })).orderCreate;
    if (r.userErrors?.length || !r.order) throw new Error((r.userErrors || []).map((e) => e.message).join("; ") || "Shopify did not create the order.");
    let warning = cust.note;
    try {
      const old = (o.tags || []).filter((t) => String(t).toLowerCase().startsWith(ST_PREFIX));
      if (old.length) await shop.removeTags(gid, old);
      await shop.addTags(gid, [ST_PREFIX + "rebooked", "rebooked-as:" + r.order.name]);
    } catch (e) { warning = [warning, "The new order was created, but the old order could not be marked: " + e.message].filter(Boolean).join(" "); }
    return { ok: true, order: r.order.name, id: tagId(store, r.order.id), total: r.order.totalPriceSet.shopMoney.amount, status: { key: "rebooked", text: "rebooked" }, rebookedAs: r.order.name, warning };
  });
}
