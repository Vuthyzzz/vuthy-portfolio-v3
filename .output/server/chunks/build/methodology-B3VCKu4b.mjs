import { _ as _sfc_main$1 } from './SeverityBadge-2TiIfKN1.mjs';
import { defineComponent, resolveDirective, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { m as methodology, c as classification } from './engagement-CZ1Opy_K.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'anymatch';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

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
