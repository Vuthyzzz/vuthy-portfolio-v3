import { e as defineEventHandler, r as readBody, g as getRequestIP, h as getHeader } from '../../_/nitro.mjs';
import { r as recordVisit } from '../../_/analytics.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';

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
