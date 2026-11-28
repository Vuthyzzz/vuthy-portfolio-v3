// ============================================================
// Client visitor tracker.
//
// Sends one anonymous beacon to POST /api/visit on the first page
// load and on every subsequent route change, so /visitors can show
// the total number of visitors and the devices they use.
//
// Nothing identifying is stored: a random id in localStorage (so one
// browser counts as a single visitor) plus document.referrer. The
// /visitors dashboard itself is excluded so it can't inflate the count.
//
// "Catch only other devices": a device can opt itself out of being
// counted — toggle it on /visitors, or open any page with
// ?devthyops=exclude (?devthyops=include to undo). While opted out this
// browser sends no beacons at all.
// ============================================================

const EXCLUDED = ['/visitors', '/api']
const EXCLUDE_KEY = 'devthyops:exclude'
const VISITOR_KEY = 'devthyops:visitor'

export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  const lastSeen = new Map<string, number>()

  // ?devthyops=exclude on any URL opts this device out; =include opts back in.
  function applyUrlOverride() {
    try {
      const flag = (new URLSearchParams(window.location.search).get('devthyops') || '').toLowerCase()
      if (['exclude', 'off', '0', 'no'].includes(flag)) localStorage.setItem(EXCLUDE_KEY, '1')
      else if (['include', 'on', '1', 'yes'].includes(flag)) localStorage.removeItem(EXCLUDE_KEY)
    } catch { /* ignore */ }
  }

  function isExcluded(): boolean {
    try { return localStorage.getItem(EXCLUDE_KEY) === '1' } catch { return false }
  }

  function visitorId(): string {
    try {
      let id = localStorage.getItem(VISITOR_KEY)
      if (!id) {
        id = globalThis.crypto?.randomUUID?.()
          ?? `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
        localStorage.setItem(VISITOR_KEY, id)
      }
      return id
    } catch {
      return ''
    }
  }

  function track(path: string) {
    if (isExcluded()) return // catch only OTHER devices
    if (!path || EXCLUDED.some(p => path.startsWith(p))) return

    // De-dupes the mount beacon against the first navigation of an SPA session.
    const now = Date.now()
    if (now - (lastSeen.get(path) ?? 0) < 1500) return
    lastSeen.set(path, now)

    $fetch('/api/visit', {
      method: 'POST',
      body: {
        path,
        referrer: document.referrer || '',
        visitorId: visitorId(),
        screen: window.screen ? `${window.screen.width}x${window.screen.height}` : '',
        language: navigator.language || ''
      }
    }).catch(() => { /* tracking must never break the app */ })
  }

  function onNavigate(path: string) {
    applyUrlOverride()
    track(path)
  }

  nuxtApp.hook('app:mounted', () => onNavigate(router.currentRoute.value.fullPath))
  router.afterEach((to) => onNavigate(to.fullPath))
})
