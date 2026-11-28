export default defineEventHandler(() => {
  // Finding 8.1 recommendation: a public liveness/health check must expose
  // only a minimal, non-identifying payload.
  return { status: 'ok' }
})