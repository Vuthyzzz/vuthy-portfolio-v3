import { defineEventHandler, readBody, getRequestIP, setResponseStatus, getHeader } from 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import { a as useStorage } from '../../_/nitro.mjs';
import { p as parseUserAgent } from '../../_/analytics.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/destr/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/hookable/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ofetch/dist/node.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/node-mock-http/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/drivers/fs.mjs';
import 'file:///E:/1.%20Information%202026/portfolio/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ohash/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/klona/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/defu/dist/defu.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/scule/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/pathe/dist/index.mjs';

const MOUNT = "messages";
const KEY = "store";
const MAX_ITEMS = 1e3;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function emptyMessages() {
  return { items: [], updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
}
async function readMessages() {
  try {
    const parsed = await useStorage(MOUNT).getItem(KEY);
    if (parsed && Array.isArray(parsed.items)) return { ...emptyMessages(), ...parsed };
  } catch {
  }
  return emptyMessages();
}
async function writeMessages(store) {
  store.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  await useStorage(MOUNT).setItem(KEY, store);
}
async function saveMessage(msg) {
  const store = await readMessages();
  store.items.unshift(msg);
  if (store.items.length > MAX_ITEMS) store.items.length = MAX_ITEMS;
  await writeMessages(store);
}
function clean(v, max) {
  return typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
}
function validateContact(input) {
  const name = clean(input.name, 80);
  const email = typeof input.email === "string" ? input.email.trim().slice(0, 120) : "";
  const subject = clean(input.subject, 120);
  const message = typeof input.message === "string" ? input.message.trim().slice(0, 5e3) : "";
  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please write a message (at least 10 characters).";
  return { ok: Object.keys(errors).length === 0, errors, value: { name, email, subject, message } };
}
function hashIp(ip) {
  let h = 2166136261;
  for (let i = 0; i < ip.length; i++) {
    h ^= ip.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "ip-" + (h >>> 0).toString(36);
}
function messageId() {
  return "msg-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}
const WINDOW_MS = 10 * 60 * 1e3;
const MAX_PER_WINDOW = 5;
const hits = /* @__PURE__ */ new Map();
function rateLimited(ip) {
  const key = ip || "unknown";
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5e3) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return false;
}

const contact_post = defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}));
  if (typeof (body == null ? void 0 : body.company) === "string" && body.company.trim() !== "") {
    return { status: "success", code: "OK", data: { received: true } };
  }
  const ip = getRequestIP(event, { xForwardedFor: true }) || "";
  if (rateLimited(ip)) {
    setResponseStatus(event, 429);
    return {
      status: "error",
      code: "RATE_LIMITED",
      message: "Too many messages sent. Please try again a little later.",
      errors: {}
    };
  }
  const check = validateContact(body);
  if (!check.ok) {
    setResponseStatus(event, 422);
    return {
      status: "error",
      code: "VALIDATION",
      message: "Please check the highlighted fields.",
      errors: check.errors
    };
  }
  const ua = getHeader(event, "user-agent") || "";
  const { device, os, browser } = parseUserAgent(ua);
  let source = "";
  if (typeof (body == null ? void 0 : body.referrer) === "string" && body.referrer) {
    try {
      source = new URL(body.referrer).host;
    } catch {
      source = "";
    }
  }
  const id = messageId();
  await saveMessage({
    id,
    time: (/* @__PURE__ */ new Date()).toISOString(),
    name: check.value.name,
    email: check.value.email,
    subject: check.value.subject || "(no subject)",
    message: check.value.message,
    device,
    os,
    browser,
    source: source || "direct",
    ip: hashIp(ip)
  });
  return { status: "success", code: "OK", data: { received: true, id } };
});

export { contact_post as default };
//# sourceMappingURL=contact.post.mjs.map
