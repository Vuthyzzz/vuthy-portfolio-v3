import { _ as _sfc_main$2 } from './SeverityBadge-2TiIfKN1.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { defineComponent, computed, ref, resolveDirective, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderList, ssrInterpolate, ssrRenderStyle, ssrRenderComponent, ssrRenderClass, ssrRenderAttr } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { f as findings, a as findingSlug } from './findings-DmHS2FR5.mjs';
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

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "FindingCard",
  __ssrInlineRender: true,
  props: {
    finding: {}
  },
  setup(__props) {
    const props = __props;
    const slug = computed(() => findingSlug(props.finding));
    const imgFailed = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SeverityBadge = _sfc_main$2;
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_tilt3d = resolveDirective("tilt3d");
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "card finding-card" }, _attrs, ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}>`);
      if (__props.finding.img && !unref(imgFailed)) {
        _push(`<figure class="finding-thumb"><img${ssrRenderAttr("src", __props.finding.img)}${ssrRenderAttr("alt", `Evidence preview \u2014 ${__props.finding.title}`)} loading="lazy" decoding="async"></figure>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="top"><span class="ref">`);
      if (__props.finding.ref) {
        _push(`<!--[-->Ref ${ssrInterpolate(__props.finding.ref)} \xB7 <!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`CWE ${ssrInterpolate(__props.finding.cwe)}</span>`);
      _push(ssrRenderComponent(_component_SeverityBadge, {
        severity: __props.finding.severity
      }, null, _parent));
      _push(`</div><h3>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/findings/${unref(slug)}`
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(__props.finding.title)}`);
          } else {
            return [
              createTextVNode(toDisplayString(__props.finding.title), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</h3><div class="meta"><span class="host">${ssrInterpolate(__props.finding.host)}</span><span>${ssrInterpolate(__props.finding.cvss)}</span><span>${ssrInterpolate(__props.finding.mitre)}</span></div><p>${ssrInterpolate(__props.finding.risk)}</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/findings/${unref(slug)}`,
        class: "btn btn-outline",
        style: { "align-self": "flex-start" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Read finding \u2192 `);
          } else {
            return [
              createTextVNode(" Read finding \u2192 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</article>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FindingCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const apiHosts = [
  {
    host: "prd-collection-api.jaccs.com.kh",
    ip: "192.168.70.102",
    role: "Collection Backend Middleware \u2014 NestJS + Express, global JWT middleware"
  },
  {
    host: "prd-api-dx.jaccs.com.kh",
    ip: "192.168.70.102",
    role: "Digital Experience Gateway \u2014 Nitro/Nuxt API layer"
  }
];
const apiTechStack = [
  { label: "Framework", value: "NestJS + Express (JWT middleware) \u2014 Collection Backend Middleware" },
  { label: "Framework", value: "Nitro/Nuxt API layer \u2014 Digital Experience Gateway" },
  { label: "AuthN", value: "JWT (Bearer) via global middleware" },
  { label: "Routing", value: "/v1/api/* \u2014 versioned REST prefixes" },
  { label: "Error convention", value: '{ "status": "fail", "code": ..., "data": ..., "message": ... }' }
];
const owaspApiTop10 = [
  { rank: "API1", name: "Broken Object Level Authorization", status: "Not Testable", notes: "No client-provided credentials \u2014 BOLA requires multiple user accounts to validate object-level access." },
  { rank: "API2", name: "Broken Authentication", status: "Tested", notes: "JWT gates probed \u2014 identified trailing-slash middleware bypass (8.2) and 500-instead-of-401 handling (8.7)." },
  { rank: "API3", name: "Broken Object Property Level Authorization", status: "Not Testable", notes: "Mass-assignment / property-level checks could not be validated without an authenticated session." },
  { rank: "API4", name: "Unrestricted Resource Consumption", status: "Not Tested", notes: "Rate-limit / DoS testing was out of scope (no load testing per Rules of Engagement)." },
  { rank: "API5", name: "Broken Function Level Authorization", status: "Not Testable", notes: "Admin/function-level endpoints could not be enumerated without credentials." },
  { rank: "API6", name: "Unrestricted Business Flow", status: "Limited", notes: "Business-flow abuse could only be partially assessed from an unauthenticated vantage point." },
  { rank: "API7", name: "Server Side Request Forgery", status: "Tested", notes: "No unauthenticated input points were found that reached the origin during the test window." },
  { rank: "API8", name: "Security Misconfiguration", status: "Tested", notes: "Headers, HTTP methods, error handling, TLS/HSTS and diagnostic exposure reviewed across both API hosts." },
  { rank: "API9", name: "Improper Inventory Management", status: "Tested", notes: 'Root path, /robots.txt and versioned prefixes enumerated \u2014 found unauthenticated diagnostics on "/" (8.1).' },
  { rank: "API10", name: "Unsafe Consumption of APIs", status: "N/A", notes: "Server-side integration endpoints were not reachable unauthenticated during the assessment." }
];
const targetPayloads = [
  {
    label: "401 \u2014 Missing authentication (target state)",
    note: "Finding 8.2 / 8.7: missing or invalid JWT should return 401 with the app\u2019s existing fail convention, instead of the current 500 / INTERNAL_ERROR fallthrough.",
    accent: "ok",
    json: `{
  "status": "fail",
  "code": "UNAUTHORIZED",
  "data": null,
  "message": "Authentication required."
}`
  },
  {
    label: "404 \u2014 Unknown endpoint (confirmed working convention)",
    note: "The same API family already returns proper fail responses for unknown endpoints \u2014 the JWT check should be routed through this handler.",
    accent: "mid",
    json: `{
  "status": "fail",
  "code": "UNKNOWN_ENDPOINT",
  "data": null,
  "message": "Route not found."
}`
  },
  {
    label: "200 \u2014 Public liveness check (recommended only payload)",
    note: 'Finding 8.1: if "/" is intended as a health check, it should return a minimal, non-identifying payload \u2014 no serverName / serverIp / appName.',
    accent: "ok",
    json: `{ "status": "ok" }`
  }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "project",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "API Security" });
    const apiFindings = computed(() => findings.filter((f) => f.host.includes("api")));
    const statusClass = (s) => {
      var _a;
      return (_a = {
        "Not Testable": "sev-critical",
        "Not Tested": "sev-high",
        "Limited": "sev-medium",
        "Tested": "sev-low",
        "Covered": "sev-info",
        "N/A": "sev-info"
      }[s]) != null ? _a : "sev-info";
    };
    const demos = [
      { id: "health", method: "GET", path: "/api/health", expect: '200 \xB7 { "status": "ok" }', desc: "Minimal, non-identifying liveness payload \u2014 exactly what finding 8.1 recommends." },
      { id: "findings", method: "GET", path: "/api/findings?severity=Medium", expect: "200 \xB7 list filtered by severity", desc: "Queryable findings endpoint with severity / host filters." },
      { id: "one", method: "GET", path: "/api/findings/8-3-hsts-present-but-disabled", expect: "200 \xB7 single finding", desc: "Single-resource lookup by slug." },
      { id: "missing", method: "GET", path: "/api/findings/nope", expect: "404 \xB7 structured fail body", desc: "Unknown resource returns 404 with the app\u2019s fail convention \u2014 no 500s." },
      { id: "engagement", method: "GET", path: "/api/engagement", expect: "200 \xB7 engagement meta", desc: "Exec summary, scope, methodology & classification as JSON." }
    ];
    const liveOutput = ref("");
    const activeIdx = ref(0);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FindingCard = _sfc_main$1;
      const _directive_reveal = resolveDirective("reveal");
      const _directive_tilt3d = resolveDirective("tilt3d");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Section 8 \xB7 API Findings + OWASP API Security Top 10</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>API Security Assessment</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> Two backend API hosts tested independently over TLS (SNI/Host-header routing) without client credentials \u2014 JWT middleware analysis, routing gaps, error handling and configuration hardening, mapped to the OWASP API Security Top 10 (2023). </p></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Attack Surface</div><h2>In-Scope API Hosts</h2><p>Both API hosts resolve to the same internal IP (192.168.70.102) and were addressed individually by hostname to avoid conflating the two virtual hosts.</p></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table><thead><tr><th>Hostname</th><th>Internal IP</th><th>Role</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(apiHosts), (h) => {
        _push(`<tr><td><code>${ssrInterpolate(h.host)}</code></td><td class="mono">${ssrInterpolate(h.ip)}</td><td>${ssrInterpolate(h.role)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div class="grid grid-3" style="${ssrRenderStyle({ "margin-top": "32px" })}"><!--[-->`);
      ssrRenderList(unref(apiTechStack), (t, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: t.label + t.value,
          class: "card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 80, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><span class="ref mono" style="${ssrRenderStyle({ "font-size": "12px", "color": "var(--muted)" })}">${ssrInterpolate(t.label)}</span><p style="${ssrRenderStyle({ "margin-top": "6px", "color": "var(--text)" })}">${ssrInterpolate(t.value)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Validated on API Hosts</div><h2>API Findings</h2></div><div class="grid grid-2"><!--[-->`);
      ssrRenderList(unref(apiFindings), (f, i) => {
        _push(ssrRenderComponent(_component_FindingCard, mergeProps({
          key: f.title,
          finding: f
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70, "up")), null, _parent));
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Coverage</div><h2>OWASP API Security Top 10 (2023)</h2><p>How each category was handled during the unauthenticated internal assessment.</p></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table><thead><tr><th>Rank</th><th>Category</th><th>Status</th><th>Notes</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(owaspApiTop10), (o) => {
        _push(`<tr><td><b class="mono">${ssrInterpolate(o.rank)}</b></td><td>${ssrInterpolate(o.name)}</td><td><span class="${ssrRenderClass([statusClass(o.status), "badge"])}">${ssrInterpolate(o.status)}</span></td><td>${ssrInterpolate(o.notes)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Remediation Target State</div><h2>Response Conventions</h2><p>Should-see / should-not-see: the JSON contracts the API should expose for each condition, already matching the working conventions in this API family.</p></div><div class="grid grid-3"><!--[-->`);
      ssrRenderList(unref(targetPayloads), (p, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: p.label,
          class: "card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 80, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><h3 style="${ssrRenderStyle({ "font-size": "15px" })}">${ssrInterpolate(p.label)}</h3><p style="${ssrRenderStyle({ "margin-bottom": "14px" })}">${ssrInterpolate(p.note)}</p><pre class="code-block">${ssrInterpolate(p.json)}</pre></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Showcase \xB7 This Site&#39;s Own API</div><h2>Live API Demo</h2><p> This portfolio runs a real Nitro API under <code>/api/*</code> \u2014 with proper status codes, query filters and a structured fail convention. Click a request to execute it live. </p></div><div${ssrRenderAttrs(mergeProps({ class: "filter-bar" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><!--[-->`);
      ssrRenderList(demos, (d, i) => {
        _push(`<button class="${ssrRenderClass([{ active: unref(activeIdx) === i }, "filter-btn"])}"><span class="mono">${ssrInterpolate(d.method)}</span> ${ssrInterpolate(d.path)}</button>`);
      });
      _push(`<!--]--></div><pre${ssrRenderAttrs(mergeProps({
        class: "code-block terminal",
        style: { "white-space": "pre-wrap", "min-height": "260px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "blur")))}>${ssrInterpolate(unref(liveOutput) || "\u2026 running request \u2026")}</pre><p class="mono" style="${ssrRenderStyle({ "color": "var(--muted)", "font-size": "13px", "margin-top": "10px" })}"> Expected: ${ssrInterpolate(demos[unref(activeIdx)].expect)} \u2014 ${ssrInterpolate(demos[unref(activeIdx)].desc)}</p></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/project.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=project-Bae7PSf3.mjs.map
