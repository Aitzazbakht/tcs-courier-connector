// Year-end gift to people who already got the earlier 10% offer, against a fake shop.
import test from "node:test";
import assert from "node:assert/strict";
Object.assign(process.env, { SHOPIFY_ACCESS_TOKEN: "t", SHOPIFY_SHOP: "house.myshopify.com", SHOPIFY_SHOP_HERBS: "herbs.myshopify.com", SHOPIFY_CLIENT_ID: "i", SHOPIFY_CLIENT_SECRET: "s", WHATSAPP_TOKEN: "w" });
const { sendBatch, offerState, offerResults, OFFER_ENDS } = await import("../lib/reoffer.js");

const settings = {
  mk_offered: JSON.stringify({ "03001111111": ["THANKS10-BOUGHT", "2026-12-01T00:00:00Z", "A"], "03002222222": ["THANKS10-NOPE", "2026-12-01T00:00:00Z", "A"] }),
  wa_offer_status: JSON.stringify({ 3001111111: { i: "m1", s: "read", a: "2026-12-01T00:00:00Z" } }),
};
let messages = 0;
globalThis.fetch = async (url, init = {}) => {
  const u = String(url), body = init.body && String(init.body).startsWith("{") ? JSON.parse(init.body) : {};
  const json = (d) => new Response(JSON.stringify(d), { headers: { "content-type": "application/json" } });
  if (u.includes("/oauth/")) return json({ access_token: "a" });
  if (u.includes("graph.facebook.com")) return json({ messages: [{ id: "new" + ++messages }] });
  const q = body.query, v = body.variables;
  if (/query S\(/.test(q)) return json({ data: { shop: { id: "gid://shopify/Shop/1", metafield: settings[v.k] ? { value: settings[v.k] } : null } } });
  if (/metafieldsSet/.test(q)) { if (Buffer.byteLength(v.m[0].value) > 131072) return json({ data: { metafieldsSet: { userErrors: [{ message: "Value is too large" }] } } }); settings[v.m[0].key] = v.m[0].value; return json({ data: { metafieldsSet: { userErrors: [] } } }); }
  if (/discountCodeBasicCreate/.test(q)) return json({ data: { discountCodeBasicCreate: { codeDiscountNode: { id: "1" }, userErrors: [] } } });
  if (/primaryDomain/.test(q)) return json({ data: { shop: { primaryDomain: { url: "https://example.test" } } } });
  return json({ data: { orders: { pageInfo: { hasNextPage: false }, nodes: u.includes("herbs.") ? [] : [{ name: "#1", createdAt: "2026-12-05T00:00:00Z", discountCodes: ["THANKS10-BOUGHT"] }] } } });
};

test("earlier recipients get the gift once, and their first offer is kept", { skip: Date.now() >= OFFER_ENDS.getTime() }, async () => {
  const items = ["03001111111", "03002222222"].map((phone) => ({ phone, name: "A", store: "house" }));
  const first = await sendBatch(items, { group: "Again" });
  assert.equal(first.sent, 2, JSON.stringify(first.results));
  const again = await sendBatch(items, { group: "Again" });
  assert.equal(again.sent, 0);
  assert.equal(JSON.parse(settings.mk_offered)["03001111111"][0], "THANKS10-BOUGHT");

  const state = await offerState();
  assert.equal(Object.keys(state.sent).length, 2);
  assert.equal(Object.keys(state.gift).length, 2);
  assert.equal(state.today, 2);

  const res = await offerResults();
  assert.deepEqual(res.bought, ["03001111111"]);
  const old = res.groups.find((g) => g.name === "A");
  assert.equal(old.used, 1);
  assert.equal(old.read || 0, 0); // the number's status now belongs to the gift
  assert.equal(res.groups.find((g) => g.name === "Year-end gift: Again").sent, 2);
});

test("full lists still send: nothing over Shopify's 128 KB is ever written", { skip: Date.now() >= OFFER_ENDS.getTime() }, async () => {
  const fill = (make) => { const m = {}; for (let i = 0; JSON.stringify(m).length < 130000; i++) m["030500" + String(i).padStart(5, "0")] = make(i); return JSON.stringify(m); };
  settings.mk_offered = fill(() => ["THANKS10-AAAAAA", "2026-12-01T00:00:00Z", "A"]);
  settings.mk_gift = fill(() => ["THANKS10-BBBBBB", "2026-12-01T00:00:00Z", "B"]);
  settings.wa_offer_status = fill(() => ({ i: "wamid.x", s: "sent", a: "2026-12-01T00:00:00Z" }));
  const offeredBefore = settings.mk_offered, before = Object.keys(JSON.parse(settings.mk_gift)).length;
  const r = await sendBatch([{ phone: "03050000001", name: "A", store: "house" }, { phone: "03099999999", name: "B", store: "house" }], { cap: 99999, group: "Big" });
  assert.equal(r.sent, 1, JSON.stringify(r.results)); // the first one already has the gift
  assert.equal(settings.mk_offered, offeredBefore); // the earlier list is only read
  assert.equal(Object.keys((await offerState()).gift).length, before + 1);
  assert.ok(settings.mk_gift_2 && settings.wa_offer_status_2);
  const status = { ...JSON.parse(settings.wa_offer_status), ...JSON.parse(settings.wa_offer_status_2) };
  assert.equal(status["3099999999"].s, "sent");
  for (const v of Object.values(settings)) assert.ok(Buffer.byteLength(v) <= 131072);
});

test("a busy Shopify is asked again", async () => {
  const real = globalThis.fetch;
  let tries = 0;
  globalThis.fetch = async (url, init) => (String(url).includes("graphql") && ++tries === 1
    ? new Response(JSON.stringify({ errors: [{ message: "Throttled", extensions: { code: "THROTTLED" } }] }), { headers: { "content-type": "application/json" } })
    : real(url, init));
  try { await offerState(); assert.ok(tries > 1); } finally { globalThis.fetch = real; }
});
