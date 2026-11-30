import { defineEventHandler, getRouterParam, createError } from 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import { a as findFindingBySlug } from '../../../_/findings.mjs';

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
