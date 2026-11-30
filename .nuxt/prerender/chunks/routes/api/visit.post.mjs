import { defineEventHandler, readBody, getRequestIP, getHeader } from 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import { r as recordVisit } from '../../_/analytics.mjs';
import '../../_/nitro.mjs';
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

const visit_post = defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}));
  const result = await recordVisit({
    path: typeof (body == null ? void 0 : body.path) === "string" ? body.path : "/",
    referrer: typeof (body == null ? void 0 : body.referrer) === "string" ? body.referrer : "",
    visitorId: typeof (body == null ? void 0 : body.visitorId) === "string" ? body.visitorId : "",
    screen: typeof (body == null ? void 0 : body.screen) === "string" ? body.screen : "",
    language: typeof (body == null ? void 0 : body.language) === "string" ? body.language : "",
    ua: getHeader(event, "user-agent") || "",
    ip: getRequestIP(event, { xForwardedFor: true }) || ""
  });
  return { status: "success", code: "OK", data: result };
});

export { visit_post as default };
//# sourceMappingURL=visit.post.mjs.map
