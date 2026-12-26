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
  if (/metafieldsSet/.test(q)) { settings[v.m[0].key] = v.m[0].value; return json({ data: { metafieldsSet: { userErrors: [] } } }); }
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
  assert.equal(old.read, 1); // the gift's delivery status does not replace the earlier offer's
  assert.equal(res.groups.find((g) => g.name === "Year-end gift: Again").sent, 2);
});
