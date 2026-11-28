// ============================================================
// Hardening — remove the framework fingerprint.
//
// Nuxt's server renderer returns a hard-coded
// "x-powered-by: Nuxt" header for every rendered document (see
// .output/server/chunks/routes/renderer.mjs — return value of
// the render handler). Nuxt exposes no config option for it, so
// it is stripped here: the header adds no functionality and
// only tells a scanner which framework/generator to look up
// version-specific bugs for.
//
// Not tied to a published finding — it is a supporting control
// only, so nothing in data/findings.ts has to change.
// ============================================================

export default defineNitroPlugin((nitroApp) => {
  // Server-rendered documents: Nuxt's renderer returns the header
  // inside its response object, which Nitro applies to the event
  // *after* this hook runs — so deleting it here is enough.
  nitroApp.hooks.hook('render:response', (response) => {
    if (response?.headers) {
      delete response.headers['x-powered-by']
    }
  })

  // Belt-and-braces: strip it from any other response kind
  // (API, static asset, error page) as well.
  nitroApp.hooks.hook('beforeResponse', (event) => {
    removeResponseHeader(event, 'x-powered-by')
  })
})
