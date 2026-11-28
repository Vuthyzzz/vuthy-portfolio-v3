// ============================================================
// POST /api/contact — receive one contact-form message.
//
// Validates the fields, silently drops honeypot spam, rate-limits
// per IP and stores the message (server/utils/messages.ts).
//
// Like /api/visit, this is an explicitly allow-listed POST path in
// server/middleware/method-allowlist.ts.
// ============================================================

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({} as Record<string, unknown>))

  // Honeypot: real users never fill the hidden "company" field.
  if (typeof body?.company === 'string' && body.company.trim() !== '') {
    return { status: 'success', code: 'OK', data: { received: true } }
  }

  const ip = getRequestIP(event, { xForwardedFor: true }) || ''
  if (rateLimited(ip)) {
    setResponseStatus(event, 429)
    return {
      status: 'error',
      code: 'RATE_LIMITED',
      message: 'Too many messages sent. Please try again a little later.',
      errors: {}
    }
  }

  const check = validateContact(body)
  if (!check.ok) {
    setResponseStatus(event, 422)
    return {
      status: 'error',
      code: 'VALIDATION',
      message: 'Please check the highlighted fields.',
      errors: check.errors
    }
  }

  const ua = getHeader(event, 'user-agent') || ''
  const { device, os, browser } = parseUserAgent(ua)

  let source = ''
  if (typeof body?.referrer === 'string' && body.referrer) {
    try { source = new URL(body.referrer).host } catch { source = '' }
  }

  const id = messageId()
  await saveMessage({
    id,
    time: new Date().toISOString(),
    name: check.value.name,
    email: check.value.email,
    subject: check.value.subject || '(no subject)',
    message: check.value.message,
    device,
    os,
    browser,
    source: source || 'direct',
    ip: hashIp(ip)
  })

  return { status: 'success', code: 'OK', data: { received: true, id } }
})
