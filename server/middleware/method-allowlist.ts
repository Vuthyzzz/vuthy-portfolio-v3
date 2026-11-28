// ============================================================
// Fix 8.5 — HTTP Method Over-Acceptance (PUT/DELETE).
//
// The origin previously answered PUT/DELETE on read-only routes
// with 200 + rendered content. Target state from the remediation
// plan: non-GET/HEAD requests to read-only routes return
// 405 Method Not Allowed with an Allow header.
//
// OPTIONS is allowed for CORS preflight; every mutating verb
// (POST/PUT/DELETE/PATCH/TRACE/CONNECT) is rejected before it
// reaches any route handler. Edge-level mitigation (Cloudflare
// WAF zone-wide PUT/DELETE block) can be layered on top.
// ============================================================

const ALLOWED = ['GET', 'HEAD', 'OPTIONS']

// Narrow, opt-in exception: the anonymous visitor-analytics beacon
// (plugins/visit-tracker.client.ts) needs POST on this one path. Every
// other non-GET/HEAD/OPTIONS request — including POST everywhere else —
// is still rejected with 405 + an Allow header.
const POST_ALLOWED_PATHS = new Set(['/api/visit', '/api/contact'])

export default defineEventHandler((event) => {
  if (ALLOWED.includes(event.method)) return

  if (event.method === 'POST' && POST_ALLOWED_PATHS.has(getRequestURL(event).pathname)) {
    return
  }

  setHeader(event, 'Allow', 'GET, HEAD, OPTIONS')
  throw createError({
    statusCode: 405,
    statusMessage: 'Method Not Allowed'
  })
})
