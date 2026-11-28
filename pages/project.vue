<script setup lang="ts">
import { apiHosts, apiTechStack, owaspApiTop10, targetPayloads } from '~/data/api-security'
import { findings } from '~/data/findings'

useHead({ title: 'API Security' })

const apiFindings = computed(() => findings.filter(f => f.host.includes('api')))

const statusClass = (s: string) => ({
  'Not Testable': 'sev-critical',
  'Not Tested': 'sev-high',
  'Limited': 'sev-medium',
  'Tested': 'sev-low',
  'Covered': 'sev-info',
  'N/A': 'sev-info'
} as Record<string, string>)[s] ?? 'sev-info'

// ---- live API demo ----
const demos = [
  { id: 'health', method: 'GET', path: '/api/health', expect: '200 · { "status": "ok" }', desc: 'Minimal, non-identifying liveness payload — exactly what finding 8.1 recommends.' },
  { id: 'findings', method: 'GET', path: '/api/findings?severity=Medium', expect: '200 · list filtered by severity', desc: 'Queryable findings endpoint with severity / host filters.' },
  { id: 'one', method: 'GET', path: '/api/findings/8-3-hsts-present-but-disabled', expect: '200 · single finding', desc: 'Single-resource lookup by slug.' },
  { id: 'missing', method: 'GET', path: '/api/findings/nope', expect: '404 · structured fail body', desc: 'Unknown resource returns 404 with the app\u2019s fail convention — no 500s.' },
  { id: 'engagement', method: 'GET', path: '/api/engagement', expect: '200 · engagement meta', desc: 'Exec summary, scope, methodology & classification as JSON.' }
]

const liveOutput = ref('')
const activeIdx = ref(0)

async function runDemo(i: number) {
  activeIdx.value = i
  const d = demos[i]
  const t0 = performance.now()
  try {
    const res = await fetch(d.path)
    const body = await res.text()
    const ms = Math.round(performance.now() - t0)
    liveOutput.value = `→ ${d.method} ${d.path}\n← HTTP ${res.status} in ${ms}ms  Content-Type: ${res.headers.get('content-type')}\n\n${body}`
  } catch (e) {
    liveOutput.value = `→ ${d.method} ${d.path}\n✗ request failed: ${(e as Error).message}`
  }
}

onMounted(() => runDemo(0))
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Section 8 · API Findings + OWASP API Security Top 10</div>
        <h1 v-reveal:down="80">API Security Assessment</h1>
        <p v-reveal:up="160">
          Two backend API hosts tested independently over TLS (SNI/Host-header routing) without
          client credentials — JWT middleware analysis, routing gaps, error handling and
          configuration hardening, mapped to the OWASP API Security Top 10 (2023).
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Attack Surface</div>
          <h2>In-Scope API Hosts</h2>
          <p>Both API hosts resolve to the same internal IP (192.168.70.102) and were addressed individually by hostname to avoid conflating the two virtual hosts.</p>
        </div>
        <div class="table-wrap" v-reveal:up>
          <table>
            <thead><tr><th>Hostname</th><th>Internal IP</th><th>Role</th></tr></thead>
            <tbody>
              <tr v-for="h in apiHosts" :key="h.host">
                <td><code>{{ h.host }}</code></td>
                <td class="mono">{{ h.ip }}</td>
                <td>{{ h.role }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid grid-3" style="margin-top: 32px">
          <div v-for="(t, i) in apiTechStack" :key="t.label + t.value" class="card" v-reveal:up="i * 80" v-tilt3d>
            <span class="ref mono" style="font-size: 12px; color: var(--muted)">{{ t.label }}</span>
            <p style="margin-top: 6px; color: var(--text)">{{ t.value }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- API-specific findings -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Validated on API Hosts</div>
          <h2>API Findings</h2>
        </div>
        <div class="grid grid-2">
          <FindingCard v-for="(f, i) in apiFindings" :key="f.title" :finding="f" v-reveal:up="i * 70" />
        </div>
      </div>
    </section>

    <!-- OWASP API Top 10 -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Coverage</div>
          <h2>OWASP API Security Top 10 (2023)</h2>
          <p>How each category was handled during the unauthenticated internal assessment.</p>
        </div>
        <div class="table-wrap" v-reveal:up>
          <table>
            <thead><tr><th>Rank</th><th>Category</th><th>Status</th><th>Notes</th></tr></thead>
            <tbody>
              <tr v-for="o in owaspApiTop10" :key="o.rank">
                <td><b class="mono">{{ o.rank }}</b></td>
                <td>{{ o.name }}</td>
                <td><span class="badge" :class="statusClass(o.status)">{{ o.status }}</span></td>
                <td>{{ o.notes }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Target state payloads -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Remediation Target State</div>
          <h2>Response Conventions</h2>
          <p>Should-see / should-not-see: the JSON contracts the API should expose for each condition, already matching the working conventions in this API family.</p>
        </div>
        <div class="grid grid-3">
          <div v-for="(p, i) in targetPayloads" :key="p.label" class="card" v-reveal:up="i * 80" v-tilt3d>
            <h3 style="font-size: 15px">{{ p.label }}</h3>
            <p style="margin-bottom: 14px">{{ p.note }}</p>
            <pre class="code-block">{{ p.json }}</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- Live API demo -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Showcase · This Site's Own API</div>
          <h2>Live API Demo</h2>
          <p>
            This portfolio runs a real Nitro API under <code>/api/*</code> — with proper status codes,
            query filters and a structured fail convention. Click a request to execute it live.
          </p>
        </div>

        <div class="filter-bar" v-reveal:up>
          <button
            v-for="(d, i) in demos"
            :key="d.id"
            class="filter-btn"
            :class="{ active: activeIdx === i }"
            @click="runDemo(i)"
          >
            <span class="mono">{{ d.method }}</span> {{ d.path }}
          </button>
        </div>

        <pre class="code-block terminal" v-reveal:blur="120" style="white-space: pre-wrap; min-height: 260px">{{ liveOutput || '… running request …' }}</pre>

        <p class="mono" style="color: var(--muted); font-size: 13px; margin-top: 10px">
          Expected: {{ demos[activeIdx].expect }} — {{ demos[activeIdx].desc }}
        </p>
      </div>
    </section>
  </div>
</template>