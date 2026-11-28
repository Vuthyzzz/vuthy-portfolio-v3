// ============================================================
// GET /api/stats — aggregated visitor analytics for /visitors.
// ============================================================

export default defineEventHandler(async () => {
  const data = await getStats()
  return { status: 'success', code: 'OK', data }
})
