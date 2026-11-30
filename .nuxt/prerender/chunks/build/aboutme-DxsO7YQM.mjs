import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { defineComponent, computed, ref, resolveDirective, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { s as scope, e as execSummary, a as topofmyskills, b as assessmentDetails, o as objectives, l as limitations } from './engagement-CZ1Opy_K.mjs';
import { s as severityOrder, f as findings } from './findings-DmHS2FR5.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import './server.mjs';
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
  __name: "aboutme",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Executive Report" });
    const testingSummary = computed(
      () => scope.map((host) => {
        const hostKey = host.host.split("/")[0];
        const counts = severityOrder.map((s) => findings.filter((f) => f.host === hostKey && f.severity === s).length);
        return { target: host.host, counts };
      })
    );
    useHead({ title: "Findings" });
    const sevFilter = ref("All");
    const hostFilter = ref("All");
    computed(() => ["All", ...new Set(findings.map((f) => f.host))]);
    computed(() => {
      return findings.filter((f) => {
        const okSev = sevFilter.value === "All" || f.severity === sevFilter.value;
        const okHost = hostFilter.value === "All" || f.host === hostFilter.value;
        return okSev && okHost;
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_reveal = resolveDirective("reveal");
      const _directive_tilt3d = resolveDirective("tilt3d");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Information Technology</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>ABOUT ME</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> Life in High School &amp; University is a journey of self-discovery, growth, and learning. It is a time to explore new ideas, develop skills, and build relationships that will last a lifetime. </p></div></section><section class="section"><div class="container"><div class="grid grid-2" style="${ssrRenderStyle({ "align-items": "start" })}"><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left"))}><div class="detail-block"><h3>Introduction My self</h3><!--[-->`);
      ssrRenderList(unref(execSummary), (p, i) => {
        _push(`<p style="${ssrRenderStyle({ "margin-bottom": "14px" })}">${ssrInterpolate(p)}</p>`);
      });
      _push(`<!--]--></div><div class="detail-block"><h3>Top of My Skills</h3><ul class="check-list"><!--[-->`);
      ssrRenderList(unref(topofmyskills), (tv) => {
        _push(`<li>${ssrInterpolate(tv)}</li>`);
      });
      _push(`<!--]--></ul></div></div><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right"))}><div class="detail-block"><h3>My Certificates</h3></div><div class="table-wrap"><table><thead><tr><th>Type of Certificate</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(testingSummary), (t) => {
        _push(`<tr style="${ssrRenderStyle({ "font-weight": "600" })}"><td><b>${ssrInterpolate(t.target)}</b></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div${ssrRenderAttrs(mergeProps({
        class: "callout",
        style: { "margin-top": "22px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}> Mind set is everything. With the right mindset, you can achieve anything you set your mind to. Believe in yourself, stay positive, and never give up on your dreams. </div></div></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Dev</div><h2> Type of Certificates</h2><p>Both API hosts resolve to the same IP (192.168.70.102); each was tested independently over HTTPS via SNI/Host-header routing.</p></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table><thead><tr><th>Type of Certificate</th><th>Total</th><th>Role</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(scope), (h) => {
        _push(`<tr><td><code>${ssrInterpolate(h.host)}</code></td><td class="mono">${ssrInterpolate(h.number)}</td><td>${ssrInterpolate(h.type)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Assessment Details</div><h2>Engagement Parameters</h2></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table class="kv-table"><tbody><!--[-->`);
      ssrRenderList(unref(assessmentDetails), (a) => {
        _push(`<tr><td>${ssrInterpolate(a.label)}</td><td>${ssrInterpolate(a.value)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div class="grid grid-2" style="${ssrRenderStyle({ "margin-top": "36px", "align-items": "start" })}"><div${ssrRenderAttrs(mergeProps({ class: "card" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><h3>Objectives</h3><ul class="check-list"><!--[-->`);
      ssrRenderList(unref(objectives), (o) => {
        _push(`<li>${ssrInterpolate(o)}</li>`);
      });
      _push(`<!--]--></ul></div><div${ssrRenderAttrs(mergeProps({ class: "card" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><h3>Limitations</h3><ul class="check-list"><!--[-->`);
      ssrRenderList(unref(limitations), (l, i) => {
        _push(`<li>${ssrInterpolate(l)}</li>`);
      });
      _push(`<!--]--></ul></div></div><div${ssrRenderAttrs(mergeProps({ style: { "margin-top": "32px", "display": "flex", "gap": "14px", "flex-wrap": "wrap" } }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/project",
        class: "btn btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Review All Findings \u2192`);
          } else {
            return [
              createTextVNode("Review All Findings \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/methodology",
        class: "btn btn-outline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Methodology &amp; Classification`);
          } else {
            return [
              createTextVNode("Methodology & Classification")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/aboutme.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=aboutme-DxsO7YQM.mjs.map
