<script setup lang="ts">
import { findings, severityOrder, type Severity } from '~/data/findings'
import { certificates } from '~/data/certificates'
import { certificates as professionalCertificates } from '~/data/professionlCertificate'

useHead({ title: 'Certifications' })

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
    <!-- Section 1 - schooling, language & other training (data/certificates.ts) -->
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Certificates · {{ certificates.length }} certificates</div>
        <h1 v-reveal:down="80">Certificates &amp; Training</h1>
        <p v-reveal:up="160">
          High school, language and additional training - Saint Francis High School, the Industrial Technical
          Institute (ITI), ETEC Computer Center and more. Every card says what the certificate is about,
          with the course code and date - press "View certificate" to enlarge it, then zoom in for the
          full-size document.
        </p>
      </div>
    </section>

    <CertificateGallery />

    <!-- Section 2 - professional IT certifications (data/professionlCertificate.ts) -->
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Professional Certificates · {{ professionalCertificates.length }}</div>
        <h1 v-reveal:down="80">Professional Certificates &amp; Training</h1>
        <p v-reveal:up="160">
          Red Hat, Broadcom (VMware), Oracle University, The Linux Foundation, AWS, IBM and more. Every card
          says what the certificate is about, with the course code and date - press "View certificate" to
          enlarge it, then zoom in for the full-size document.
        </p>
      </div>
    </section>

    <ProfessionalCertificates />
  </div>
</template>
