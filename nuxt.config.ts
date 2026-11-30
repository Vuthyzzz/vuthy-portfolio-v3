export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'DevThyOps — Web & API Penetration Testing | Portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Professional penetration testing portfolio — External & Internal Web and API security assessment for DevThyOps. Findings, methodology, evidence and remediation.' },
        { name: 'theme-color', content: '#0a0e14' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap' }
      ]
    }
  },
  nitro: {
    storage: {
      // Visitor analytics (server/utils/analytics.ts, /visitors) — persisted to disk.
      visits: { driver: 'fs', base: './.data/visits' },
      // Contact-form messages (server/utils/messages.ts) — persisted to disk.
      messages: { driver: 'fs', base: './.data/messages' }
    }
  }
})