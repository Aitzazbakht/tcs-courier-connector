// A map saved in shop metafields. Shopify refuses a JSON value over 128 KB, so a big map is spread over several:
// key, key_2, key_3, ... An entry stays in its part; new ones go to the last part until it is full.
import * as shop from "./shopify.js";

const FILL = 80_000;   // start a new part above this, leaving room for entries to grow
const HARD = 110_000;  // a part that grew past this hands entries to a later one
const size = (k, v) => Buffer.byteLength(JSON.stringify(k) + JSON.stringify(v)) + 2;
const partKey = (key, i) => (i ? `${key}_${i + 1}` : key);

// Throws if any part cannot be read: an empty or partial list would message people twice.
async function read(key) {
  const texts = [];
  for (let i = 0; ; i++) {
    const { value } = await shop.getSetting(partKey(key, i));
    if (value == null) break;
    texts.push(value);
  }
  const map = {}, where = {};
  texts.forEach((t, i) => { for (const [k, v] of Object.entries(JSON.parse(t || "{}"))) { map[k] = v; where[k] = i; } });
  return { map, where, texts };
}

export const loadBig = async (key) => (await read(key)).map;

export async function saveBig(key, map) {
  const { where, texts } = await read(key);
  const parts = texts.map(() => ({ entries: [], bytes: 2 }));
  if (!parts.length) parts.push({ entries: [], bytes: 2 });
  const put = (p, k, n) => { p.entries.push([k, map[k]]); p.bytes += n; };
  const rest = [];
  for (const k of Object.keys(map)) {
    const n = size(k, map[k]), p = parts[where[k]];
    if (p && p.bytes + n <= HARD) put(p, k, n); else rest.push([k, n]);
  }
  for (const [k, n] of rest) {
    if (parts.at(-1).bytes + n > FILL) parts.push({ entries: [], bytes: 2 });
    put(parts.at(-1), k, n);
  }
  // Later parts first, so an entry that moves is saved in its new place before it leaves the old one.
  for (let i = parts.length - 1; i >= 0; i--) {
    const text = JSON.stringify(Object.fromEntries(parts[i].entries));
    if (text !== texts[i]) await shop.setSetting(partKey(key, i), text, "json");
  }
}
