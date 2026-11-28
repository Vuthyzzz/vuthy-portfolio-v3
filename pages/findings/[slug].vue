<script setup lang="ts">
import { findFindingBySlug } from '~/data/findings'

const route = useRoute()
const finding = computed(() => findFindingBySlug(String(route.params.slug)))

/** If the image file is missing/404s, hide it instead of showing a broken icon. */
const imgFailed = ref(false)
watch(() => route.params.slug, () => { imgFailed.value = false })

useHead({
  title: () => {
    const f = finding.value
    if (!f) return 'Finding not found'
    return f.ref ? `${f.ref}. ${f.title}` : f.title
  }
})

if (!finding.value) {
  throw createError({ statusCode: 404, statusMessage: 'Finding not found', fatal: true })
}
</script>

<template>
  <div v-if="finding">
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb">
          <NuxtLink to="/project">← All findings</NuxtLink>
        </div>
        <div class="kicker" v-reveal:down>
          <template v-if="finding.ref">Finding {{ finding.ref }} · </template>{{ finding.host }}
        </div>
        <h1 v-reveal:down="70">{{ finding.title }}</h1>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 14px" v-reveal:up="150">
          <SeverityBadge :severity="finding.severity" />
          <span class="filter-btn" style="cursor: default">{{ finding.cvss }}</span>
          <span class="filter-btn" style="cursor: default">CWE: {{ finding.cwe }}</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 860px">
        <div class="table-wrap" style="margin-bottom: 30px" v-reveal:up>
          <table class="kv-table">
            <tbody>
              <tr v-if="finding.ref"><td>Reference</td><td>{{ finding.ref }}</td></tr>
              <tr><td>Severity</td><td><SeverityBadge :severity="finding.severity" /></td></tr>
              <tr><td>Affected Host</td><td class="mono">{{ finding.host }}</td></tr>
              <tr><td>CVSS</td><td>{{ finding.cvss }}</td></tr>
              <tr><td>CWE</td><td>{{ finding.cwe }}</td></tr>
              <tr><td>MITRE ATT&amp;CK</td><td>{{ finding.mitre }}</td></tr>
            </tbody>
          </table>
        </div>

        <div class="detail-block" v-reveal:up>
          <h3>Description</h3>
          <p>{{ finding.description }}</p>
        </div>

        <div class="detail-block" v-reveal:up="60">
          <h3>Risk</h3>
          <p>{{ finding.risk }}</p>
        </div>

        <div class="detail-block" v-reveal:up="60">
          <h3>Evidence</h3>
          <div class="callout warn">
            <span class="mono">{{ finding.evidence }}</span>
          </div>

          <!-- Evidence screenshot — served from public/assets/images/... (or any https URL) -->
          <figure v-if="finding.img && !imgFailed" class="evidence-shot">
            <a :href="finding.img" target="_blank" rel="noopener noreferrer">
              <img
                :src="finding.img"
                :alt="`Evidence capture — ${finding.title}`"
                loading="lazy"
                decoding="async"
                @error="imgFailed = true"
              />
            </a>
            <figcaption>Evidence capture · {{ finding.title }} — click to open full size</figcaption>
          </figure>
        </div>

        <div class="detail-block" v-reveal:up="60">
          <h3>Recommendation</h3>
          <ul class="check-list">
            <li v-for="(r, i) in finding.recommendation" :key="i">{{ r }}</li>
          </ul>
        </div>

        <div style="display: flex; gap: 14px; margin-top: 26px; flex-wrap: wrap" v-reveal:up="120">
          <NuxtLink to="/project" class="btn btn-outline">← Back to findings</NuxtLink>
          <NuxtLink to="/aboutme" class="btn btn-primary">Executive Report →</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>