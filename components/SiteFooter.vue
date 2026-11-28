<script setup lang="ts">
import { site, navLinks, standards } from '~/data/site'

const year = new Date().getFullYear()

const socials = [
  { label: 'LinkedIn', url: site.socials.linkedin },
  { label: 'GitHub', url: site.socials.github },
  { label: 'Burp Suite', url: site.socials.burp }
]

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid" v-reveal:up>
        <!-- Brand -->
        <div class="footer-col">
          <NuxtLink to="/" class="brand" aria-label="DevThyOps home">
            <span class="logo">Δ</span>
            <span>DevThyOps</span>
          </NuxtLink>
          <p class="footer-tagline">
            IT Developer · DevOps Engineer · Cybersecurity Researcher —
            building, automating and securing web platforms and APIs.
          </p>
          <div class="footer-socials">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-chip"
            >↗ {{ s.label }}</a>
          </div>
        </div>

        <!-- Sitemap -->
        <div class="footer-col">
          <h4>Navigate</h4>
          <ul class="footer-links">
            <li v-for="l in navLinks" :key="l.to">
              <NuxtLink :to="l.to">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="footer-col">
          <h4>Contact</h4>
          <ul class="footer-contact">
            <li>
              <span class="at">EMAIL</span>
              <a :href="`mailto:${site.email}`">{{ site.email }}</a>
            </li>
            <li>
              <span class="at">LOCATION</span>
              <span>{{ site.location }}</span>
            </li>
            <li>
              <span class="at">SCOPE</span>
              <NuxtLink to="/contact">Request an assessment →</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Standards -->
        <div class="footer-col">
          <h4>Standards</h4>
          <div class="footer-chips">
            <span v-for="s in standards" :key="s" class="footer-chip">{{ s }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="container footer-bottom" v-reveal:up="120">
      <p>© {{ year }} {{ site.brand }} · Security Research &amp; VAPT Portfolio — All rights reserved.</p>
      <button type="button" class="footer-top" aria-label="Back to top" @click="scrollTop">Back to top ↑</button>
    </div>
  </footer>
</template>