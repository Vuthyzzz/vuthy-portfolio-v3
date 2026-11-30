import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { _ as _sfc_main$1 } from './SeverityBadge-2TiIfKN1.mjs';
import { defineComponent, computed, ref, watch, resolveDirective, unref, withCtx, createTextVNode, mergeProps, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrGetDirectiveProps, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderList } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { b as findFindingBySlug } from './findings-DmHS2FR5.mjs';
import { d as useRoute, c as createError } from './server.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/destr/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/hookable/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/node-mock-http/dist/index.mjs';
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
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/devalue/index.js';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/utils.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/plugins.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unctx/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const finding = computed(() => findFindingBySlug(String(route.params.slug)));
    const imgFailed = ref(false);
    watch(() => route.params.slug, () => {
      imgFailed.value = false;
    });
    useHead({
      title: () => {
        const f = finding.value;
        if (!f) return "Finding not found";
        return f.ref ? `${f.ref}. ${f.title}` : f.title;
      }
    });
    if (!finding.value) {
      throw createError({ statusCode: 404, statusMessage: "Finding not found", fatal: true });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_SeverityBadge = _sfc_main$1;
      const _directive_reveal = resolveDirective("reveal");
      if (unref(finding)) {
        _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div class="breadcrumb">`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/project" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u2190 All findings`);
            } else {
              return [
                createTextVNode("\u2190 All findings")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>`);
        if (unref(finding).ref) {
          _push(`<!--[-->Finding ${ssrInterpolate(unref(finding).ref)} \xB7 <!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`${ssrInterpolate(unref(finding).host)}</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 70, "down"))}>${ssrInterpolate(unref(finding).title)}</h1><div${ssrRenderAttrs(mergeProps({ style: { "display": "flex", "gap": "12px", "flex-wrap": "wrap", "margin-top": "14px" } }, ssrGetDirectiveProps(_ctx, _directive_reveal, 150, "up")))}>`);
        _push(ssrRenderComponent(_component_SeverityBadge, {
          severity: unref(finding).severity
        }, null, _parent));
        _push(`<span class="filter-btn" style="${ssrRenderStyle({ "cursor": "default" })}">${ssrInterpolate(unref(finding).cvss)}</span><span class="filter-btn" style="${ssrRenderStyle({ "cursor": "default" })}">CWE: ${ssrInterpolate(unref(finding).cwe)}</span></div></div></section><section class="section"><div class="container" style="${ssrRenderStyle({ "max-width": "860px" })}"><div${ssrRenderAttrs(mergeProps({
          class: "table-wrap",
          style: { "margin-bottom": "30px" }
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table class="kv-table"><tbody>`);
        if (unref(finding).ref) {
          _push(`<tr><td>Reference</td><td>${ssrInterpolate(unref(finding).ref)}</td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<tr><td>Severity</td><td>`);
        _push(ssrRenderComponent(_component_SeverityBadge, {
          severity: unref(finding).severity
        }, null, _parent));
        _push(`</td></tr><tr><td>Affected Host</td><td class="mono">${ssrInterpolate(unref(finding).host)}</td></tr><tr><td>CVSS</td><td>${ssrInterpolate(unref(finding).cvss)}</td></tr><tr><td>CWE</td><td>${ssrInterpolate(unref(finding).cwe)}</td></tr><tr><td>MITRE ATT&amp;CK</td><td>${ssrInterpolate(unref(finding).mitre)}</td></tr></tbody></table></div><div${ssrRenderAttrs(mergeProps({ class: "detail-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><h3>Description</h3><p>${ssrInterpolate(unref(finding).description)}</p></div><div${ssrRenderAttrs(mergeProps({ class: "detail-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60, "up")))}><h3>Risk</h3><p>${ssrInterpolate(unref(finding).risk)}</p></div><div${ssrRenderAttrs(mergeProps({ class: "detail-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60, "up")))}><h3>Evidence</h3><div class="callout warn"><span class="mono">${ssrInterpolate(unref(finding).evidence)}</span></div>`);
        if (unref(finding).img && !unref(imgFailed)) {
          _push(`<figure class="evidence-shot"><a${ssrRenderAttr("href", unref(finding).img)} target="_blank" rel="noopener noreferrer"><img${ssrRenderAttr("src", unref(finding).img)}${ssrRenderAttr("alt", `Evidence capture \u2014 ${unref(finding).title}`)} loading="lazy" decoding="async"></a><figcaption>Evidence capture \xB7 ${ssrInterpolate(unref(finding).title)} \u2014 click to open full size</figcaption></figure>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div${ssrRenderAttrs(mergeProps({ class: "detail-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60, "up")))}><h3>Recommendation</h3><ul class="check-list"><!--[-->`);
        ssrRenderList(unref(finding).recommendation, (r, i) => {
          _push(`<li>${ssrInterpolate(r)}</li>`);
        });
        _push(`<!--]--></ul></div><div${ssrRenderAttrs(mergeProps({ style: { "display": "flex", "gap": "14px", "margin-top": "26px", "flex-wrap": "wrap" } }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/project",
          class: "btn btn-outline"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u2190 Back to findings`);
            } else {
              return [
                createTextVNode("\u2190 Back to findings")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/aboutme",
          class: "btn btn-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Executive Report \u2192`);
            } else {
              return [
                createTextVNode("Executive Report \u2192")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></section></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/findings/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-DtwkGmou.mjs.map
