import { defineEventHandler, getQuery } from 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import { f as findings } from '../../_/findings.mjs';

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
