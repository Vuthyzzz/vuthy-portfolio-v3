// ============================================================
// Visitor analytics — file-backed, cookie-free, no dependencies.
//
// Powers /visitors. Each page view is one POST /api/visit; the
// User-Agent is parsed here (device / OS / browser), the IP is only
// used to tell visitors apart and is never stored. Aggregates are
// kept in ./.data/visits/store (Nitro storage) so they survive a restart.
//
// Bots (search-engine crawlers, scanners, HTTP clients) are detected
// and excluded from the counts.
// ============================================================
// Aggregates are persisted through Nitro's storage layer — see
// nuxt.config.ts → nitro.storage.visits (a filesystem mount at ./.data/visits).

export type DeviceType = 'desktop' | 'mobile' | 'tablet' | 'bot' | 'unknown'

export interface VisitInput {
  path: string
  referrer?: string
  visitorId?: string
  screen?: string
  language?: string
  ua?: string
  ip?: string
}

export interface VisitorRecord {
  id: string
  firstSeen: string
  lastSeen: string
  views: number
  device: DeviceType
  os: string
  browser: string
}

export interface RecentVisit {
  time: string
  path: string
  device: DeviceType
  os: string
  browser: string
  ref: string
  visitor: string
}

export interface StatRow { label: string; value: number; pct: number }
export interface DayRow { date: string; count: number }

export interface AnalyticsStore {
  totalViews: number
  devices: Record<string, number>
  oses: Record<string, number>
  browsers: Record<string, number>
  pages: Record<string, number>
  daily: Record<string, number>
  referrers: Record<string, number>
  visitors: Record<string, VisitorRecord>
  recent: RecentVisit[]
  startedAt: string
  updatedAt: string
}

const STORAGE = 'visits' // nitro.storage mount (nuxt.config.ts)
const KEY = 'store'
const MAX_RECENT = 60
const MAX_DAILY_DAYS = 180
const MAX_VISITORS = 5000

const BOT_RE = /bot\b|crawler|spider|\bcrawl\b|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|whatsapp|telegrambot|headlesschrome|lighthouse|gtmetrix|pingdom|uptimerobot|ahrefs|semrush|screaming frog|mj12|dotbot|petalbot|bytespider|yandex|baiduspider|sogou|exabot|ia_archiver|python-requests|python-urllib|aiohttp|httpx|curl\/|wget|libwww|httpclient|okhttp|axios|node-fetch|go-http-client|facebookbot|applebot|duckduckbot/i

export function emptyStore(): AnalyticsStore {
  const now = new Date().toISOString()
  return {
    totalViews: 0,
    devices: {}, oses: {}, browsers: {}, pages: {}, daily: {}, referrers: {},
    visitors: {}, recent: [],
    startedAt: now, updatedAt: now
  }
}

