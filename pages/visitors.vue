<script setup lang="ts">
interface Row { label: string; value: number; pct: number }
interface Recent { time: string; path: string; device: string; os: string; browser: string; ref: string; visitor: string }
interface Day { date: string; count: number }
interface Stats {
  startedAt: string
  updatedAt: string
  totalViews: number
  uniqueVisitors: number
  today: number
  devices: Row[]
  oses: Row[]
  browsers: Row[]
  pages: Row[]
  referrers: Row[]
  daily: Day[]
  recent: Recent[]
}

useHead({ title: 'Visitors' })

const { data, pending, error, refresh } = await useFetch<{ status: string; code: string; data: Stats }>('/api/stats', {
  server: false,
  lazy: true
})

const stats = computed(() => data.value?.data)
const maxDay = computed(() => Math.max(1, ...(stats.value?.daily ?? []).map(d => d.count)))

// "Catch only other devices" — a device can exclude itself from the count.
const EXCLUDE_KEY = 'devthyops:exclude'
const excluded = ref(false)
onMounted(() => {
  try { excluded.value = localStorage.getItem(EXCLUDE_KEY) === '1' } catch { /* ignore */ }
})
function setExcluded(value: boolean) {
  try {
    if (value) localStorage.setItem(EXCLUDE_KEY, '1')
    else localStorage.removeItem(EXCLUDE_KEY)
    excluded.value = value
  } catch { /* ignore */ }
}

const deviceIcon: Record<string, string> = {
  desktop: '\u{1F5A5}\uFE0F', mobile: '\u{1F4F1}', tablet: '\u{1F4DF}', bot: '\u{1F916}', unknown: '\u2753'
}

