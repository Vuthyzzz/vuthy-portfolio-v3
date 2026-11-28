import { e as defineEventHandler } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';

const health_get = defineEventHandler(() => {
  return { status: "ok" };
});

export { health_get as default };
//# sourceMappingURL=health.get.mjs.map
