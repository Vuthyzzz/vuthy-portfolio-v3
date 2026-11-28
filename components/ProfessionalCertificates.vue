<script setup lang="ts">
import { certificates, certificateVendors, type Certificate } from '~/data/professionlCertificate'

const vendor = ref('All')
const vendors = ['All', ...certificateVendors]

const shown = computed(() =>
  vendor.value === 'All' ? certificates : certificates.filter(c => c.vendor === vendor.value)
)

// ---- lightbox: enlarge a certificate without leaving the page ----
const active = ref<Certificate | null>(null)
/** true while the enlarged image is displayed at full size (scrollable). */
const zoomed = ref(false)
/** Images that fail to load get a text placeholder instead of a broken icon. */
const broken = ref<Record<string, true>>({})

function openCert(c: Certificate) {
  active.value = c
  zoomed.value = false
}

function markBroken(img: string) {
  broken.value[img] = true
}

function closeCert() {
  active.value = null
  zoomed.value = false
}

function toggleZoom() {
  zoomed.value = !zoomed.value
}

function onKey(e: KeyboardEvent) {
  if (!active.value) return
  if (e.key === 'Escape') closeCert()
  else if (e.key === 'z' || e.key === 'Z' || e.key === '+' || e.key === '=') toggleZoom()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(active, (c) => { document.body.style.overflow = c ? 'hidden' : '' })
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="filter-bar" v-reveal:up>
        <button
          v-for="v in vendors"
          :key="v"
          class="filter-btn"
          :class="{ active: vendor === v }"
          @click="vendor = v"
        >
          {{ v }}
        </button>
      </div>

      <p class="mono" style="color: var(--muted); margin-bottom: 20px; font-size: 13px">
        {{ shown.length }} / {{ certificates.length }} certificates shown - click a card or press
        &quot;View certificate&quot; to enlarge it.
      </p>

      <div class="cert-grid">
        <figure v-for="(c, i) in shown" :key="c.img" class="cert-card" v-reveal:up="i * 45">
          <!-- thumbnail: click anywhere on it to enlarge -->
          <a class="cert-thumb" :href="c.img" :aria-label="`Enlarge ${c.title}`" @click.prevent="openCert(c)">
            <img
              v-if="!broken[c.img]"
              :src="c.img"
              :alt="`${c.title} certificate`"
              loading="lazy"
              decoding="async"
              @error="markBroken(c.img)"
            />
            <span v-else class="cert-thumb-missing">Preview unavailable</span>
            <span class="cert-thumb-zoom" aria-hidden="true">Zoom</span>
          </a>

          <figcaption>
            <span class="cert-vendor">{{ c.vendor }}</span>
            <h3>{{ c.title }}</h3>
            <p class="cert-about">{{ c.about }}</p>

            <div class="cert-meta">
              <span v-if="c.code" class="cert-tag">{{ c.code }}</span>
              <span v-if="c.date">{{ c.date }}</span>
            </div>

            <div class="cert-actions">
              <button class="btn btn-primary cert-btn" type="button" @click="openCert(c)">
                <span aria-hidden="true">&#128269;</span> View certificate
              </button>
            </div>
          </figcaption>
        </figure>
      </div>

      <p v-if="shown.length === 0" style="margin-top: 30px; color: var(--muted)">
        No certificates for this issuer yet.
      </p>
    </div>

    <!-- Enlarged certificate (lightbox): fit to screen, with an optional full-size zoom -->
    <Teleport to="body">
      <div
        v-if="active"
        class="cert-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="active.title"
        @click.self="closeCert"
      >
        <div class="cert-lightbox-inner">
          <div class="cert-lightbox-tools">
            <button class="cert-tool" type="button" :aria-pressed="zoomed" @click="toggleZoom">
              {{ zoomed ? 'Fit to screen' : 'Zoom in' }}
            </button>
            <a class="cert-tool" :href="active.img" target="_blank" rel="noopener noreferrer">Open original</a>
            <button class="cert-lightbox-close" type="button" aria-label="Close" @click="closeCert">
              &#10005;
            </button>
          </div>

          <div class="cert-lightbox-stage" :class="{ 'is-zoomed': zoomed }">
            <img
              :src="active.img"
              :alt="`${active.title} certificate`"
              :title="zoomed ? 'Click to fit on screen' : 'Click to view at full size'"
              @click="toggleZoom"
            />
          </div>

          <div class="cert-lightbox-meta">
            <div class="cert-lightbox-info">
              <span class="cert-vendor">{{ active.vendor }}</span>
              <h3>{{ active.title }}</h3>
              <p class="cert-about">{{ active.about }}</p>
              <div class="cert-meta">
                <span v-if="active.code" class="cert-tag">{{ active.code }}</span>
                <span v-if="active.date">{{ active.date }}</span>
                <span v-if="active.credential">ID {{ active.credential }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>
