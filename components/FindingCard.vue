<script setup lang="ts">
import { findingSlug, type Finding } from '~/data/findings'

const props = defineProps<{ finding: Finding }>()

const slug = computed(() => findingSlug(props.finding))

/** If the image file is missing/404s, hide it instead of showing a broken icon. */
const imgFailed = ref(false)
</script>

<template>
  <article class="card finding-card" v-tilt3d>
    <figure v-if="finding.img && !imgFailed" class="finding-thumb">
      <img
        :src="finding.img"
        :alt="`Evidence preview — ${finding.title}`"
        loading="lazy"
        decoding="async"
        @error="imgFailed = true"
      />
    </figure>

    <div class="top">
      <span class="ref">
        <template v-if="finding.ref">Ref {{ finding.ref }} · </template>CWE {{ finding.cwe }}
      </span>
      <SeverityBadge :severity="finding.severity" />
    </div>

    <h3>
      <NuxtLink :to="`/findings/${slug}`">{{ finding.title }}</NuxtLink>
    </h3>

    <div class="meta">
      <span class="host">{{ finding.host }}</span>
      <span>{{ finding.cvss }}</span>
      <span>{{ finding.mitre }}</span>
    </div>

    <p>{{ finding.risk }}</p>

    <NuxtLink :to="`/findings/${slug}`" class="btn btn-outline" style="align-self: flex-start">
      Read finding →
    </NuxtLink>
  </article>
</template>