<<<<<<< HEAD
# JACCS Finance — Web & API PT | VAPT Portfolio (Nuxt 3)

A modern portfolio / case-study website built with **Nuxt 3 + Vue 3** that presents the
**External & Internal Web and API Penetration Testing Report** for JACCS Finance
(finding details, severity/CVSS/CWE mapping, executive summary, methodology, remediation).

## ✨ Features

- 🎯 **Home** — hero + simulated terminal, stats, featured engagement, services, skills & tools
- 📋 **Executive Report** — executive summary, top vulnerabilities, target findings table, in-scope hosts, assessment parameters, objectives & limitations
- 🔌 **API Security** (`/api-security`) — API assessment showcase: in-scope API hosts, API findings (8.1/8.2/8.7), OWASP API Security Top 10 (2023) coverage, target-state JSON payloads, and a **live demo of this site's own API**
- 🔎 **Findings** — all 9 validated findings (8.1–8.7 External + INT-1/INT-2 Internal-only HSTS items) with live **severity + host filtering**
- 🧾 **Finding detail** — `description / risk / evidence / recommendation` per finding, mapped to CVSS, CWE & MITRE ATT&CK
- 🧭 **Methodology** — six-phase OWASP-aligned approach & severity classification table
- 🌙 Dark security-themed responsive design (no UI framework — custom CSS design system)

## 🛡 Applied Hardening (playground replication)

This site replicates the tested stack (Nuxt/Nitro), so the fixes from the action plan are
**actually implemented here** — use it as a working reference for the remediation:

| Finding | Fix applied in this repo |
|---|---|
| 8.3 / INT-1 / INT-2 — HSTS not enforced / max-age=0 | `server/middleware/security-headers.ts` → `Strict-Transport-Security: max-age=31536000; includeSubDomains` on every response |
| 8.4 — Missing CSP | same file → `Content-Security-Policy-Report-Only` (validate → tighten → enforce, per the action plan) |
| 8.5 — HTTP Method Over-Acceptance (PUT/DELETE) | `server/middleware/method-allowlist.ts` → mutating verbs rejected with `405` + `Allow: GET, HEAD, OPTIONS` |
| INT-1 — /robots.txt returned HTTP 500 | `public/robots.txt` → plain static 200 response |

Findings 8.1 / 8.2 / 8.6 / 8.7 concern the JACCS backend APIs (NestJS/Express JWT middleware,
root-path diagnostics, load-balancer cookies) — the full step-by-step fixes for those live on the
**Action Plan** page (`/action-plan`, data in `data/remediation.ts`).

## 🔌 Built-in API (Nitro server routes)

The site ships a real API under `/api/*` with proper status codes and a structured
`{ status, code, data }` convention — demonstrating healthy API design:

| Endpoint | Status | Returns |
|---|---|---|
| `GET /api/health` | 200 | `{ "status": "ok" }` — minimal, non-identifying liveness payload |
| `GET /api/findings` | 200 | All findings (filters: `?severity=Medium`, `?host=...`) |
| `GET /api/findings/:slug` | 200 / 404 | Single finding or structured fail body |
| `GET /api/engagement` | 200 | Scope, methodology, classification, exec summary |

## 🚀 Getting Started

```bash
npm install        # install dependencies
npm run dev        # start dev server → http://localhost:3000
```

## 🏗 Production

```bash
npm run build      # production build → .output/
npm run preview    # preview the production build
npm run generate   # static export → dist/ (for static hosting)
```

## ⚙️ CI/CD

- [Jenkinsfile](./Jenkinsfile) checks types, generates the static site, and archives `.output/public/` as a build artifact. The Jenkins agent must support Docker.
- [GitHub Actions workflow](./.github/workflows/deploy.yml) builds and deploys the site to GitHub Pages.

## 📁 Project Structure

```
├── app.vue                    # Nuxt root component
├── nuxt.config.ts             # Nuxt config + head/SEO
├── assets/css/main.css        # design system (tokens, components, responsive)
├── data/
│   ├── site.ts                # portfolio meta, services, skills, tools, terminal lines
│   ├── engagement.ts          # exec summary, scope, methodology, classification, limitations
│   ├── findings.ts            # all 9 findings with full detail (external report §7/§8 + internal INT-1/INT-2)
│   └── api-security.ts        # OWASP API Top 10 coverage, tech stack, target-state payloads
├── layouts/default.vue        # sticky header + footer nav
├── public/robots.txt          # static robots — fix for the /robots.txt 500 (INT-1)
├── server/middleware/         # Nitro middleware (applied hardening — see table above)
│   ├── security-headers.ts    # HSTS + CSP-Report-Only (8.3 / 8.4 / INT-1 / INT-2)
│   └── method-allowlist.ts    # 405 for PUT/DELETE (8.5)
├── components/
│   ├── SeverityBadge.vue      # severity pill (Critical→Info)
│   └── FindingCard.vue        # finding card used on the findings board
├── server/api/                # Nitro API routes (see table above)
│   ├── health.get.ts
│   ├── findings.get.ts
│   ├── findings/[slug].get.ts
│   └── engagement.get.ts
└── pages/
    ├── index.vue              # portfolio home
    ├── report.vue             # executive report / case study
    ├── api-security.vue       # API assessment showcase + live API demo
    ├── findings.vue           # filterable findings board
    ├── findings/[slug].vue    # per-finding detail page
    └── methodology.vue        # methodology + classification
```

