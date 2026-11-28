<script setup lang="ts">
import {
  preChecks,
  remediationItems,
  internalExtras,
  cspMiddlewareCode,
  hostFindingMap,
  type LayerRole
} from '~/data/remediation'

useHead({ title: 'Remediation Action Plan' })

const roleClass = (r: LayerRole) => ({
  'Primary': 'role-primary',
  'Fix here': 'role-fix',
  'Defense-in-depth': 'role-did',
  'Additional protection': 'role-extra',
  'Check first': 'role-check',
  'Important': 'role-important',
  'Possible': 'role-possible',
  'Conditional': 'role-possible'
} as Record<string, string>)[r] ?? 'role-extra'
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Findings 8.1 – 8.7 · Layers · Steps · Owners</div>
        <h1 v-reveal:down="80">Remediation Action Plan</h1>
        <p v-reveal:up="160">
          A layer-by-layer remediation plan for every validated finding — where to fix it
          (backend, middleware, gateway, Nginx, Cloudflare), the exact steps to execute, and the
          pre-checks to complete before any change goes live.
        </p>
      </div>
    </section>

    <!-- I. Pre-check list -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">I · Pre-check list</div>
          <h2>Before touching anything</h2>
          <p>Complete all of these before executing any remediation step below.</p>
        </div>
        <div class="grid grid-2">
          <div v-for="(p, i) in preChecks" :key="i" class="card precheck-card" v-reveal:up="(i % 2) * 90" v-tilt3d>
            <span class="precheck-num mono">{{ String(i + 1).padStart(2, '0') }}</span>
            <p>{{ p }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- II. Steps for do -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">II · Steps to do</div>
          <h2>Per-finding remediation steps</h2>
          <p>
            Each finding lists the responsibility layers (who fixes what) and the ordered
            execution steps — pre-check, fix, defense-in-depth, verify.
          </p>
        </div>

        <div v-for="item in remediationItems" :key="item.ref" class="plan-item card" v-reveal:up>
          <div class="plan-head">
            <span class="plan-ref mono">{{ item.ref }}</span>
            <h3>
              <NuxtLink v-if="item.slug" :to="`/findings/${item.slug}`">{{ item.title }}</NuxtLink>
              <template v-else>{{ item.title }}</template>
            </h3>
          </div>

          <div class="plan-layers">
            <span class="plan-layers-label mono">// responsibility layers</span>
            <div class="layer-chips">
              <span v-for="l in item.layers" :key="l.component" class="layer-chip" :class="roleClass(l.role)">
                <strong>{{ l.component }}</strong>
                <em>{{ l.role }}<template v-if="l.note"> · {{ l.note }}</template></em>
              </span>
            </div>
          </div>

          <div class="plan-steps">
            <span class="plan-layers-label mono">// steps to do</span>
            <ol class="step-list">
              <li v-for="(s, i) in item.steps" :key="i">{{ s }}</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <!-- Internal assessment extras -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Internal assessment · additional items</div>
          <h2>Internal-only HSTS &amp; error-handling items</h2>
          <p>Findings reproduced from the internal assessment that need their own fixes.</p>
        </div>
        <div v-for="item in internalExtras" :key="item.ref" class="plan-item card" v-reveal:up>
          <div class="plan-head">
            <span class="plan-ref mono">{{ item.ref }}</span>
            <h3>{{ item.title }}</h3>
          </div>
          <div class="plan-layers">
            <span class="plan-layers-label mono">// responsibility layers</span>
            <div class="layer-chips">
              <span v-for="l in item.layers" :key="l.component" class="layer-chip" :class="roleClass(l.role)">
                <strong>{{ l.component }}</strong>
                <em>{{ l.role }}<template v-if="l.note"> · {{ l.note }}</template></em>
              </span>
            </div>
          </div>
          <div class="plan-steps">
            <span class="plan-layers-label mono">// steps to do</span>
            <ol class="step-list">
              <li v-for="(s, i) in item.steps" :key="i">{{ s }}</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <!-- CSP middleware sample -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Finding 8.4 · ready-to-use starter</div>
          <h2>CSP Report-Only middleware (Nuxt / Nitro)</h2>
          <p>
            Drop this into <code class="mono">server/middleware/security-headers.ts</code> to start
            collecting CSP violation reports without breaking anything — tighten, then enforce.
          </p>
        </div>
        <pre class="code-block" v-reveal:blur="100">{{ cspMiddlewareCode }}</pre>
      </div>
    </section>

    <!-- Host → finding mapping -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Tracking matrix · hosts redacted</div>
          <h2>Host → finding mapping</h2>
          <p>Which host owns which remediation item (hostnames redacted for portfolio use).</p>
        </div>
        <div class="table-wrap" v-reveal:up>
          <table class="data-table">
            <thead>
              <tr><th>Affected host</th><th>Finding to remediate</th></tr>
            </thead>
            <tbody>
              <tr v-for="(m, i) in hostFindingMap" :key="i">
                <td class="mono host-cell">{{ m.host }}</td>
                <td>{{ m.finding }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

  </div>
</template>
