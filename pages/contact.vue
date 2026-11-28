<script setup lang="ts">
import { site } from '~/data/site'

useHead({ title: 'Contact Me' })

const form = reactive({ name: '', email: '', subject: '', message: '', company: '' })
const errors = reactive<Record<string, string>>({})
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')
const feedback = ref('')

function clearErrors() {
  for (const key of Object.keys(errors)) delete errors[key]
}

async function submit() {
  if (status.value === 'sending') return
  clearErrors()
  feedback.value = ''
  status.value = 'sending'
  try {
    const res = await $fetch<{
      status: string
      code: string
      message?: string
      errors?: Record<string, string>
    }>('/api/contact', {
      method: 'POST',
      body: { ...form, referrer: document.referrer || '' }
    })

    if (res.status === 'success') {
      status.value = 'ok'
      feedback.value = 'Thanks! Your message was sent — I will get back to you soon.'
      Object.assign(form, { name: '', email: '', subject: '', message: '', company: '' })
    } else {
      status.value = 'error'
      feedback.value = res.message || 'Something went wrong.'
      if (res.errors) Object.assign(errors, res.errors)
    }
  } catch (e) {
    const data = (e as { data?: { message?: string; errors?: Record<string, string> } })?.data
    status.value = 'error'
    feedback.value = data?.message || 'Could not send your message. Please try again.'
    if (data?.errors) Object.assign(errors, data.errors)
  }
}
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Get in touch</div>
        <h1 v-reveal:down="80">Contact Me</h1>
        <p v-reveal:up="160">
          Have a project, a role, or a security question? Send a message with the form below and I will get
          back to you. You can also reach me directly by email or on LinkedIn / GitHub.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <form class="form" novalidate v-reveal:left @submit.prevent="submit">
            <div class="form-row">
              <div class="field" :class="{ invalid: errors.name }">
                <label for="c-name">Name *</label>
                <input id="c-name" v-model="form.name" type="text" autocomplete="name" placeholder="Your name" />
                <span v-if="errors.name" class="err">{{ errors.name }}</span>
              </div>
              <div class="field" :class="{ invalid: errors.email }">
                <label for="c-email">Email *</label>
                <input id="c-email" v-model="form.email" type="email" autocomplete="email" placeholder="you@example.com" />
                <span v-if="errors.email" class="err">{{ errors.email }}</span>
              </div>
            </div>

            <div class="field">
              <label for="c-subject">Subject</label>
              <input id="c-subject" v-model="form.subject" type="text" placeholder="What is this about?" />
            </div>

            <div class="field" :class="{ invalid: errors.message }">
              <label for="c-message">Message *</label>
              <textarea id="c-message" v-model="form.message" placeholder="Tell me about your project, role or question…"></textarea>
              <span v-if="errors.message" class="err">{{ errors.message }}</span>
            </div>

            <!-- Honeypot: invisible to people, bots fill it in and get dropped -->
            <div class="form-hp" aria-hidden="true">
              <label for="c-company">Company</label>
              <input id="c-company" v-model="form.company" type="text" tabindex="-1" autocomplete="off" />
            </div>

            <p v-if="feedback" class="form-status" :class="status === 'ok' ? 'ok' : 'err'" role="status">
              {{ feedback }}
            </p>

            <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap">
              <button class="btn btn-primary" type="submit" :disabled="status === 'sending'">
                {{ status === 'sending' ? 'Sending…' : 'Send message' }}
              </button>
              <span class="form-note">No spam — your details are only used to reply.</span>
            </div>
          </form>

          <aside class="contact-info" v-reveal:right>
            <div class="card">
              <div class="kv">
                <span class="at">Email</span>
                <a :href="`mailto:${site.email}`">{{ site.email }}</a>
              </div>
              <div class="kv">
                <span class="at">Location</span>
                <span>{{ site.location }}</span>
              </div>
              <div class="kv">
                <span class="at">Response time</span>
                <span>Usually within 1–2 days</span>
              </div>
            </div>

            <div class="card">
              <div class="kv">
                <span class="at">Elsewhere</span>
                <div class="footer-socials" style="margin-top: 10px">
                  <a class="social-chip" :href="site.socials.linkedin" target="_blank" rel="noopener noreferrer">↗ LinkedIn</a>
                  <a class="social-chip" :href="site.socials.github" target="_blank" rel="noopener noreferrer">↗ GitHub</a>
                  <a class="social-chip" :href="site.socials.burp" target="_blank" rel="noopener noreferrer">↗ Burp Suite</a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>
