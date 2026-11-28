import { e as defineEventHandler, i as getQuery } from '../../_/nitro.mjs';
import { f as findings } from '../../_/findings.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';

const findings_get = defineEventHandler((event) => {
  const query = getQuery(event);
  const sev = typeof query.severity === "string" ? query.severity : "";
  const host = typeof query.host === "string" ? query.host : "";
  let list = findings;
  if (sev) list = list.filter((f) => f.severity === sev);
  if (host) list = list.filter((f) => f.host === host);
  return {
    status: "success",
    code: "OK",
    data: list,
    count: list.length,
    total: findings.length,
    query: { severity: sev || void 0, host: host || void 0 }
  };
});

export { findings_get as default };
//# sourceMappingURL=findings.get.mjs.map
