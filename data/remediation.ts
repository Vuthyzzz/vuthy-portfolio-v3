// ============================================================
// Remediation Action Plan — per-finding responsibility layers,
// step-by-step fix instructions, pre-check list and CSP sample.
// Hosts are shown redacted (example.com) for portfolio safety.
// ============================================================

export type LayerRole =
  | 'Primary'
  | 'Fix here'
  | 'Defense-in-depth'
  | 'Additional protection'
  | 'Check first'
  | 'Important'
  | 'Possible'
  | 'Conditional'

export interface RemediationLayer {
  component: string
  role: LayerRole
  note?: string
}

export interface RemediationItem {
  ref: string
  title: string
  slug?: string
  layers: RemediationLayer[]
  steps: string[]
}

export interface HostFinding {
  host: string
  finding: string
}

// ---------- I. Pre-check list ----------
export const preChecks: string[] = [
  'Reproduce every finding on the current build and capture fresh evidence (curl -I, response bodies, screenshots) before changing anything.',
  'Back up all configuration that will be touched: application code (version control), Nginx/vhost configs, Cloudflare zone settings, cookie/session settings.',
  'Confirm a staging environment mirrors production; if none exists, plan changes behind a feature flag or in a low-traffic change window.',
  'Verify valid TLS certificates are served on every host and subdomain BEFORE enabling HSTS with includeSubDomains/preload — HSTS mistakes are painful to roll back.',
  'Baseline the current unauthenticated behavior of each endpoint (401 vs 500 vs 200) so post-fix regressions are detectable.',
  'Identify who owns each layer (app team, infra team, Cloudflare admin) and confirm Cloudflare zone-edit access before scheduling edge changes.',
  'Notify stakeholders of the change window; HSTS, CSP and method-restriction changes can affect live clients.'
]

