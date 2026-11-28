<script setup lang="ts">
import { site, stats, services, skills, tools, terminalLines, gallery } from '~/data/site'
import { findings, findingSlug } from '~/data/findings'
import { targetSummary } from '~/data/engagement'

useHead({ title: 'Home' })

/* Animated “process” background: icon (inline SVG) · image · text — code / security / DevOps */
const codeIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'

const secIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'

const devopsIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M21 12a9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9z"></circle><path d="M12 12v3"></path></svg>'

const heroProcesses = [
  /* icons only */
  { type: 'code', kind: 'icon', icon: codeIcon, top: '10%', left: '8%', tx: '360px', ty: '-35px', dur: '11s', delay: '0s' },
  { type: 'sec', kind: 'icon', icon: secIcon, top: '18%', left: '78%', tx: '-260px', ty: '28px', dur: '10s', delay: '1.5s' },
  { type: 'devops', kind: 'icon', icon: devopsIcon, top: '26%', left: '14%', tx: '420px', ty: '-25px', dur: '13s', delay: '3s' },

  /* text only */
  { type: 'code', kind: 'text', text: 'git push origin main', top: '34%', left: '60%', tx: '-240px', ty: '32px', dur: '9s', delay: '4.5s' },
  { type: 'sec', kind: 'text', text: 'nmap -sV -T4 target', top: '44%', left: '10%', tx: '380px', ty: '-20px', dur: '12s', delay: '6s' },
  { type: 'devops', kind: 'text', text: '→ CI · build → test → deploy', top: '54%', left: '72%', tx: '-300px', ty: '40px', dur: '11s', delay: '2s' },

  /* icon + text */
  { type: 'code', kind: 'both', icon: codeIcon, text: 'docker build -t app .', top: '64%', left: '16%', tx: '400px', ty: '-18px', dur: '10s', delay: '5.5s' },
  { type: 'sec', kind: 'both', icon: secIcon, text: '🛡 WAF · rule blocked', top: '74%', left: '80%', tx: '-320px', ty: '36px', dur: '14s', delay: '7s' },
  { type: 'devops', kind: 'both', icon: devopsIcon, text: 'kubectl apply -f k8s/', top: '84%', left: '20%', tx: '440px', ty: '-22px', dur: '12s', delay: '1s' },

  /* image (from assets) */
  { type: 'devops', kind: 'img', src: '/assets/images/coding.jpg', alt: 'coding', top: '90%', left: '70%', tx: '-280px', ty: '30px', dur: '10s', delay: '3.5s' },
]
</script>

