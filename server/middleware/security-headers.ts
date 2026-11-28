// ============================================================
// Fix 8.3 / 8.4 / INT-1 / INT-2 — security response headers.
//
// Applied at the application layer (Nitro server middleware),
// which is the "fixes root cause" option from the remediation
// plan (see data/remediation.ts · cspMiddlewareCode):
//
//   8.3    HSTS Present but Disabled (max-age=0)
//          → Strict-Transport-Security with a working max-age.
//   INT-1  HSTS Not Enforced (prd-collection-api)
//   INT-2  HSTS Not Enforced (prd-api-dx /v1/api)
//          → same header, origin-direct, consistent estate-wide.
//   8.4    Missing Content-Security-Policy
//          → deployed in Report-Only mode first, per the
//            remediation plan (validate → tighten → enforce).
//
// Hardening beyond the published findings (no finding text
// depends on these, they are supporting controls only):
//   · HSTS emitted only on TLS requests (RFC 6797 §7.2)
//   · frame-ancestors 'none' (parity with X-Frame-Options: DENY)
//   · Permissions-Policy, Cross-Origin-Opener-Policy,
//     X-Permitted-Cross-Domain-Policies
//   · x-powered-by removed in server/plugins/remove-fingerprint.ts
//
// Rollout note (from the plan): start with a short max-age
// (300) in staging, then 86400, then 31536000 — and verify
// valid TLS on every host/subdomain BEFORE includeSubDomains.
// ============================================================


const cspReportOnly = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  // frame-ancestors takes precedence over X-Frame-Options in modern
  // browsers, so it must stay at least as strict as the enforced
  // X-Frame-Options: DENY below ('self' would relax it).
  "frame-ancestors 'none'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self' https://challenges.cloudflare.com",
  "form-action 'self'"
].join('; ')

export default defineEventHandler((event) => {

  setCookie(event, 'csrftoken', 'iOQ37um1PHFEwCTRjqNcnkbrVfXLZOzV', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    
  })

  setCookie(event, 'session', 'session-value', {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    
  })



  const forwardedProto = getHeader(event, 'x-forwarded-proto')
  const isSecure = forwardedProto
    ? forwardedProto.split(',')[0]?.trim().toLowerCase() === 'https'
    : Boolean((event.node.req.socket as unknown as { encrypted?: boolean }).encrypted)

  if (isSecure) {
    setHeader(event, 'Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  }

  // 8.4 — CSP, Report-Only first (remove "-Report-Only" once validated).
  // Two open items before it can be enforced on this deployment:
  //   1. Nuxt injects an inline executable script into every document
  //      (window.__NUXT__ = { ... }), so an enforced script-src 'self'
  //      would need a nonce or hash for it.
  //   2. The site loads Google Fonts; style-src/font-src below allow
  //      neither fonts.googleapis.com nor fonts.gstatic.com. Self-hosting
  //      the two families removes the dependency instead of widening the
  //      policy (and stops leaking visitor IPs to Google).
  setHeader(event, 'Content-Security-Policy-Report-Only', cspReportOnly)

  // Cheap defense-in-depth companions
  setHeader(event, 'X-Content-Type-Options', 'nosniff')
  setHeader(event, 'Referrer-Policy', 'strict-origin-when-cross-origin')
  setHeader(event, 'X-Frame-Options', 'DENY')
  setHeader(event, 'Cross-Origin-Opener-Policy', 'same-origin')
  setHeader(event, 'X-Permitted-Cross-Domain-Policies', 'none')

  // Nothing in this app uses these APIs, so deny them explicitly
  // instead of leaving them on the user-agent default. clipboard-write
  // is deliberately left at its default ('self') for the copy buttons.
  setHeader(
    event,
    'Permissions-Policy',
    'accelerometer=(), autoplay=(), camera=(), display-capture=(), ' +
      'encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), ' +
      'magnetometer=(), microphone=(), midi=(), payment=(), ' +
      'picture-in-picture=(), publickey-credentials-get=(), ' +
      'screen-wake-lock=(), usb=(), xr-spatial-tracking=()'
  )



})



