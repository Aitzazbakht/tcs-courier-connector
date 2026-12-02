// The OAuth callbacks are public. Their redirect carries the private page key, so it must only happen with a valid signed state.
import test from "node:test";
import assert from "node:assert/strict";

Object.assign(process.env, { CONNECTOR_KEY: "secret-page-key", META_APP_SECRET: "m", GOOGLE_CLIENT_ID: "g", GOOGLE_CLIENT_SECRET: "gs", KV_REST_API_URL: "https://kv.invalid", KV_REST_API_TOKEN: "t" });
const { default: handler } = await import("../api/orders.js");
const meta = await import("../lib/meta.js");
const google = await import("../lib/google.js");

async function hit(query) {
  const out = { code: 200, headers: {}, body: "" };
  const res = {
    setHeader(k, v) { out.headers[k] = v; }, status(c) { out.code = c; return this; },
    send(b) { out.body = String(b); return this; }, json(o) { out.body = JSON.stringify(o); return this; },
    writeHead(c, h) { out.code = c; Object.assign(out.headers, h); return this; }, end() { return this; },
  };
  await handler({ method: "GET", url: "/api/orders?" + query, headers: {} }, res);
  return out;
}

for (const [cb, lib] of [["metacb", meta], ["googlecb", google]]) {
  test(cb + ": a visitor without a valid state never sees the page key", async () => {
    for (const q of ["", "&error=access_denied", "&code=x", "&error=x&state=forged"]) {
      const r = await hit(cb + "=1" + q);
      assert.equal(r.code, 400);
      assert.ok(!JSON.stringify(r).includes("secret-page-key"));
    }
  });
  test(cb + ": a cancelled sign-in that we started still returns to the app", async () => {
    const r = await hit(cb + "=1&error=access_denied&state=" + encodeURIComponent(lib.makeState()));
    assert.equal(r.code, 302);
    assert.match(r.headers.Location, /secret-page-key.*denied#connections$/);
  });
}
