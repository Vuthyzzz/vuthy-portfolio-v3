import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { defineComponent, resolveDirective, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderClass } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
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

const preChecks = [
  "Reproduce every finding on the current build and capture fresh evidence (curl -I, response bodies, screenshots) before changing anything.",
  "Back up all configuration that will be touched: application code (version control), Nginx/vhost configs, Cloudflare zone settings, cookie/session settings.",
  "Confirm a staging environment mirrors production; if none exists, plan changes behind a feature flag or in a low-traffic change window.",
  "Verify valid TLS certificates are served on every host and subdomain BEFORE enabling HSTS with includeSubDomains/preload \u2014 HSTS mistakes are painful to roll back.",
  "Baseline the current unauthenticated behavior of each endpoint (401 vs 500 vs 200) so post-fix regressions are detectable.",
  "Identify who owns each layer (app team, infra team, Cloudflare admin) and confirm Cloudflare zone-edit access before scheduling edge changes.",
  "Notify stakeholders of the change window; HSTS, CSP and method-restriction changes can affect live clients."
];
const remediationItems = [
  {
    ref: "8.2",
    title: "Authentication Middleware Bypass via Trailing Slash",
    layers: [
      { component: "Backend API / Router", role: "Fix here" },
      { component: "JWT Authentication Middleware", role: "Fix here" },
      { component: "API Gateway", role: "Defense-in-depth" },
      { component: "Nginx", role: "Defense-in-depth" },
      { component: "Cloudflare", role: "Additional protection" }
    ],
    steps: [
      "Pre-check: reproduce the gap \u2014 GET /v1/api (blocked) vs GET /v1/api/ (reaches router) and save both responses.",
      "Locate the global JWT middleware/guard registration (NestJS guard or Express app.use) and inspect how it matches paths \u2014 exact-match registration misses the trailing-slash variant.",
      "Fix the root cause: register the auth check as a true global guard (e.g. NestJS APP_GUARD) or normalize the request path (strip trailing slashes) before the middleware matches.",
      "Add a regression test: any request variant without a valid token \u2014 including trailing slash \u2014 must return 401 with the UNAUTHORIZED fail body.",
      "Defense-in-depth (Nginx): use exact-match location blocks / merge_slashes and reject unmatched paths at the proxy before they reach the app.",
      "Defense-in-depth (API Gateway): enable path normalization / trailing-slash canonicalization so gateway-side auth rules cannot be dodged the same way.",
      "Additional protection (Cloudflare): a custom rule can redirect or strip trailing slashes zone-wide while the application fix is deployed.",
      "Verify: GET /v1/api/ with no token now returns HTTP 401, matching the convention used on GET /v1/api."
    ]
  },
  {
    ref: "8.1",
    title: "Unauthenticated Internal Information Disclosure (root path)",
    layers: [
      { component: "Backend API", role: "Primary", note: "Fix here" },
      { component: "Root / route handler", role: "Fix here" },
      { component: "JWT / Auth middleware", role: "Important", note: "If / should be protected" },
      { component: "Cloudflare", role: "Additional protection" }
    ],
    steps: [
      "Pre-check: confirm GET / still returns serverName / serverIp / appName without an Authorization header.",
      'Decide intent: is "/" a public liveness/health check or an application route? This determines which fix applies.',
      'If it is a health check: replace the payload with the minimal, non-identifying response { "status": "ok" } \u2014 no hostnames, no internal IPs, no app names.',
      "If it is a real route: place it behind the same global JWT middleware applied to every other path on this host.",
      "Sweep the codebase for any other handler that echoes environment metadata (serverName, serverIp, appName, internal IPs) and remove or gate them too.",
      'Additional protection (Cloudflare): optionally restrict or challenge requests to "/" on this API hostname while the origin fix ships.',
      "Verify: unauthenticated GET / exposes no internal infrastructure details and returns only the agreed minimal payload."
    ]
  },
  {
    ref: "8.3",
    title: "HTTP Strict Transport Security (HSTS) Present but Disabled (max-age=0)",
    layers: [
      { component: "Cloudflare Edge / proxy response", role: "Check first" }
    ],
    steps: [
      "Pre-check: curl -sI https://jaccs.com.kh/ and capture the current Strict-Transport-Security: max-age=0; includeSubDomains; preload header.",
      "Check Cloudflare first: SSL/TLS \u2192 Edge Certificates \u2192 HSTS. If the Cloudflare HSTS setting is currently off, the max-age=0 header is being passed through from the origin unmodified.",
      "If Cloudflare HSTS is available, enable it there (simplest fix): max-age=31536000; includeSubDomains; preload.",
      "If it must come from the origin: locate where the header is emitted (web server config, Nuxt/Nitro route rules or middleware) and update the value.",
      "Roll out gradually \u2014 start with a short max-age (e.g. 300), then 86400, then 31536000 \u2014 so a mistake does not lock browsers out for a year.",
      "Before includeSubDomains goes live: verify every subdomain serves valid HTTPS, otherwise they become unreachable in HSTS-compliant browsers.",
      "Why 31536000 (1 year): it is the minimum max-age required for the HSTS preload list the site already signals via the preload directive.",
      "Verify: response header shows max-age=31536000 and securityheaders.com / hstspreload.org report no issues."
    ]
  },
  {
    ref: "8.4",
    title: "Missing Content-Security-Policy (CSP)",
    layers: [
      { component: "Nuxt.js / Vue Frontend", role: "Important", note: "CSP protects browser-side resources" },
      { component: "Backend", role: "Conditional", note: "If backend serves HTML" },
      { component: "Cloudflare", role: "Possible", note: "Can add/modify response headers" }
    ],
    steps: [
      "Pre-check: capture the real application response headers (post-Cloudflare-challenge session) and confirm no content-security-policy header is present on the app itself.",
      "Inventory all script/style/frame/image/connect origins the app actually uses: self-hosted Nuxt assets, Cloudflare Turnstile (challenges.cloudflare.com), analytics, API hosts.",
      "Deploy the starter policy in Report-Only mode first (see the middleware sample below) so nothing breaks while violations are collected.",
      "Monitor violation reports, add any missing legitimate origins, then tighten (remove unsafe-inline for scripts where feasible via nonces/hashes).",
      "Once the report stream is clean, switch the header from Content-Security-Policy-Report-Only to enforcing Content-Security-Policy.",
      "Alternative (no code change): set the header via Cloudflare Transform Rules / Response Header Modification scoped to the zone.",
      "Verify: browser devtools show no CSP violations, and the enforcing header is present on real application responses."
    ]
  },
  {
    ref: "8.5",
    title: "HTTP Method Over-Acceptance (PUT/DELETE)",
    layers: [
      { component: "Backend API Router / controller / route configuration", role: "Fix here" },
      { component: "API Gateway", role: "Defense-in-depth", note: "Restrict allowed HTTP methods" },
      { component: "Cloudflare", role: "Possible", note: "Can enforce method restrictions with rules/WAF depending on setup" }
    ],
    steps: [
      "Pre-check: reproduce with fetch('/', { method: 'PUT' }) and fetch('/', { method: 'DELETE' }) \u2014 both currently return 200 with the homepage instead of 405.",
      "Application-level (preferred, fixes root cause): add Nitro route rules or middleware that allowlists GET/HEAD on read-only routes and rejects everything else with 405.",
      "Return the correct response shape: HTTP/1.1 405 Method Not Allowed with an Allow: GET, HEAD header.",
      "Defense-in-depth (API Gateway): configure a method allowlist so only intended verbs reach the origin per route family.",
      "Edge-level (fast mitigation, no code change): Cloudflare WAF custom rule blocking PUT/DELETE/TRACE/TRACK/CONNECT zone-wide while the application fix is scheduled.",
      "Verify: PUT/DELETE to read-only routes return 405 and no state-changing verb reaches the application on those paths."
    ]
  },
  {
    ref: "8.6",
    title: "Cookies Missing Secure/HttpOnly Flags",
    layers: [
      { component: "Frontend / Nuxt.js", role: "Important", note: "High if it creates/manages cookies" },
      { component: "Backend API", role: "Primary", note: "If API creates authentication cookies" },
      { component: "Cloudflare", role: "Additional protection", note: "Edge-level" }
    ],
    steps: [
      "Pre-check: dump the cookie jar from a normal browser session; confirm jaccsweb_locale and SERVERID show Secure=false, HttpOnly=false, SameSite=Lax.",
      "Trace where each cookie is set \u2014 the Nuxt frontend (i18n/locale) or the backend/origin (SERVERID is typically a load-balancer affinity cookie).",
      "Set flags at the source: Set-Cookie: jaccsweb_locale=en; Path=/; Secure; HttpOnly; SameSite=Lax and the equivalent for SERVERID.",
      "Exception rule: if a cookie is read by client-side JavaScript, HttpOnly cannot be applied to that one cookie \u2014 but Secure must still be set regardless.",
      "For SERVERID (often set by the load balancer, not the app): update the LB/proxy affinity cookie configuration instead of application code.",
      "Regression-check functionality: locale switching and session affinity still work with the flags applied.",
      "Verify: re-inspect Set-Cookie headers \u2014 both cookies now carry Secure (and HttpOnly where JS does not need them)."
    ]
  },
  {
    ref: "8.7",
    title: "HTTP 500 Returned Instead of 401 for Missing Authentication",
    layers: [
      { component: "Backend API", role: "Fix here" }
    ],
    steps: [
      'Pre-check: GET /v1/api with no Authorization header currently returns HTTP 500 with {"status":"error","code":"INTERNAL_ERROR","message":"jwt must be provided"}.',
      'Locate the JWT verification step \u2014 the 500 with empty "fullName":"" suggests the handler proceeded as if a user object existed before the auth check failed, i.e. an uncaught exception, not a missing feature.',
      "Wrap JWT verification in try/catch (or an exception filter / error middleware) so auth failures are routed through the existing error handler, not the 500 fallthrough.",
      'Change three things: HTTP status 500 \u2192 401, "status": "error" \u2192 "fail", "code": "INTERNAL_ERROR" \u2192 "UNAUTHORIZED". Keep the message text and empty data/extInfo fields.',
      "Apply the same fix to any other auth-adjacent paths (invalid/expired token should also be 401, not 500).",
      "Add automated tests: no token \u2192 401 UNAUTHORIZED; garbage token \u2192 401; expired token \u2192 401; valid token \u2192 passes.",
      "Also fix the adjacent issue on this host: /robots.txt returns HTTP 500 instead of a normal response \u2014 serve a plain 200/404 for robots.txt.",
      "Verify: monitoring no longer sees auth failures as 5xx service-health signals."
    ]
  }
];
const internalExtras = [
  {
    ref: "INT-1",
    title: "HSTS Not Enforced \u2014 prd-collection-api (confirmed on / and /robots.txt); /robots.txt also returns HTTP 500",
    slug: "int-1-hsts-not-enforced-prd-collection-api",
    layers: [
      { component: "Origin server / application (NestJS + Express)", role: "Fix here" },
      { component: "Nginx / reverse proxy", role: "Defense-in-depth" }
    ],
    steps: [
      "Pre-check: internally (via jump server) curl -sI https://prd-collection-api.jaccs.com.kh/ and /robots.txt \u2014 confirm both lack a valid HSTS policy and robots.txt returns 500.",
      "Add Strict-Transport-Security: max-age=31536000; includeSubDomains (preload only if this subdomain is genuinely intended for the preload list) at the origin for all API responses.",
      "If TLS terminates at Nginx, set the header there so every upstream response carries it consistently.",
      "Fix /robots.txt separately: return a plain 200 with a robots.txt body (or 404) instead of an unhandled 500.",
      "Verify internally: both paths return the HSTS header and robots.txt no longer errors."
    ]
  },
  {
    ref: "INT-2",
    title: "HSTS Not Enforced \u2014 prd-api-dx (/v1/api)",
    slug: "int-2-hsts-not-enforced-prd-api-dx",
    layers: [
      { component: "Origin application (Nitro/Nuxt)", role: "Fix here" },
      { component: "Nginx / reverse proxy", role: "Defense-in-depth" }
    ],
    steps: [
      "Pre-check: internally curl -sI https://prd-api-dx.jaccs.com.kh/v1/api and confirm no Strict-Transport-Security header.",
      "Add the HSTS header to all responses of the digital-experience gateway \u2014 via Nitro middleware/route rules or at the TLS-terminating proxy.",
      "Use the same max-age and directives as the rest of the estate for consistency.",
      "Verify internally: /v1/api now returns Strict-Transport-Security with a working max-age."
    ]
  }
];
const cspMiddlewareCode = `// server/middleware/security-headers.ts  (Nuxt / Nitro)
export default defineEventHandler((event) => {
  setHeader(
    event,
    'Content-Security-Policy-Report-Only',
    "default-src 'self'; " +
    "base-uri 'self'; " +
    "object-src 'none'; " +
    "frame-ancestors 'self'; " +
    "script-src 'self' https://challenges.cloudflare.com; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https:; " +
    "font-src 'self' data:; " +
    "connect-src 'self' https://prd-api-dx.jaccs.com.kh https://prd-collection-api.jaccs.com.kh; " +
    "frame-src 'self' https://challenges.cloudflare.com; " +
    "form-action 'self'"
  )
})`;
const hostFindingMap = [
  { host: "prd-collection-api.example.com", finding: "Authentication Middleware Bypass via Trailing Slash" },
  { host: "prd-collection-api.example.com", finding: "Unauthenticated Internal Information Disclosure (root path)" },
  { host: "example.com", finding: "HTTP Strict Transport Security (HSTS) Present but Disabled (max-age=0)" },
  { host: "example.com", finding: "Missing Content-Security-Policy (CSP)" },
  { host: "example.com", finding: "HTTP Method Over-Acceptance (PUT/DELETE)" },
  { host: "example.com", finding: "Cookies Missing Secure/HttpOnly Flags" },
  { host: "prd-collection-api.example.com", finding: "HTTP 500 Returned Instead of 401 for Missing Authentication" },
  { host: "prd-collection-api.example.com", finding: "HSTS Not Enforced (confirmed on / and /robots.txt); /robots.txt also returns HTTP 500 instead of a normal response" },
  { host: "prd-api-dx.example.com", finding: "HSTS Not Enforced (/v1/api)" }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "action-plan",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Remediation Action Plan" });
    const roleClass = (r) => {
      var _a;
      return (_a = {
        "Primary": "role-primary",
        "Fix here": "role-fix",
        "Defense-in-depth": "role-did",
        "Additional protection": "role-extra",
        "Check first": "role-check",
        "Important": "role-important",
        "Possible": "role-possible",
        "Conditional": "role-possible"
      }[r]) != null ? _a : "role-extra";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_reveal = resolveDirective("reveal");
      const _directive_tilt3d = resolveDirective("tilt3d");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Findings 8.1 \u2013 8.7 \xB7 Layers \xB7 Steps \xB7 Owners</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Remediation Action Plan</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> A layer-by-layer remediation plan for every validated finding \u2014 where to fix it (backend, middleware, gateway, Nginx, Cloudflare), the exact steps to execute, and the pre-checks to complete before any change goes live. </p></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">I \xB7 Pre-check list</div><h2>Before touching anything</h2><p>Complete all of these before executing any remediation step below.</p></div><div class="grid grid-2"><!--[-->`);
      ssrRenderList(unref(preChecks), (p, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: i,
          class: "card precheck-card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i % 2 * 90, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><span class="precheck-num mono">${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span><p>${ssrInterpolate(p)}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">II \xB7 Steps to do</div><h2>Per-finding remediation steps</h2><p> Each finding lists the responsibility layers (who fixes what) and the ordered execution steps \u2014 pre-check, fix, defense-in-depth, verify. </p></div><!--[-->`);
      ssrRenderList(unref(remediationItems), (item) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: item.ref,
          class: "plan-item card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="plan-head"><span class="plan-ref mono">${ssrInterpolate(item.ref)}</span><h3>`);
        if (item.slug) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/findings/${item.slug}`
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.title)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.title), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<!--[-->${ssrInterpolate(item.title)}<!--]-->`);
        }
        _push(`</h3></div><div class="plan-layers"><span class="plan-layers-label mono">// responsibility layers</span><div class="layer-chips"><!--[-->`);
        ssrRenderList(item.layers, (l) => {
          _push(`<span class="${ssrRenderClass([roleClass(l.role), "layer-chip"])}"><strong>${ssrInterpolate(l.component)}</strong><em>${ssrInterpolate(l.role)}`);
          if (l.note) {
            _push(`<!--[--> \xB7 ${ssrInterpolate(l.note)}<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</em></span>`);
        });
        _push(`<!--]--></div></div><div class="plan-steps"><span class="plan-layers-label mono">// steps to do</span><ol class="step-list"><!--[-->`);
        ssrRenderList(item.steps, (s, i) => {
          _push(`<li>${ssrInterpolate(s)}</li>`);
        });
        _push(`<!--]--></ol></div></div>`);
      });
      _push(`<!--]--></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Internal assessment \xB7 additional items</div><h2>Internal-only HSTS &amp; error-handling items</h2><p>Findings reproduced from the internal assessment that need their own fixes.</p></div><!--[-->`);
      ssrRenderList(unref(internalExtras), (item) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: item.ref,
          class: "plan-item card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="plan-head"><span class="plan-ref mono">${ssrInterpolate(item.ref)}</span><h3>${ssrInterpolate(item.title)}</h3></div><div class="plan-layers"><span class="plan-layers-label mono">// responsibility layers</span><div class="layer-chips"><!--[-->`);
        ssrRenderList(item.layers, (l) => {
          _push(`<span class="${ssrRenderClass([roleClass(l.role), "layer-chip"])}"><strong>${ssrInterpolate(l.component)}</strong><em>${ssrInterpolate(l.role)}`);
          if (l.note) {
            _push(`<!--[--> \xB7 ${ssrInterpolate(l.note)}<!--]-->`);
          } else {
            _push(`<!---->`);
          }
          _push(`</em></span>`);
        });
        _push(`<!--]--></div></div><div class="plan-steps"><span class="plan-layers-label mono">// steps to do</span><ol class="step-list"><!--[-->`);
        ssrRenderList(item.steps, (s, i) => {
          _push(`<li>${ssrInterpolate(s)}</li>`);
        });
        _push(`<!--]--></ol></div></div>`);
      });
      _push(`<!--]--></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Finding 8.4 \xB7 ready-to-use starter</div><h2>CSP Report-Only middleware (Nuxt / Nitro)</h2><p> Drop this into <code class="mono">server/middleware/security-headers.ts</code> to start collecting CSP violation reports without breaking anything \u2014 tighten, then enforce. </p></div><pre${ssrRenderAttrs(mergeProps({ class: "code-block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100, "blur")))}>${ssrInterpolate(unref(cspMiddlewareCode))}</pre></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Tracking matrix \xB7 hosts redacted</div><h2>Host \u2192 finding mapping</h2><p>Which host owns which remediation item (hostnames redacted for portfolio use).</p></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><table class="data-table"><thead><tr><th>Affected host</th><th>Finding to remediate</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(hostFindingMap), (m, i) => {
        _push(`<tr><td class="mono host-cell">${ssrInterpolate(m.host)}</td><td>${ssrInterpolate(m.finding)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/action-plan.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=action-plan-BLkBu_9T.mjs.map
