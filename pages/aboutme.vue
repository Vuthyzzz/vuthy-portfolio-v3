<script setup lang="ts">
import { assessmentDetails, scope, objectives, limitations, execSummary, topofmyskills } from '~/data/engagement'
import { findings, severityOrder } from '~/data/findings'

useHead({ title: 'Executive Report' })

// Per-target severity counts derived from the validated findings list
const testingSummary = computed(() =>
  scope.map((host) => {
    const hostKey = host.host.split('/')[0]
    const counts = severityOrder.map((s) => findings.filter((f) => f.host === hostKey && f.severity === s).length)
    return { target: host.host, counts }
  })
)


useHead({ title: 'Findings' })

const sevFilter = ref('All')
const hostFilter = ref('All')

const hosts = computed(() => ['All', ...new Set(findings.map(f => f.host))])

const filtered = computed(() => {
  return findings.filter((f) => {
    const okSev = sevFilter.value === 'All' || f.severity === sevFilter.value
    const okHost = hostFilter.value === 'All' || f.host === hostFilter.value
    return okSev && okHost
  })
})

</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Information Technology</div>
        <h1 v-reveal:down="80">ABOUT ME</h1>
        <p v-reveal:up="160">
          Life in High School &amp; University is a journey of self-discovery, growth, and learning. 
          It is a time to explore new ideas, develop skills, and build relationships that will last a lifetime.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-2" style="align-items: start">
          <div v-reveal:left>
            <div class="detail-block">
              <h3>Introduction My self</h3>
              <p v-for="(p, i) in execSummary" :key="i" style="margin-bottom: 14px">{{ p }}</p>
            </div>

            <div class="detail-block">
              <h3>Top of My Skills</h3>
              <ul class="check-list">
                <li v-for="tv in topofmyskills" :key="tv">{{ tv }}</li>
              </ul>
            </div>
          </div>

          <div v-reveal:right>
            <div class="detail-block">
              <h3>My Certificates</h3>
            </div>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Type of Certificate</th></tr>
                </thead>
                <tbody>
                  <tr v-for="t in testingSummary" :key="t.target" style="font-weight: 600">
                    <td><b>{{ t.target }}</b></td>
                    
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="callout" style="margin-top: 22px" v-reveal:up="120">
              Mind set is everything. With the right mindset, you can achieve anything you set your mind to. Believe in yourself, stay positive, and never give up on your dreams.
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Dev</div>
          <h2> Type of Certificates</h2>
          <p>Both API hosts resolve to the same IP (192.168.70.102); each was tested independently over HTTPS via SNI/Host-header routing.</p>
        </div>
        <div class="table-wrap" v-reveal:up>
          <table>
            <thead><tr><th>Type of Certificate</th><th>Total</th><th>Role</th></tr></thead>
            <tbody>
              <tr v-for="h in scope" :key="h.host">
                <td><code>{{ h.host }}</code></td>
                <td class="mono">{{ h.number }}</td>
                <td>{{ h.type }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>




    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Assessment Details</div>
          <h2>Engagement Parameters</h2>
        </div>
        <div class="table-wrap" v-reveal:up>
          <table class="kv-table">
            <tbody>
              <tr v-for="a in assessmentDetails" :key="a.label">
                <td>{{ a.label   }}</td>
                <td>{{ a.value }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid grid-2" style="margin-top: 36px; align-items: start">
          <div class="card" v-reveal:left v-tilt3d>
            <h3>Objectives</h3>
            <ul class="check-list">
              <li v-for="o in objectives" :key="o">{{ o }}</li>
            </ul>
          </div>
          <div class="card" v-reveal:right v-tilt3d>
            <h3>Limitations</h3>
            <ul class="check-list">
              <li v-for="(l, i) in limitations" :key="i">{{ l }}</li>
            </ul>
          </div>
        </div>

        <div style="margin-top: 32px; display: flex; gap: 14px; flex-wrap: wrap" v-reveal:up>
          <NuxtLink to="/project" class="btn btn-primary">Review All Findings →</NuxtLink>
          <NuxtLink to="/methodology" class="btn btn-outline">Methodology &amp; Classification</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>


