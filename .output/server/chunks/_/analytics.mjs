import { c as useStorage } from './nitro.mjs';

const STORAGE = "visits";
const KEY = "store";
const MAX_RECENT = 60;
const MAX_DAILY_DAYS = 180;
const MAX_VISITORS = 5e3;
const BOT_RE = /bot\b|crawler|spider|\bcrawl\b|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|whatsapp|telegrambot|headlesschrome|lighthouse|gtmetrix|pingdom|uptimerobot|ahrefs|semrush|screaming frog|mj12|dotbot|petalbot|bytespider|yandex|baiduspider|sogou|exabot|ia_archiver|python-requests|python-urllib|aiohttp|httpx|curl\/|wget|libwww|httpclient|okhttp|axios|node-fetch|go-http-client|facebookbot|applebot|duckduckbot/i;
function emptyStore() {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  return {
    totalViews: 0,
    devices: {},
    oses: {},
    browsers: {},
    pages: {},
    daily: {},
    referrers: {},
    visitors: {},
    recent: [],
    startedAt: now,
    updatedAt: now
  };
}
function parseUserAgent(ua = "") {
  const s = (ua || "").toLowerCase();
  if (!s) return { device: "unknown", os: "Unknown", browser: "Unknown" };
  let device = "desktop";
  if (BOT_RE.test(s)) device = "bot";
  else if (/ipad|tablet|playbook|silk|kindle|android(?!.*mobile)/.test(s)) device = "tablet";
  else if (/mobi|iphone|ipod|android.*mobile|windows phone|blackberry|opera mini|iemobile/.test(s)) device = "mobile";
  let os = "Other";
  if (/windows nt 10|windows nt 11/.test(s)) os = "Windows 10/11";
  else if (/windows/.test(s)) os = "Windows";
  else if (/iphone|ipad|ipod/.test(s)) os = "iOS";
  else if (/mac os x|macintosh/.test(s)) os = "macOS";
  else if (/android/.test(s)) os = "Android";
  else if (/cros/.test(s)) os = "ChromeOS";
  else if (/linux/.test(s)) os = "Linux";
  let browser = "Other";
  if (/edg\//.test(s)) browser = "Edge";
  else if (/opr\/|opera/.test(s)) browser = "Opera";
  else if (/samsungbrowser/.test(s)) browser = "Samsung Internet";
  else if (/firefox\/|fxios/.test(s)) browser = "Firefox";
  else if (/chrome\/|crios/.test(s)) browser = "Chrome";
  else if (/safari\//.test(s)) browser = "Safari";
  return { device, os, browser };
}
function bump(map, key, by = 1) {
  if (!key) return;
  map[key] = (map[key] || 0) + by;
}
function normalizePath(p) {
  var _a, _b;
  let path = (_b = (_a = (p || "/").split("?")[0]) == null ? void 0 : _a.split("#")[0]) != null ? _b : "/";
  try {
    path = decodeURIComponent(path);
  } catch {
  }
  if (!path.startsWith("/")) path = "/" + path;
  return path.slice(0, 120) || "/";
}
function referrerHost(ref) {
  if (!ref) return "";
  try {
    return new URL(ref).host || "";
  } catch {
    return "";
  }
}
function hashId(ip, ua, os, browser) {
  const s = `${ip}|${ua}|${os}|${browser}`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "ip-" + (h >>> 0).toString(36);
}
async function readStore() {
  try {
    const parsed = await useStorage(STORAGE).getItem(KEY);
    if (parsed && typeof parsed === "object") {
      return { ...emptyStore(), ...parsed, recent: Array.isArray(parsed.recent) ? parsed.recent : [] };
    }
  } catch {
  }
  return emptyStore();
}
async function writeStore(store) {
  store.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  await useStorage(STORAGE).setItem(KEY, store);
}
let chain = Promise.resolve();
async function recordVisit(input) {
  const { device, os, browser } = parseUserAgent(input.ua || "");
  const path = normalizePath(input.path);
  const ref = referrerHost(input.referrer || "");
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const day = now.slice(0, 10);
  const job = chain.then(async () => {
    const store2 = await readStore();
    if (device === "bot") {
      return { store: store2, counted: false, bot: true };
    }
    store2.totalViews += 1;
    bump(store2.devices, device);
    bump(store2.oses, os);
    bump(store2.browsers, browser);
    bump(store2.pages, path);
    bump(store2.daily, day);
    if (ref) bump(store2.referrers, ref);
    const id = input.visitorId || hashId(input.ip || "", input.ua || "", os, browser);
    const existing = id ? store2.visitors[id] : void 0;
    if (id && existing) {
      existing.lastSeen = now;
      existing.views += 1;
      existing.device = device;
      existing.os = os;
      existing.browser = browser;
    } else if (id && Object.keys(store2.visitors).length < MAX_VISITORS) {
      store2.visitors[id] = { id, firstSeen: now, lastSeen: now, views: 1, device, os, browser };
    }
    store2.recent.unshift({
      time: now,
      path,
      device,
      os,
      browser,
      ref: ref || "direct",
      visitor: id ? id.slice(0, 8) : "\u2014"
    });
    if (store2.recent.length > MAX_RECENT) store2.recent.length = MAX_RECENT;
    const days = Object.keys(store2.daily).sort();
    while (days.length > MAX_DAILY_DAYS) delete store2.daily[days.shift()];
    await writeStore(store2);
    return { store: store2, counted: true, bot: false };
  });
  chain = job.catch(() => {
  });
  const { store, counted, bot } = await job;
  return {
    counted,
    bot,
    totalViews: store.totalViews,
    uniqueVisitors: Object.keys(store.visitors).length,
    today: store.daily[day] || 0
  };
}
function toRows(map, total, limit = 100) {
  return Object.entries(map).map(([label, value]) => ({ label, value, pct: total ? Math.round(value / total * 1e3) / 10 : 0 })).sort((a, b) => b.value - a.value).slice(0, limit);
}
function last14(daily, n = 14) {
  const out = [];
  const base = Date.now();
  for (let i = n - 1; i >= 0; i--) {
    const key = new Date(base - i * 864e5).toISOString().slice(0, 10);
    out.push({ date: key, count: daily[key] || 0 });
  }
  return out;
}
async function getStats() {
  const store = await readStore();
  const total = store.totalViews || 0;
  return {
    startedAt: store.startedAt,
    updatedAt: store.updatedAt,
    totalViews: total,
    uniqueVisitors: Object.keys(store.visitors).length,
    today: store.daily[(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)] || 0,
    devices: toRows(store.devices, total),
    oses: toRows(store.oses, total),
    browsers: toRows(store.browsers, total),
    pages: toRows(store.pages, total, 10),
    referrers: toRows(store.referrers, total, 10),
    daily: last14(store.daily),
    recent: store.recent.slice(0, 25)
  };
}

export { getStats as g, parseUserAgent as p, recordVisit as r };
//# sourceMappingURL=analytics.mjs.map