## 📝 Tailoring

All content lives in `data/*.ts` — update names, hosts, findings, or remediation copy there.
Severity styling is configurable in `assets/css/main.css` under the `.sev-*` classes.

> **Note:** This site is a presentation/portfolio artifact. Hostnames, IP addresses and findings
> come from the engagement report and should be sanitized before any public release.

## 🖼 Adding an image to a finding

`img` in `data/findings.ts` drives both the thumbnail on the findings board
(`components/FindingCard.vue`) and the evidence screenshot on the detail page
(`pages/findings/[slug].vue`). Leave it out and the finding simply renders without an image.

**1. Drop the file in `public/` (recommended for evidence screenshots):**

```
public/assets/images/findings/8-1-info-disclosure.png
```

**2. Reference it with the `publicImage()` helper** (`data/findings.ts`) — it adds the
`/assets/images/` prefix and percent-encodes spaces/special characters for you, so the original
file names can be used as-is:

```ts
{
  img: publicImage('13. Oracle Cloud Infrastructure 2025 Certified Foundations Associate.png'),
  title: 'Oracle Certified Foundations Associate',
  // ...
}
```

A plain root-relative string (`img: '/assets/images/findings/8-1-info-disclosure.png'`) or an
absolute `https://` URL works too, but paths with spaces must then be percent-encoded by hand
(`%20`). Sub-folders are supported: `publicImage('findings/8-1-info-disclosure.png')`.

> ⚠️ Never point `img` at a file that does not exist — the thumbnail then never appears. The card
> and the detail page hide the image automatically if the file is missing (`@error` guard), so a
> dead path fails silently instead of showing a broken-image icon.

`assets/images/` (the *other* folder) is bundled by Vite instead of being served as-is, so a
plain string path in a data file will **not** resolve from there — files only get a hashed URL
when they are imported (`import shot from '~/assets/images/x.png'`) or referenced as
`~/assets/images/x.png` directly in a template. Keep data-driven paths in `public/`.

## 🎓 Certificates & training gallery

`pages/certifications.vue` renders `<CertificateGallery />` **first** — the header's
"Certifications" link lands straight on the certificate cards, with the findings board below.
Everything comes from `data/certificates.ts`, where each entry carries the details printed on the
certificate itself:

```ts
{
  vendor: 'Red Hat',                          // issuing organisation - drives the filter bar
  title: 'Red Hat System Administration I (RH124) - Ver. 10.0',   // name as printed
  code: 'RH124',                              // course / exam code
  date: 'February 19, 2026',                  // completion or issue date
  about: 'Red Hat Enterprise Linux 10 fundamentals: ...',         // "what this is about"
  img: publicImage('1. Red Hat System Administration I.png'),
  verify: 'https://www.credly.com/badges/740f5eef-...',           // badge link, reference only
  credential: 'LF-ekqsx1nwk2'                 // credential ID, if the issuer prints one
}
```

Only `title`, `vendor`, `img` and `about` are required. `code` and `date` render as small mono
chips on the card, and `credential` shows as an `ID …` chip in the enlarged view. `verify` is kept
in the data as the badge URL that is printed on the certificate, but the gallery deliberately renders
**no** external link for it — the image is the proof, and a Credly URL answers `200` for any UUID, so
it is not a useful check. `about` is the line that explains what the certificate actually covers, so
keep it to one or two plain sentences.

**Viewing a certificate — one path only.** The card has a single action, `🔍 View certificate`
(the thumbnail is clickable and is the same trigger), which opens the lightbox with the document fit
to the screen. A `Zoom in` / `Fit to screen` toggle (clicking the image works too, as does the `Z`
key) switches to full size with scrolling; `Open original` in the toolbar opens the raw PNG in a new
tab, and `Esc`, the ✕ button or a click on the backdrop closes the overlay.

**Missing files fail soft.** If an image is renamed or deleted the card shows a "Preview
unavailable" placeholder instead of a broken-image icon (`@error` guard in
`components/CertificateGallery.vue`).

**Housekeeping — file names that do not match their content:**

| file in `public/assets/images/` | actually contains |
| --- | --- |
| `3. Red Hat OpenShift Administration I … DO180).png` | a byte-identical copy of the **RH134** certificate (same MD5) — the DO180 entry is commented out in `data/certificates.ts` until the real certificate is exported |
| `20. GitHub.png` | **Introduction to GitOps (LFS169)** — there is no GitHub certificate in the folder |
| `19. Kubernets.png` | Cognitive Class *Introduction to Containers, Kubernetes, and OpenShift* (CC0201EN) |
| `23. kubernet essential.png` | IBM *Containers & Kubernetes Essentials* badge |
| `21. AWS.png` | the AWS **practice question set** for CLF-C02, not the Cloud Practitioner exam itself |
| `2. …` and `3. …` | duplicates — drop one once DO180 is exported |
=======
# vuthy-portfolio-v3
>>>>>>> 159cd79d61472f7fa1b02329d60007a31ff62773
