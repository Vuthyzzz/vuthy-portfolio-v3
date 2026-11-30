import { _ as _sfc_main$1 } from './SeverityBadge-2TiIfKN1.mjs';
import { defineComponent, resolveDirective, mergeProps, unref, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { m as methodology, c as classification } from './engagement-CZ1Opy_K.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import './server.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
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
  __name: "methodology",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Methodology" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SeverityBadge = _sfc_main$1;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Section 5 \xB7 Approach</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Methodology &amp; Classification</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> A standard six-phase penetration testing methodology mapped to the OWASP Web Security Testing Guide (WSTG) and OWASP API Security Top 10 (2023), from an internal attacker perspective. </p></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Six Phases</div><h2>How Each Assessment Runs</h2></div><div class="card" style="${ssrRenderStyle({ "padding": "8px 28px" })}"><!--[-->`);
      ssrRenderList(unref(methodology), (m, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: m.title,
          class: "method-step"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60, "left")))}><div class="idx">${ssrInterpolate(i + 1)}</div><div><h3>${ssrInterpolate(m.title)}</h3><p>${ssrInterpolate(m.desc)}</p></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Classification Definition</div><h2>Severity Levels &amp; CVSS v3.1</h2><p>The severity levels and corresponding CVSS v3.1 score ranges used throughout every report.</p></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table><thead><tr><th>Level</th><th>Score Range</th><th>Description</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(classification), (c) => {
        _push(`<tr><td>`);
        _push(ssrRenderComponent(_component_SeverityBadge, {
          severity: c.level
        }, null, _parent));
        _push(`</td><td class="mono">${ssrInterpolate(c.range)}</td><td>${ssrInterpolate(c.desc)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div${ssrRenderAttrs(mergeProps({
        class: "callout",
        style: { "margin-top": "24px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}><b>Guidance references:</b> OWASP WSTG \xB7 OWASP API Security Top 10 (2023) \xB7 OWASP ASVS v4.0.3 \xB7 MITRE ATT&amp;CK \xB7 CVSS v3.1. Findings are scored at the point in time of testing. </div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/methodology.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=methodology-B3VCKu4b.mjs.map
