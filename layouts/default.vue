<script setup lang="ts">
import { navLinks } from '~/data/site'

const navOpen = ref(false)
const links = navLinks

useHead({
  titleTemplate: (s) => (s ? `${s} — Portfolio` : 'Portfolio')
})

// Close the mobile nav on route change
watch(() => useRoute().fullPath, () => { navOpen.value = false })
</script>
<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="container">
        <NuxtLink to="/" class="brand">
          <span class="logo">Δ</span>
          <span>
            DevThyOps
          </span>
        </NuxtLink>

        <button class="nav-toggle" aria-label="Toggle navigation" @click="navOpen = !navOpen">
          {{ navOpen ? '✕' : '☰' }}
        </button>

        <nav class="nav" :class="{ open: navOpen }">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
        </nav>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>