// ---------- II. Step-by-step per finding ----------
export const remediationItems: RemediationItem[] = [
  {
    ref: '8.2',
    title: 'Authentication Middleware Bypass via Trailing Slash',
    slug: '8-2-authentication-middleware-bypass-trailing-slash',
    layers: [
      { component: 'Backend API / Router', role: 'Fix here' },
      { component: 'JWT Authentication Middleware', role: 'Fix here' },
      { component: 'API Gateway', role: 'Defense-in-depth' },
      { component: 'Nginx', role: 'Defense-in-depth' },
      { component: 'Cloudflare', role: 'Additional protection' }
    ],
    steps: [
      'Pre-check: reproduce the gap — GET /v1/api (blocked) vs GET /v1/api/ (reaches router) and save both responses.',
      'Locate the global JWT middleware/guard registration (NestJS guard or Express app.use) and inspect how it matches paths — exact-match registration misses the trailing-slash variant.',
      'Fix the root cause: register the auth check as a true global guard (e.g. NestJS APP_GUARD) or normalize the request path (strip trailing slashes) before the middleware matches.',
      'Add a regression test: any request variant without a valid token — including trailing slash — must return 401 with the UNAUTHORIZED fail body.',
      'Defense-in-depth (Nginx): use exact-match location blocks / merge_slashes and reject unmatched paths at the proxy before they reach the app.',
      'Defense-in-depth (API Gateway): enable path normalization / trailing-slash canonicalization so gateway-side auth rules cannot be dodged the same way.',
      'Additional protection (Cloudflare): a custom rule can redirect or strip trailing slashes zone-wide while the application fix is deployed.',
      'Verify: GET /v1/api/ with no token now returns HTTP 401, matching the convention used on GET /v1/api.'
    ]
  },
  {
    ref: '8.1',
    title: 'Unauthenticated Internal Information Disclosure (root path)',
    slug: '8-1-unauthenticated-internal-information-disclosure',
    layers: [
      { component: 'Backend API', role: 'Primary', note: 'Fix here' },
      { component: 'Root / route handler', role: 'Fix here' },
      { component: 'JWT / Auth middleware', role: 'Important', note: 'If / should be protected' },
      { component: 'Cloudflare', role: 'Additional protection' }
    ],
    steps: [
      'Pre-check: confirm GET / still returns serverName / serverIp / appName without an Authorization header.',
      'Decide intent: is "/" a public liveness/health check or an application route? This determines which fix applies.',
      'If it is a health check: replace the payload with the minimal, non-identifying response { "status": "ok" } — no hostnames, no internal IPs, no app names.',
      'If it is a real route: place it behind the same global JWT middleware applied to every other path on this host.',
      'Sweep the codebase for any other handler that echoes environment metadata (serverName, serverIp, appName, internal IPs) and remove or gate them too.',
      'Additional protection (Cloudflare): optionally restrict or challenge requests to "/" on this API hostname while the origin fix ships.',
      'Verify: unauthenticated GET / exposes no internal infrastructure details and returns only the agreed minimal payload.'
    ]
  },
  {
    ref: '8.3',
    title: 'HTTP Strict Transport Security (HSTS) Present but Disabled (max-age=0)',
    slug: '8-3-hsts-present-but-disabled',
    layers: [
      { component: 'Cloudflare Edge / proxy response', role: 'Check first' }
    ],
    steps: [
      'Pre-check: curl -sI https://jaccs.com.kh/ and capture the current Strict-Transport-Security: max-age=0; includeSubDomains; preload header.',
      'Check Cloudflare first: SSL/TLS → Edge Certificates → HSTS. If the Cloudflare HSTS setting is currently off, the max-age=0 header is being passed through from the origin unmodified.',
      'If Cloudflare HSTS is available, enable it there (simplest fix): max-age=31536000; includeSubDomains; preload.',
      'If it must come from the origin: locate where the header is emitted (web server config, Nuxt/Nitro route rules or middleware) and update the value.',
      'Roll out gradually — start with a short max-age (e.g. 300), then 86400, then 31536000 — so a mistake does not lock browsers out for a year.',
      'Before includeSubDomains goes live: verify every subdomain serves valid HTTPS, otherwise they become unreachable in HSTS-compliant browsers.',
      'Why 31536000 (1 year): it is the minimum max-age required for the HSTS preload list the site already signals via the preload directive.',
      'Verify: response header shows max-age=31536000 and securityheaders.com / hstspreload.org report no issues.'
    ]
  },
  {
    ref: '8.4',
    title: 'Missing Content-Security-Policy (CSP)',
    slug: '8-4-missing-content-security-policy',
    layers: [
      { component: 'Nuxt.js / Vue Frontend', role: 'Important', note: 'CSP protects browser-side resources' },
      { component: 'Backend', role: 'Conditional', note: 'If backend serves HTML' },
      { component: 'Cloudflare', role: 'Possible', note: 'Can add/modify response headers' }
    ],
    steps: [
      'Pre-check: capture the real application response headers (post-Cloudflare-challenge session) and confirm no content-security-policy header is present on the app itself.',
      'Inventory all script/style/frame/image/connect origins the app actually uses: self-hosted Nuxt assets, Cloudflare Turnstile (challenges.cloudflare.com), analytics, API hosts.',
      'Deploy the starter policy in Report-Only mode first (see the middleware sample below) so nothing breaks while violations are collected.',
      'Monitor violation reports, add any missing legitimate origins, then tighten (remove unsafe-inline for scripts where feasible via nonces/hashes).',
      'Once the report stream is clean, switch the header from Content-Security-Policy-Report-Only to enforcing Content-Security-Policy.',
      'Alternative (no code change): set the header via Cloudflare Transform Rules / Response Header Modification scoped to the zone.',
      'Verify: browser devtools show no CSP violations, and the enforcing header is present on real application responses.'
    ]
  },
  {
    ref: '8.5',
    title: 'HTTP Method Over-Acceptance (PUT/DELETE)',
    slug: '8-5-http-method-over-acceptance',
    layers: [
      { component: 'Backend API Router / controller / route configuration', role: 'Fix here' },
      { component: 'API Gateway', role: 'Defense-in-depth', note: 'Restrict allowed HTTP methods' },
      { component: 'Cloudflare', role: 'Possible', note: 'Can enforce method restrictions with rules/WAF depending on setup' }
    ],
    steps: [
      'Pre-check: reproduce with fetch(\'/\', { method: \'PUT\' }) and fetch(\'/\', { method: \'DELETE\' }) — both currently return 200 with the homepage instead of 405.',
      'Application-level (preferred, fixes root cause): add Nitro route rules or middleware that allowlists GET/HEAD on read-only routes and rejects everything else with 405.',
      'Return the correct response shape: HTTP/1.1 405 Method Not Allowed with an Allow: GET, HEAD header.',
      'Defense-in-depth (API Gateway): configure a method allowlist so only intended verbs reach the origin per route family.',
      'Edge-level (fast mitigation, no code change): Cloudflare WAF custom rule blocking PUT/DELETE/TRACE/TRACK/CONNECT zone-wide while the application fix is scheduled.',
      'Verify: PUT/DELETE to read-only routes return 405 and no state-changing verb reaches the application on those paths.'
    ]
  },
  {
    ref: '8.6',
    title: 'Cookies Missing Secure/HttpOnly Flags',
    slug: '8-6-cookies-missing-secure-httponly',
    layers: [
      { component: 'Frontend / Nuxt.js', role: 'Important', note: 'High if it creates/manages cookies' },
      { component: 'Backend API', role: 'Primary', note: 'If API creates authentication cookies' },
      { component: 'Cloudflare', role: 'Additional protection', note: 'Edge-level' }
    ],
    steps: [
      'Pre-check: dump the cookie jar from a normal browser session; confirm jaccsweb_locale and SERVERID show Secure=false, HttpOnly=false, SameSite=Lax.',
      'Trace where each cookie is set — the Nuxt frontend (i18n/locale) or the backend/origin (SERVERID is typically a load-balancer affinity cookie).',
      'Set flags at the source: Set-Cookie: jaccsweb_locale=en; Path=/; Secure; HttpOnly; SameSite=Lax and the equivalent for SERVERID.',
      'Exception rule: if a cookie is read by client-side JavaScript, HttpOnly cannot be applied to that one cookie — but Secure must still be set regardless.',
      'For SERVERID (often set by the load balancer, not the app): update the LB/proxy affinity cookie configuration instead of application code.',
      'Regression-check functionality: locale switching and session affinity still work with the flags applied.',
      'Verify: re-inspect Set-Cookie headers — both cookies now carry Secure (and HttpOnly where JS does not need them).'
    ]
  },
  {
    ref: '8.7',
    title: 'HTTP 500 Returned Instead of 401 for Missing Authentication',
    slug: '8-7-http-500-returned-instead-of-401',
    layers: [
      { component: 'Backend API', role: 'Fix here' }
    ],
    steps: [
      'Pre-check: GET /v1/api with no Authorization header currently returns HTTP 500 with {"status":"error","code":"INTERNAL_ERROR","message":"jwt must be provided"}.',
      'Locate the JWT verification step — the 500 with empty "fullName":"" suggests the handler proceeded as if a user object existed before the auth check failed, i.e. an uncaught exception, not a missing feature.',
      'Wrap JWT verification in try/catch (or an exception filter / error middleware) so auth failures are routed through the existing error handler, not the 500 fallthrough.',
      'Change three things: HTTP status 500 → 401, "status": "error" → "fail", "code": "INTERNAL_ERROR" → "UNAUTHORIZED". Keep the message text and empty data/extInfo fields.',
      'Apply the same fix to any other auth-adjacent paths (invalid/expired token should also be 401, not 500).',
      'Add automated tests: no token → 401 UNAUTHORIZED; garbage token → 401; expired token → 401; valid token → passes.',
      'Also fix the adjacent issue on this host: /robots.txt returns HTTP 500 instead of a normal response — serve a plain 200/404 for robots.txt.',
      'Verify: monitoring no longer sees auth failures as 5xx service-health signals.'
    ]
  }
]

