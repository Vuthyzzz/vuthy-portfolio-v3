<script setup lang="ts">
import { methodology, classification } from '~/data/engagement'

useHead({ title: 'Methodology' })
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <div class="kicker" v-reveal:down>Section 5 · Approach</div>
        <h1 v-reveal:down="80">Methodology &amp; Classification</h1>
        <p v-reveal:up="160">
          A standard six-phase penetration testing methodology mapped to the OWASP Web Security
          Testing Guide (WSTG) and OWASP API Security Top 10 (2023), from an internal attacker perspective.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Six Phases</div>
          <h2>How Each Assessment Runs</h2>
        </div>

        <div class="card" style="padding: 8px 28px">
          <div v-for="(m, i) in methodology" :key="m.title" class="method-step" v-reveal:left="i * 60">
            <div class="idx">{{ i + 1 }}</div>
            <div>
              <h3>{{ m.title }}</h3>
              <p>{{ m.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Classification Definition</div>
          <h2>Severity Levels &amp; CVSS v3.1</h2>
          <p>The severity levels and corresponding CVSS v3.1 score ranges used throughout every report.</p>
        </div>

        <div class="table-wrap" v-reveal:up>
          <table>
            <thead><tr><th>Level</th><th>Score Range</th><th>Description</th></tr></thead>
            <tbody>
              <tr v-for="c in classification" :key="c.level">
                <td><SeverityBadge :severity="c.level as any" /></td>
                <td class="mono">{{ c.range }}</td>
                <td>{{ c.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout" style="margin-top: 24px" v-reveal:up="120">
          <b>Guidance references:</b> OWASP WSTG · OWASP API Security Top 10 (2023) · OWASP ASVS
          v4.0.3 · MITRE ATT&amp;CK · CVSS v3.1. Findings are scored at the point in time of testing.
        </div>
      </div>
    </section>
  </div>
</template>
