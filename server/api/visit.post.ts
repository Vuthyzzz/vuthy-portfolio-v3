// ============================================================
// POST /api/visit — record one page view.
//
// Called by plugins/visit-tracker.client.ts on every route change.
// The User-Agent (device / OS / browser) and IP are read server-side;
// the client only sends the path, referrer and a random visitor id.
// No cookies, no personal data - see server/utils/analytics.ts.
//
// This is the ONLY path where a non-GET verb is allowed: the 405
// method-allowlist middleware carves out exactly this route.
// ============================================================

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({} as Record<string, unknown>))

  const result = await recordVisit({
    path: typeof body?.path === 'string' ? body.path : '/',
    referrer: typeof body?.referrer === 'string' ? body.referrer : '',
    visitorId: typeof body?.visitorId === 'string' ? body.visitorId : '',
    screen: typeof body?.screen === 'string' ? body.screen : '',
    language: typeof body?.language === 'string' ? body.language : '',
    ua: getHeader(event, 'user-agent') || '',
    ip: getRequestIP(event, { xForwardedFor: true }) || ''
  })

  return { status: 'success', code: 'OK', data: result }
})