// ---------- Internal-assessment extras ----------
export const internalExtras: RemediationItem[] = [
  {
    ref: 'INT-1',
    title: 'HSTS Not Enforced — prd-collection-api (confirmed on / and /robots.txt); /robots.txt also returns HTTP 500',
    slug: 'int-1-hsts-not-enforced-prd-collection-api',
    layers: [
      { component: 'Origin server / application (NestJS + Express)', role: 'Fix here' },
      { component: 'Nginx / reverse proxy', role: 'Defense-in-depth' }
    ],
    steps: [
      'Pre-check: internally (via jump server) curl -sI https://prd-collection-api.jaccs.com.kh/ and /robots.txt — confirm both lack a valid HSTS policy and robots.txt returns 500.',
      'Add Strict-Transport-Security: max-age=31536000; includeSubDomains (preload only if this subdomain is genuinely intended for the preload list) at the origin for all API responses.',
      'If TLS terminates at Nginx, set the header there so every upstream response carries it consistently.',
      'Fix /robots.txt separately: return a plain 200 with a robots.txt body (or 404) instead of an unhandled 500.',
      'Verify internally: both paths return the HSTS header and robots.txt no longer errors.'
    ]
  },
  {
    ref: 'INT-2',
    title: 'HSTS Not Enforced — prd-api-dx (/v1/api)',
    slug: 'int-2-hsts-not-enforced-prd-api-dx',
    layers: [
      { component: 'Origin application (Nitro/Nuxt)', role: 'Fix here' },
      { component: 'Nginx / reverse proxy', role: 'Defense-in-depth' }
    ],
    steps: [
      'Pre-check: internally curl -sI https://prd-api-dx.jaccs.com.kh/v1/api and confirm no Strict-Transport-Security header.',
      'Add the HSTS header to all responses of the digital-experience gateway — via Nitro middleware/route rules or at the TLS-terminating proxy.',
      'Use the same max-age and directives as the rest of the estate for consistency.',
      'Verify internally: /v1/api now returns Strict-Transport-Security with a working max-age.'
    ]
  }
]

// ---------- CSP Report-Only middleware sample ----------
export const cspMiddlewareCode = `// server/middleware/security-headers.ts  (Nuxt / Nitro)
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
})`

// ---------- Host → finding mapping (redacted) ----------
export const hostFindingMap: HostFinding[] = [
  { host: 'prd-collection-api.example.com', finding: 'Authentication Middleware Bypass via Trailing Slash' },
  { host: 'prd-collection-api.example.com', finding: 'Unauthenticated Internal Information Disclosure (root path)' },
  { host: 'example.com', finding: 'HTTP Strict Transport Security (HSTS) Present but Disabled (max-age=0)' },
  { host: 'example.com', finding: 'Missing Content-Security-Policy (CSP)' },
  { host: 'example.com', finding: 'HTTP Method Over-Acceptance (PUT/DELETE)' },
  { host: 'example.com', finding: 'Cookies Missing Secure/HttpOnly Flags' },
  { host: 'prd-collection-api.example.com', finding: 'HTTP 500 Returned Instead of 401 for Missing Authentication' },
  { host: 'prd-collection-api.example.com', finding: 'HSTS Not Enforced (confirmed on / and /robots.txt); /robots.txt also returns HTTP 500 instead of a normal response' },
  { host: 'prd-api-dx.example.com', finding: 'HSTS Not Enforced (/v1/api)' }
]



