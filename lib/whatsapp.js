// WhatsApp Cloud API helpers.
const GRAPH = "https://graph.facebook.com/v26.0";
export const PHONE_ID = () => process.env.WHATSAPP_PHONE_ID || "1433068773222502";
export const WABA_ID = () => process.env.WHATSAPP_WABA_ID || "1814860402849807";

export async function graph(method, path, body) {
  const token = process.env.WHATSAPP_TOKEN;
  if (!token) throw new Error("WHATSAPP_TOKEN is not set in Vercel yet.");
  const r = await fetch(`${GRAPH}/${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.error) {
    const e = d.error || {};
    throw new Error([e.message, e.error_user_title, e.error_user_msg, e.error_data?.details, e.code && `code ${e.code}`].filter(Boolean).join(" — ") || `HTTP ${r.status}`);
  }
  return d;
}

export const phoneStatus = () =>
  graph("GET", `${PHONE_ID()}?fields=display_phone_number,verified_name,code_verification_status,name_status,status,quality_rating,platform_type,throughput`);

export const register = (pin) => graph("POST", `${PHONE_ID()}/register`, { messaging_product: "whatsapp", pin: String(pin) });

export const subscribeApp = () => graph("POST", `${WABA_ID()}/subscribed_apps`);

// ---------------- Message templates ----------------
// Header picture for the offer template with an image (uploaded in Shopify admin > Content > Files). Override with REORDER_IMAGE_URL.
export const OFFER_IMAGE_URL = () => process.env.REORDER_IMAGE_URL || "https://cdn.shopify.com/s/files/1/0807/3848/4508/files/image888.png?v=1792761279";

const YEAR_END_BODY = {
  type: "BODY",
  text: "Hi {{1}}, thank you for being with Chitral House this year. 🙏\n\nAs our year-end gift to you, here is a one-time 10% off code for your next order: {{2}}\n\nOrder here and your gift is applied automatically: {{3}}\n\nYour code works once, on your whole order, and is valid until {{4}}. Happy New Year! Questions? Just reply to this message.",
  example: { body_text: [["Salman", "THANKS10-AB12CD", "https://chitralhouse.com/discount/THANKS10-AB12CD?redirect=%2F", "31 December 2026, 11:59 pm (Pakistan time)"]] },
};

export const TEMPLATES = [
  { name: "ch_yearend_gift", category: "MARKETING", language: "en", components: [YEAR_END_BODY] },
  { name: "ch_yearend_gift_img", category: "MARKETING", language: "en", components: [{ type: "HEADER", format: "IMAGE" }, YEAR_END_BODY] },
  {
    name: "ch_order_confirm",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Assalam o Alaikum {{1}}! 🌿\nThank you for your Chitral House order {{2}}.\nItems: {{3}}\nAmount (Cash on Delivery): Rs {{4}}\nAddress: {{5}}\nPlease confirm so we can dispatch your parcel today.",
        example: { body_text: [["Salman", "#51125", "20g Pure Shilajit Resin", "2,550", "House 12, Street 3, Peer Colony, Lahore"]] },
      },
      { type: "BUTTONS", buttons: [{ type: "QUICK_REPLY", text: "Confirm order" }, { type: "QUICK_REPLY", text: "Cancel order" }] },
    ],
  },
  {
    name: "ch_order_shipped",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Your Chitral House order {{1}} has been dispatched via TCS 🚚\nTracking number: {{2}}\nAmount to pay at delivery: Rs {{3}}\nThank you for shopping with us.",
        example: { body_text: [["#51125", "173018617641", "2,550"]] },
      },
      { type: "BUTTONS", buttons: [{ type: "URL", text: "Track parcel", url: "https://www.tcsexpress.com/track/{{1}}", example: ["https://www.tcsexpress.com/track/173018617641"] }] },
    ],
  },
  {
    name: "ch_out_for_delivery",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Good news {{1}}! Your Chitral House parcel is out for delivery today with TCS.\nAmount to pay: Rs {{2}}\nPlease keep your phone on, the rider will call you.",
        example: { body_text: [["Salman", "2,550"]] },
      },
    ],
  },
  {
    name: "ch_delivery_issue",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Dear {{1}}, TCS could not deliver your Chitral House parcel today ({{2}}).\nWould you like us to try again?",
        example: { body_text: [["Salman", "customer not at home"]] },
      },
      { type: "BUTTONS", buttons: [{ type: "QUICK_REPLY", text: "Deliver again" }, { type: "QUICK_REPLY", text: "Cancel order" }] },
    ],
  },
  {
    name: "ch_return_rebook",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Dear {{1}}, your Chitral House order {{2}} came back to us because {{3}}.\nAmount to pay at delivery: Rs {{4}}\nDo you still want this order? Tap Yes and we will send it again to the same address. Tap No and we will not send it again.",
        example: { body_text: [["Salman", "#51125", "nobody was available to receive it", "2,550"]] },
      },
      { type: "BUTTONS", buttons: [{ type: "QUICK_REPLY", text: "Yes, send again" }, { type: "QUICK_REPLY", text: "No, thanks" }] },
    ],
  },
  {
    name: "ch_cod_correction",
    category: "UTILITY",
    language: "en",
    components: [
      {
        type: "BODY",
        text: "Dear {{1}}, a correction about your Chitral House order {{2}}.\nOur earlier message showed the amount as Rs 0 by mistake. The correct amount to pay the TCS rider at delivery is Rs {{3}}.\nSorry for the confusion, and thank you for your order.",
        example: { body_text: [["Salman", "#51125", "2,550"]] },
      },
    ],
  },
];

// Meta wants a sample of the header picture uploaded to it before it accepts a template with an image.
async function uploadSample(url) {
  const img = await fetch(url);
  if (!img.ok) throw new Error("Couldn't load the header picture (HTTP " + img.status + ").");
  const bytes = Buffer.from(await img.arrayBuffer());
  const type = (img.headers.get("content-type") || "image/png").split(";")[0];
  const app = await graph("GET", "app");
  const session = await graph("POST", `${app.id}/uploads?file_length=${bytes.length}&file_type=${encodeURIComponent(type)}`);
  const r = await fetch(`${GRAPH}/${session.id}`, {
    method: "POST",
    headers: { Authorization: `OAuth ${process.env.WHATSAPP_TOKEN}`, file_offset: "0" },
    body: bytes,
  });
  const d = await r.json().catch(() => ({}));
  if (!d.h) throw new Error("Couldn't upload the header picture to Meta: " + (d.error?.message || "HTTP " + r.status));
  return d.h;
}

async function withSample(t) {
  if (!t.components.some((c) => c.format === "IMAGE")) return t;
  // A template that already exists needs no new upload.
  if ((await listTemplates()).some((x) => x.name === t.name)) throw new Error("Template already exists");
  const handle = await uploadSample(OFFER_IMAGE_URL());
  return { ...t, components: t.components.map((c) => (c.format === "IMAGE" ? { ...c, example: { header_handle: [handle] } } : c)) };
}

export async function createTemplates(only) {
  const out = [];
  for (const t of TEMPLATES.filter((x) => !only || x.name === only)) {
    try { const r = await graph("POST", `${WABA_ID()}/message_templates`, await withSample(t)); out.push({ name: t.name, ok: true, id: r.id, status: r.status, category: r.category }); }
    catch (e) { out.push({ name: t.name, ok: false, error: e.message }); }
  }
  return out;
}

export async function listTemplates() {
  const r = await graph("GET", `${WABA_ID()}/message_templates?fields=name,status,category,language,rejected_reason&limit=50`);
  return (r.data || []).map((t) => ({ name: t.name, status: t.status, category: t.category, language: t.language, rejected_reason: t.rejected_reason }));
}