/** Minimal, dependency-free User-Agent classifier. */
export function parseUserAgent(ua = ''): { device: DeviceType; os: string; browser: string } {
  const s = (ua || '').toLowerCase()
  if (!s) return { device: 'unknown', os: 'Unknown', browser: 'Unknown' }

  let device: DeviceType = 'desktop'
  if (BOT_RE.test(s)) device = 'bot'
  else if (/ipad|tablet|playbook|silk|kindle|android(?!.*mobile)/.test(s)) device = 'tablet'
  else if (/mobi|iphone|ipod|android.*mobile|windows phone|blackberry|opera mini|iemobile/.test(s)) device = 'mobile'

  let os = 'Other'
  if (/windows nt 10|windows nt 11/.test(s)) os = 'Windows 10/11'
  else if (/windows/.test(s)) os = 'Windows'
  else if (/iphone|ipad|ipod/.test(s)) os = 'iOS'
  else if (/mac os x|macintosh/.test(s)) os = 'macOS'
  else if (/android/.test(s)) os = 'Android'
  else if (/cros/.test(s)) os = 'ChromeOS'
  else if (/linux/.test(s)) os = 'Linux'

  let browser = 'Other'
  if (/edg\//.test(s)) browser = 'Edge'
  else if (/opr\/|opera/.test(s)) browser = 'Opera'
  else if (/samsungbrowser/.test(s)) browser = 'Samsung Internet'
  else if (/firefox\/|fxios/.test(s)) browser = 'Firefox'
  else if (/chrome\/|crios/.test(s)) browser = 'Chrome'
  else if (/safari\//.test(s)) browser = 'Safari'

  return { device, os, browser }
}

function bump(map: Record<string, number>, key: string, by = 1) {
  if (!key) return
  map[key] = (map[key] || 0) + by
}

function normalizePath(p: string): string {
  let path = (p || '/').split('?')[0]?.split('#')[0] ?? '/'
  try { path = decodeURIComponent(path) } catch { /* keep raw */ }
  if (!path.startsWith('/')) path = '/' + path
  return path.slice(0, 120) || '/'
}

function referrerHost(ref: string): string {
  if (!ref) return ''
  try { return new URL(ref).host || '' } catch { return '' }
}

/** Stable per-visitor id from IP + UA, used only when the client sends no id. */
function hashId(ip: string, ua: string, os: string, browser: string): string {
  const s = `${ip}|${ua}|${os}|${browser}`
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return 'ip-' + (h >>> 0).toString(36)
}

export async function readStore(): Promise<AnalyticsStore> {
  try {
    const parsed = await useStorage(STORAGE).getItem<AnalyticsStore>(KEY)
    if (parsed && typeof parsed === 'object') {
      return { ...emptyStore(), ...parsed, recent: Array.isArray(parsed.recent) ? parsed.recent : [] }
    }
  } catch { /* fall through to an empty store */ }
  return emptyStore()
}

export async function writeStore(store: AnalyticsStore): Promise<void> {
  store.updatedAt = new Date().toISOString()
  await useStorage(STORAGE).setItem(KEY, store)
}

// Serialise read-modify-write so simultaneous beacons can't clobber each other.
let chain: Promise<unknown> = Promise.resolve()

export interface RecordResult {
  counted: boolean
  bot: boolean
  totalViews: number
  uniqueVisitors: number
  today: number
}

export async function recordVisit(input: VisitInput): Promise<RecordResult> {
  const { device, os, browser } = parseUserAgent(input.ua || '')
  const path = normalizePath(input.path)
  const ref = referrerHost(input.referrer || '')
  const now = new Date().toISOString()
  const day = now.slice(0, 10)

  const job = chain.then(async () => {
    const store = await readStore()

    if (device === 'bot') {
      return { store, counted: false, bot: true }
    }

    store.totalViews += 1
    bump(store.devices, device)
    bump(store.oses, os)
    bump(store.browsers, browser)
    bump(store.pages, path)
    bump(store.daily, day)
    if (ref) bump(store.referrers, ref)

    const id = input.visitorId || hashId(input.ip || '', input.ua || '', os, browser)
    const existing = id ? store.visitors[id] : undefined
    if (id && existing) {
      existing.lastSeen = now
      existing.views += 1
      existing.device = device
      existing.os = os
      existing.browser = browser
    } else if (id && Object.keys(store.visitors).length < MAX_VISITORS) {
      store.visitors[id] = { id, firstSeen: now, lastSeen: now, views: 1, device, os, browser }
    }

    store.recent.unshift({
      time: now, path, device, os, browser,
      ref: ref || 'direct',
      visitor: id ? id.slice(0, 8) : '—'
    })
    if (store.recent.length > MAX_RECENT) store.recent.length = MAX_RECENT

    const days = Object.keys(store.daily).sort()
    while (days.length > MAX_DAILY_DAYS) delete store.daily[days.shift() as string]

    await writeStore(store)
    return { store, counted: true, bot: false }
  })

  chain = job.catch(() => {})
  const { store, counted, bot } = await job

  return {
    counted,
    bot,
    totalViews: store.totalViews,
    uniqueVisitors: Object.keys(store.visitors).length,
    today: store.daily[day] || 0
  }
}

function toRows(map: Record<string, number>, total: number, limit = 100): StatRow[] {
  return Object.entries(map)
    .map(([label, value]) => ({ label, value, pct: total ? Math.round((value / total) * 1000) / 10 : 0 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, limit)
}

function last14(daily: Record<string, number>, n = 14): DayRow[] {
  const out: DayRow[] = []
  const base = Date.now()
  for (let i = n - 1; i >= 0; i--) {
    const key = new Date(base - i * 86400000).toISOString().slice(0, 10)
    out.push({ date: key, count: daily[key] || 0 })
  }
  return out
}

export interface StatsView {
  startedAt: string
  updatedAt: string
  totalViews: number
  uniqueVisitors: number
  today: number
  devices: StatRow[]
  oses: StatRow[]
  browsers: StatRow[]
  pages: StatRow[]
  referrers: StatRow[]
  daily: DayRow[]
  recent: RecentVisit[]
}

export async function getStats(): Promise<StatsView> {
  const store = await readStore()
  const total = store.totalViews || 0
  return {
    startedAt: store.startedAt,
    updatedAt: store.updatedAt,
    totalViews: total,
    uniqueVisitors: Object.keys(store.visitors).length,
    today: store.daily[new Date().toISOString().slice(0, 10)] || 0,
    devices: toRows(store.devices, total),
    oses: toRows(store.oses, total),
    browsers: toRows(store.browsers, total),
    pages: toRows(store.pages, total, 10),
    referrers: toRows(store.referrers, total, 10),
    daily: last14(store.daily),
    recent: store.recent.slice(0, 25)
  }
}