<template>
  <div>

    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <!-- Animated dev / sec / devops process background -->
        <div class="hero-bg" aria-hidden="true">
          <span
            v-for="(p, i) in heroProcesses"
            :key="i"
            class="proc"
            :class="[`proc-${p.type}`, `proc-${p.kind}`]"
            :style="{
              top: p.top,
              left: p.left,
              '--tx': p.tx,
              '--ty': p.ty,
              'animation-duration': p.dur,
              'animation-delay': p.delay,
            }"
          >
            <span v-if="p.icon" class="proc-icon" v-html="p.icon"></span>
            <img v-if="p.src" class="proc-img" :src="p.src" :alt="p.alt || ''" loading="lazy" />
            <span v-if="p.text" class="proc-text">{{ p.text }}</span>
          </span>
        </div>
        <div class="hero-grid">
          <div>
            <div class="kicker" v-reveal:down>Portfolio</div>
            <h1 v-reveal:down="90">NOP VUTHY</h1>
            <p class="hero-role" v-reveal:up="120">
              IT Developer &amp; <span class="accent">DevOps Engineer</span> · Cybersecurity <br> AI Engineer is Cooming soon
            </p>
            <p class="sub" v-reveal:up="170">{{ site.tagline }}</p>
            <div class="hero-cta" >
              <NuxtLink to="/aboutme" class="btn btn-primary">View Executive Report →</NuxtLink>
              <NuxtLink to="/project" class="btn btn-outline">Browse Findings</NuxtLink>
            </div>
          </div>

          <div>
            <div class="me-box" v-reveal:right="120" v-tilt3d>
              <img src="/assets/images/vuthydevops.png" alt="Nop Vuthy (Xi Yong)" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Scanner terminal & stats -->
    <section class="section">
      <div class="container">
        <div class="hero-grid">
          <div class="section-head" style="margin-bottom: 0" v-reveal:left>
            <div class="kicker">What I do</div>
            <h2>IT Developer, DevOps Engineer &amp; Cybersecurity</h2>
          </div>

          <div class="terminal" aria-label="Simulated scanner output" v-reveal:right="120" v-tilt3d>
            <div class="terminal-bar">
              <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
              <span class="title">kali@sysadm: ~/informations</span>
            </div>
            <div class="terminal-body">
              <div v-for="(line, i) in terminalLines" :key="i" class="ln">
                <span class="no">{{ i + 1 }}</span>
                <span :class="line.cls">{{ line.text }}</span>
              </div>
              <div class="ln"><span class="no">12</span><span class="c-ok">$</span><span class="blink c-dim">▌</span></div>
            </div>
          </div>
        </div>

        <div class="stats-strip">
          <div v-for="(s, i) in stats" :key="s.lbl" class="stat" v-reveal:up="i * 70">
            <div class="num">{{ s.num }}</div>
            <div class="lbl">{{ s.lbl }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">About Me</div>
          <h2>ABOUT &amp; ME</h2>
          <p>
            My name is Vuthy, everyone can call me (Xi Yong). Nowadays I am an IT Developer and DevOps Engineer at a company. I use my life to learn and
            practice IT Development and DevOps with 1.5+ years of experience. My plan is to keep improving my skills more and more. I like to learn
            Information Technology.
          </p>
        </div>

        <div class="grid grid-2">
          <div class="card" v-reveal:left v-tilt3d>
            <span class="ref mono" style="color: var(--muted); font-size: 12px">My Background</span>
            <ul class="check-list" style="margin-top: 8px">
              <li><code style="color: var(--blue)">IT Developer — Developing web applications, APIs, and software solutions.</code></li>
              <li><code style="color: var(--blue)">DevOps Engineer — Automating application deployment, CI/CD pipelines, infrastructure provisioning, containerization, monitoring, system operations, and reliable software delivery.</code></li>
              <li><code style="color: var(--blue)">Windows Server Administrator — Managing Windows Server, Active Directory, DNS, DHCP, IIS, and system services.</code></li>
              <li><code style="color: var(--blue)">Linux Server Administrator — Managing Linux servers, networking, services, security, Docker, and system administration.</code></li>
              <li><code style="color: var(--blue)">VMware &amp; Virtualization Administrator — Managing VMware virtual environments, virtual machines, vCenter Server, ESXi hosts, virtual networking, storage, snapshots, and resource allocation.</code></li>
              <li><code style="color: var(--blue)">Cyber Security — Applying security practices to identify vulnerabilities and protect infrastructure, applications, systems, and data.</code></li>
            </ul>
          </div>

          <div class="card" v-reveal:right v-tilt3d>
            <span class="ref mono" style="color: var(--muted); font-size: 12px">Outcome</span>
            <ul class="check-list" style="margin-top: 8px">
              <li>Building Web Applications — Developing reliable, scalable, and user-friendly web applications and APIs.</li>
              <li>Automating Deployment &amp; Infrastructure — Building CI/CD pipelines, automating application deployment and infrastructure provisioning, managing containers and environments, and improving the reliability, consistency, and efficiency of software delivery.</li>
              <li>Ensuring Reliability &amp; Scalability — Designing systems with monitoring, high availability, load balancing, and scalable infrastructure.</li>
              <li>Implementing Security Best Practices — Applying secure development, server hardening, vulnerability assessment, and DevSecOps practices.</li>
              <li>Managing Virtual Infrastructure — Deploying, configuring, and maintaining VMware vCenter Server and ESXi environments, including virtual machines, virtual networking, storage, snapshots, resource allocation, and infrastructure management.</li>
              <li>Protecting Systems &amp; Data — Identifying threats, reducing security risks, and protecting applications, infrastructure, and sensitive data.</li>
            </ul>
          </div>
        </div>

        <div class="hero-cta" style="margin-top: 28px">
          <NuxtLink to="/aboutme" class="btn btn-primary">Full Report →</NuxtLink>
          <NuxtLink to="/methodology" class="btn btn-outline">Methodology</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Education -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">At a Glance</div>
          <h2>Educational Background</h2>
        </div>

        <div class="table-wrap" v-reveal:tilt>
          <table>
            <thead>
              <tr>
                <th>Target</th><th>Year</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="t in targetSummary" :key="t.target" style="font-weight: 600">
                <td><b>{{ t.target }}</b></td>
                <td>{{ t.year }} - {{ t.to }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid grid-2" style="margin-top: 38px">
          <div class="card-form" v-reveal:left>
            <p>
              This picture is from 2025, when I work as an IT Developer and DevOps Engineer at RMO Technology. It is a good time for me to grow and
              learn, because everything is new for me. I really enjoy my life like this.
            </p>
          </div>

          <div class="card-form" style="display: flex; justify-content: center; align-items: center">
            <img src="/assets/images/vuthy.jpg" alt="Nop Vuthy at RMO Technology" v-reveal:zoom v-tilt3d style="width: 100%; max-width: 320px; border-radius: 8px; box-shadow: var(--shadow)" />
          </div>
        </div>

        <div class="grid grid-2" style="margin-top: 38px">
          <div class="card-form" style="display: flex; justify-content: center; align-items: center">
            <img src="/assets/images/coding.jpg" alt="Coding at the desk" v-reveal:zoom v-tilt3d style="width: 100%; max-width: 420px; border-radius: 8px; box-shadow: var(--shadow)" />
          </div>

          <div class="card-form" v-reveal:right>
            <p>
              From development to deployment and security, I keep improving every single day — building web applications and APIs, automating delivery
              with CI/CD, and applying cybersecurity best practices across the systems I manage.
            </p>
          </div>
        </div>

        <div class="grid grid-3" style="margin-top: 38px">
          <NuxtLink v-for="(f, i) in findings" :key="f.title" :to="`/findings/${findingSlug(f)}`" class="card" v-reveal:up="i * 60" v-tilt3d>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px">
              <span v-if="f.ref" class="ref mono" style="font-size: 12px; color: var(--muted)">#{{ f.ref }}</span>
              <SeverityBadge :severity="f.severity" />
            </div>
            <b style="font-size: 14.5px; line-height: 1.45">{{ f.title }}</b>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Gallery: 4 images with text -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Gallery</div>
          <h2>My Gallery</h2>
          <p>My journey as an IT Developer &amp; DevOps Engineer, shown in four images with text.</p>
        </div>
        <div class="grid grid-4">
          <figure v-for="(g, i) in gallery" :key="g.src" class="image-card" v-reveal:up="i * 90" v-tilt3d>
            <img :src="g.src" :alt="g.alt" loading="lazy" />
            <figcaption>
              <h3>{{ g.title }}</h3>
              <p>{{ g.desc }}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Expertise -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal:up>
          <div class="kicker">Expertise</div>
          <h2>Top 3 Areas of Expertise</h2>
        </div>
        <div class="grid grid-3">
          <div v-for="(s, i) in services" :key="s.title" class="card" v-reveal:up="i * 90" v-tilt3d>
            <h3>🛡 {{ s.title }}</h3>
            <p>{{ s.desc }}</p>
            <ul class="check-list">
              <li v-for="item in s.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills & tools -->
    <section class="section section-alt">
      <div class="container">
        <div class="grid grid-2" style="align-items: start">
          <div>
            <div class="section-head" style="margin-bottom: 20px" v-reveal:up>
              <div class="kicker">Craft</div>
              <h2>Skills</h2>
            </div>
            <div v-for="(sk, i) in skills" :key="sk.name" v-reveal:left="i * 45" style="margin-bottom: 16px">
              <div style="display: flex; justify-content: space-between; font-size: 13.5px; margin-bottom: 6px">
                <span>{{ sk.name }}</span>
                <span class="mono" style="color: var(--green)">{{ sk.value }}%</span>
              </div>
              <div style="height: 6px; background: var(--border); border-radius: 999px; overflow: hidden">
                <div :style="{ width: sk.value + '%', height: '100%', background: 'linear-gradient(90deg, var(--green-dim), var(--green))', borderRadius: '999px' }"></div>
              </div>
            </div>
          </div>

          <div>
            <div class="section-head" style="margin-bottom: 20px" v-reveal:up>
              <div class="kicker">Arsenal</div>
              <h2>Tools &amp; Standards</h2>
            </div>
            <div>
              <span v-for="(t, i) in tools" :key="t" class="tool-chip" v-reveal:zoom="i * 25">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section">
      <div class="container">
        <div class="card" v-reveal:flip style="text-align: center; border-color: var(--border-strong); padding: 48px 24px">
          <h2 style="font-size: clamp(24px, 3vw, 34px); margin-bottom: 12px">Need a security assessment?</h2>
          <p style="max-width: 520px; margin: 0 auto 24px; color: var(--text-soft)">
            Let's harden your web application and API estate — external or internal, with
            evidence-backed reporting your stakeholders can act on.
          </p>
          <a :href="`mailto:${site.email}`" class="btn btn-primary">Get in touch →</a>
        </div>
      </div>
    </section>
  </div>
</template>
