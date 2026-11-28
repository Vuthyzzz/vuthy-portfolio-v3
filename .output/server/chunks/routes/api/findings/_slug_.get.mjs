import { e as defineEventHandler, j as getRouterParam, k as createError } from '../../../_/nitro.mjs';
import { a as findFindingBySlug } from '../../../_/findings.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';

const _slug__get = defineEventHandler((event) => {
  var _a;
  const slug = (_a = getRouterParam(event, "slug")) != null ? _a : "";
  const finding = findFindingBySlug(slug);
  if (!finding) {
    throw createError({
      statusCode: 404,
      statusMessage: "Finding not found",
      data: {
        status: "fail",
        code: "NOT_FOUND",
        message: `No finding matches slug "${slug}"`
      }
    });
  }
  return {
    status: "success",
    code: "OK",
    data: finding
  };
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
