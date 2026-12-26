import test from "node:test";
import assert from "node:assert/strict";
import { TEMPLATES, createTemplates } from "../lib/whatsapp.js";
import { OFFER_ENDS, OFFER_ENDS_TEXT, sendBatch } from "../lib/reoffer.js";

test("year-end gift ends 31 December 2026, 11:59 pm Pakistan time", () => {
  assert.equal(OFFER_ENDS.toISOString(), "2026-12-31T18:59:59.000Z");
  assert.match(OFFER_ENDS_TEXT, /^31 December 2026, 11:59 pm/);
});

test("both gift templates keep the four variables in order", () => {
  for (const name of ["ch_yearend_gift", "ch_yearend_gift_img"]) {
    const body = TEMPLATES.find((t) => t.name === name).components.find((c) => c.type === "BODY");
    assert.deepEqual(body.text.match(/\{\{\d\}\}/g), ["{{1}}", "{{2}}", "{{3}}", "{{4}}"]);
    assert.equal(body.example.body_text[0].length, 4);
  }
});

test("nothing is sent once the gift has ended", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: OFFER_ENDS.getTime() + 1000 });
  await assert.rejects(sendBatch([{ phone: "03001234567", name: "A", store: "house" }]), /ended/);
});

test("the picture template is submitted with an uploaded sample", async (t) => {
  process.env.WHATSAPP_TOKEN = "test";
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, opt = {}) => {
    calls.push({ url: String(url), opt });
    const json = (d) => new Response(JSON.stringify(d), { headers: { "content-type": "application/json" } });
    if (String(url).includes("cdn.shopify.com")) return new Response("png", { headers: { "content-type": "image/png" } });
    if (String(url).includes("/message_templates?")) return json({ data: [] });
    if (String(url).endsWith("/app")) return json({ id: "123" });
    if (String(url).includes("/123/uploads")) return json({ id: "upload:abc" });
    if (String(url).endsWith("/upload:abc")) return json({ h: "HANDLE" });
    return json({ id: "t1", status: "PENDING" });
  });
  const [out] = await createTemplates("ch_yearend_gift_img");
  assert.equal(out.ok, true, out.error);
  const sent = JSON.parse(calls.at(-1).opt.body);
  assert.deepEqual(sent.components[0].example, { header_handle: ["HANDLE"] });
});