function fmt(ts: string) {
  if (!ts) return '\u2014'
  const d = new Date(ts)
  return isNaN(d.getTime()) ? ts : d.toLocaleString()
}
function fmtDay(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return isNaN(d.getTime()) ? iso : d.toLocaleDateString(undefined, { day: '2-digit', month: 'short' })
}
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Analytics · live</div>
        <h1 v-reveal:down="80">Visitors &amp; Device Access</h1>
        <p v-reveal:up="160">
          Anonymous, cookie-free visit statistics — how many people opened the site, which devices, operating
          systems and browsers they used, and which pages are read most. No personal data is stored.
        </p>
        <div class="hero-cta" style="margin-top: 20px" v-reveal:up="220">
          <button class="btn btn-primary" :disabled="pending" @click="refresh()">
            {{ pending ? 'Refreshing…' : '\u21BB Refresh' }}
          </button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p v-if="error" class="an-empty">Could not load statistics: {{ error.message }}</p>

        <template v-if="stats">
          <div class="an-stats">
            <div class="an-stat" v-reveal:up>
              <span class="an-num">{{ stats.totalViews.toLocaleString() }}</span>
              <span class="an-lbl">Total page views</span>
            </div>
            <div class="an-stat" v-reveal:up="60">
              <span class="an-num">{{ stats.uniqueVisitors.toLocaleString() }}</span>
              <span class="an-lbl">Unique visitors</span>
            </div>
            <div class="an-stat" v-reveal:up="120">
              <span class="an-num">{{ stats.today.toLocaleString() }}</span>
              <span class="an-lbl">Views today</span>
            </div>
            <div class="an-stat" v-reveal:up="180">
              <span class="an-num">{{ stats.devices.length }}</span>
              <span class="an-lbl">Device types seen</span>
            </div>
          </div>

          <div class="an-panel an-owner" style="margin-bottom: 20px" v-reveal:up>
            <h3>Your device — catch only other devices</h3>
            <p class="an-empty" style="margin-bottom: 14px">
              Any device can exclude itself so its own visits are never counted. This device is currently
              <span :class="excluded ? 'an-badge-ok' : 'an-badge-warn'">
                {{ excluded ? 'excluded — not counted' : 'counted' }}
              </span>.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap">
              <button class="btn" :class="excluded ? 'btn-outline' : 'btn-primary'" :disabled="excluded" @click="setExcluded(true)">
                🚫 Exclude this device
              </button>
              <button class="btn" :class="excluded ? 'btn-primary' : 'btn-outline'" :disabled="!excluded" @click="setExcluded(false)">
                ✓ Count this device
              </button>
            </div>
            <p class="an-empty" style="margin-top: 12px">
              Or open any page with
              <a href="?devthyops=exclude"><code class="mono">?devthyops=exclude</code></a> to opt out, and
              <a href="?devthyops=include"><code class="mono">?devthyops=include</code></a> to opt back in.
            </p>
          </div>

          <div class="grid grid-2">
            <div class="an-panel" v-reveal:left>
              <h3>Devices</h3>
              <div class="an-rows">
                <div v-for="d in stats.devices" :key="d.label" class="an-row">
                  <span class="an-key">{{ deviceIcon[d.label] || '\u2753' }} {{ d.label }}</span>
                  <span class="an-bar"><span :style="{ width: d.pct + '%' }"></span></span>
                  <span class="an-val">{{ d.value }} · {{ d.pct }}%</span>
                </div>
                <p v-if="!stats.devices.length" class="an-empty">No visits recorded yet.</p>
              </div>
            </div>

            <div class="an-panel" v-reveal:right>
              <h3>Operating systems</h3>
              <div class="an-rows">
                <div v-for="o in stats.oses" :key="o.label" class="an-row">
                  <span class="an-key">{{ o.label }}</span>
                  <span class="an-bar"><span :style="{ width: o.pct + '%' }"></span></span>
                  <span class="an-val">{{ o.value }} · {{ o.pct }}%</span>
                </div>
                <p v-if="!stats.oses.length" class="an-empty">No visits recorded yet.</p>
              </div>
            </div>

            <div class="an-panel" v-reveal:left>
              <h3>Browsers</h3>
              <div class="an-rows">
                <div v-for="b in stats.browsers" :key="b.label" class="an-row">
                  <span class="an-key">{{ b.label }}</span>
                  <span class="an-bar"><span :style="{ width: b.pct + '%' }"></span></span>
                  <span class="an-val">{{ b.value }} · {{ b.pct }}%</span>
                </div>
                <p v-if="!stats.browsers.length" class="an-empty">No visits recorded yet.</p>
              </div>
            </div>

            <div class="an-panel" v-reveal:right>
              <h3>Top pages</h3>
              <div class="an-rows">
                <div v-for="p in stats.pages" :key="p.label" class="an-row">
                  <span class="an-key mono">{{ p.label }}</span>
                  <span class="an-bar"><span :style="{ width: p.pct + '%' }"></span></span>
                  <span class="an-val">{{ p.value }}</span>
                </div>
                <p v-if="!stats.pages.length" class="an-empty">No page views yet.</p>
              </div>
            </div>
          </div>

          <div class="an-panel" style="margin-top: 20px" v-reveal:up>
            <h3>Last 14 days</h3>
            <div class="an-days">
              <div v-for="d in stats.daily" :key="d.date" class="an-day" :title="`${d.date} — ${d.count} views`">
                <div class="an-day-bar" :style="{ height: (d.count / maxDay) * 100 + '%' }"></div>
                <span class="an-day-lbl">{{ fmtDay(d.date) }}</span>
              </div>
            </div>
          </div>

          <div class="an-panel" style="margin-top: 20px" v-reveal:up>
            <h3>Recent visits</h3>
            <div style="overflow-x: auto">
              <table class="an-table">
                <thead>
                  <tr>
                    <th>Time</th><th>Page</th><th>Device</th><th>OS</th><th>Browser</th><th>Ref</th><th>Visitor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(r, i) in stats.recent" :key="i">
                    <td class="mono">{{ fmt(r.time) }}</td>
                    <td class="mono">{{ r.path }}</td>
                    <td>{{ deviceIcon[r.device] || '' }} {{ r.device }}</td>
                    <td>{{ r.os }}</td>
                    <td>{{ r.browser }}</td>
                    <td>{{ r.ref }}</td>
                    <td class="mono">{{ r.visitor }}</td>
                  </tr>
                  <tr v-if="!stats.recent.length">
                    <td colspan="7" class="an-empty">No visits recorded yet — open any page of the site and it appears here.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p class="an-empty" style="margin-top: 18px">
            Counting since {{ fmt(stats.startedAt) }} · last updated {{ fmt(stats.updatedAt) }} · bots are filtered out.
          </p>

        </template>

        <p v-else-if="pending" class="an-empty">Loading statistics…</p>
      </div>
    </section>
  </div>
</template>
