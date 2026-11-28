import { e as defineEventHandler } from '../../_/nitro.mjs';
import { g as getStats } from '../../_/analytics.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';

const stats_get = defineEventHandler(async () => {
  const data = await getStats();
  return { status: "success", code: "OK", data };
});

export { stats_get as default };
//# sourceMappingURL=stats.get.mjs.map
