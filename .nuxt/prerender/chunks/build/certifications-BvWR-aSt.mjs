import { defineComponent, ref, computed, resolveDirective, mergeProps, unref, watch, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrRenderAttr, ssrRenderTeleport } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { f as findings, p as publicImage } from './findings-DmHS2FR5.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import './server.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/destr/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/hookable/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/node-mock-http/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/drivers/fs.mjs';
import 'file:///E:/1.%20Information%202026/portfolio/node_modules/@nuxt/nitro-server/dist/runtime/utils/cache-driver.js';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ohash/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/klona/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/defu/dist/defu.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/scule/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/pathe/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/server.mjs';
import 'node:async_hooks';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/devalue/index.js';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/utils.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unhead/dist/plugins.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unctx/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-router/vue-router.node.mjs';

const certificates$1 = [
  // ---- High School ----
  {
    vendor: "High School",
    title: "High School Certificate (Grade 12)",
    date: "2023",
    about: "Grade 12 certificate from Saint Francois High School (Academic Year 2022-2023) - computer skills in MS Office (Word, Excel, PowerPoint), Internet and email.",
    img: publicImage("31. high school certificate.jpg")
  },
  {
    vendor: "High School",
    title: "Baccalaureate II (Bacc II) - Certificate of Upper Secondary Education",
    date: "November 06, 2023",
    about: "National Baccalaureate II (Bacc II) examination certificate issued by the Ministry of Education, Youth and Sport of Cambodia on 06 November 2023.",
    img: publicImage("35. Baccll.jpg")
  },
  // ---- Industrial Technical Institute (ITI) ----
  {
    vendor: "ITI Certificate",
    title: "Industrial Technical Institute (ITI) - Certificate",
    date: "2025",
    about: "Certificate from the Industrial Technical Institute (ITI), where I studied Information Technology from 2023 to 2025 on a full two-year scholarship.",
    img: publicImage("32. ITI certificate.jpg")
  },
  {
    // NOTE: second ITI document (`33. ITI certificate.jpg`) - confirm the exact title/date once checked.
    vendor: "ITI Certificate",
    title: "Industrial Technical Institute (ITI) - Graduation Certificate",
    date: "2025",
    about: "ITI graduation document confirming completion of the Information Technology programme and the final-year graduation thesis examination in 2025.",
    img: publicImage("33. ITI certificate.jpg")
  },
  // ---- English (Oxford Headway) ----
  {
    vendor: "Headway",
    title: "Headway - Elementary English",
    about: "General English course at Elementary level (Oxford Headway): everyday vocabulary, core grammar and basic spoken and written communication.",
    img: publicImage("27. Headway Elementary.jpg")
  },
  {
    vendor: "Headway",
    title: "Headway - Pre-Intermediate English",
    about: "General English course at Pre-Intermediate level (Oxford Headway): building fluency, tense usage and practical conversation.",
    img: publicImage("25. Headway Pre-Intermediate.jpg")
  },
  {
    vendor: "Headway",
    title: "Headway - Intermediate English",
    about: "General English course at Intermediate level (Oxford Headway): developing reading, writing, listening and speaking skills.",
    img: publicImage("26. Headway Intermediate.jpg")
  },
  // ---- Chinese ----
  {
    vendor: "Chinese",
    title: "Chinese Language - Level 1A",
    about: "Introductory Mandarin Chinese course (1A): pinyin, tones, basic characters and everyday phrases.",
    img: publicImage("28. Chinese 1A.jpg")
  },
  {
    vendor: "Chinese",
    title: "Chinese Language - Level 1B",
    about: "Continuing Mandarin Chinese course (1B): expanded vocabulary, grammar patterns and short conversations.",
    img: publicImage("29. Chinese 1B.jpg")
  },
  {
    vendor: "Java",
    title: "Java Spring Boot - ETEC Computer Center",
    date: "2025",
    about: "Java Spring Boot course at ETEC Computer Center: REST API development, dependency injection, Spring Data persistence and layered application structure.",
    img: publicImage("34. java spring boot.jpg")
  }
];
const certificateVendors$1 = [
  ...new Set(certificates$1.map((c) => c.vendor))
];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "CertificateGallery",
  __ssrInlineRender: true,
  setup(__props) {
    const vendor = ref("All");
    const vendors = ["All", ...certificateVendors$1];
    const shown = computed(
      () => vendor.value === "All" ? certificates$1 : certificates$1.filter((c) => c.vendor === vendor.value)
    );
    const active = ref(null);
    const zoomed = ref(false);
    const broken = ref({});
    watch(active, (c) => {
      (void 0).body.style.overflow = c ? "hidden" : "";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_reveal = resolveDirective("reveal");
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))}><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "filter-bar" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><!--[-->`);
      ssrRenderList(vendors, (v) => {
        _push(`<button class="${ssrRenderClass([{ active: unref(vendor) === v }, "filter-btn"])}">${ssrInterpolate(v)}</button>`);
      });
      _push(`<!--]--></div><p class="mono" style="${ssrRenderStyle({ "color": "var(--muted)", "margin-bottom": "20px", "font-size": "13px" })}">${ssrInterpolate(unref(shown).length)} / ${ssrInterpolate(unref(certificates$1).length)} certificates shown - click a card or press &quot;View certificate&quot; to enlarge it. </p><div class="cert-grid"><!--[-->`);
      ssrRenderList(unref(shown), (c, i) => {
        _push(`<figure${ssrRenderAttrs(mergeProps({
          key: c.img,
          class: "cert-card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45, "up")))}><a class="cert-thumb"${ssrRenderAttr("href", c.img)}${ssrRenderAttr("aria-label", `Enlarge ${c.title}`)}>`);
        if (!unref(broken)[c.img]) {
          _push(`<img${ssrRenderAttr("src", c.img)}${ssrRenderAttr("alt", `${c.title} certificate`)} loading="lazy" decoding="async">`);
        } else {
          _push(`<span class="cert-thumb-missing">Preview unavailable</span>`);
        }
        _push(`<span class="cert-thumb-zoom" aria-hidden="true">Zoom</span></a><figcaption><span class="cert-vendor">${ssrInterpolate(c.vendor)}</span><h3>${ssrInterpolate(c.title)}</h3><p class="cert-about">${ssrInterpolate(c.about)}</p><div class="cert-meta">`);
        if (c.code) {
          _push(`<span class="cert-tag">${ssrInterpolate(c.code)}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (c.date) {
          _push(`<span>${ssrInterpolate(c.date)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="cert-actions"><button class="btn btn-primary cert-btn" type="button"><span aria-hidden="true">\u{1F50D}</span> View certificate </button></div></figcaption></figure>`);
      });
      _push(`<!--]--></div>`);
      if (unref(shown).length === 0) {
        _push(`<p style="${ssrRenderStyle({ "margin-top": "30px", "color": "var(--muted)" })}"> No certificates for this issuer yet. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(active)) {
          _push2(`<div class="cert-lightbox" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(active).title)}><div class="cert-lightbox-inner"><div class="cert-lightbox-tools"><button class="cert-tool" type="button"${ssrRenderAttr("aria-pressed", unref(zoomed))}>${ssrInterpolate(unref(zoomed) ? "Fit to screen" : "Zoom in")}</button><a class="cert-tool"${ssrRenderAttr("href", unref(active).img)} target="_blank" rel="noopener noreferrer">Open original</a><button class="cert-lightbox-close" type="button" aria-label="Close"> \u2715 </button></div><div class="${ssrRenderClass([{ "is-zoomed": unref(zoomed) }, "cert-lightbox-stage"])}"><img${ssrRenderAttr("src", unref(active).img)}${ssrRenderAttr("alt", `${unref(active).title} certificate`)}${ssrRenderAttr("title", unref(zoomed) ? "Click to fit on screen" : "Click to view at full size")}></div><div class="cert-lightbox-meta"><div class="cert-lightbox-info"><span class="cert-vendor">${ssrInterpolate(unref(active).vendor)}</span><h3>${ssrInterpolate(unref(active).title)}</h3><p class="cert-about">${ssrInterpolate(unref(active).about)}</p><div class="cert-meta">`);
          if (unref(active).code) {
            _push2(`<span class="cert-tag">${ssrInterpolate(unref(active).code)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          if (unref(active).date) {
            _push2(`<span>${ssrInterpolate(unref(active).date)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          if (unref(active).credential) {
            _push2(`<span>ID ${ssrInterpolate(unref(active).credential)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</div></div></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CertificateGallery.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const certificates = [
  // ---- Red Hat - Certificate of attendance (40 credit hours each) ----
  {
    vendor: "Red Hat",
    title: "Red Hat System Administration I (RH124) - Ver. 10.0",
    code: "RH124",
    date: "February 19, 2026",
    about: "Red Hat Enterprise Linux 10 fundamentals: the command line and file system, users, groups and permissions, software and network configuration, and local storage.",
    img: publicImage("1. Red Hat System Administration I.png"),
    verify: "https://www.credly.com/badges/740f5eef-4083-425e-a834-256085c05577"
  },
  {
    vendor: "Red Hat",
    title: "Red Hat System Administration II (RH134) - Ver. 10",
    code: "RH134",
    date: "February 20, 2026",
    about: "Advanced RHEL 10 administration: task scheduling and performance tuning, SELinux and SSH hardening, LVM and Stratis storage, boot-process recovery and container basics.",
    img: publicImage("2. Red Hat System Administration II.png"),
    verify: "https://www.credly.com/badges/9538fcf4-f049-4b80-b723-b21b3de28d5f"
  },
  // NOTE: the old `3. Red Hat OpenShift Administration I ... DO180).png` file was a byte-identical copy of
  // the RH134 certificate above (same MD5) and has been removed from `public/assets/images/`, so the DO180
  // card stays hidden until the real certificate is exported. Uncomment the entry below, point `img` at the
  // real DO180 image and fill in date/about once it is available.
  // {
  //   vendor: 'Red Hat',
  //   title: 'Red Hat OpenShift Administration I: Operating a Production Cluster (DO180)',
  //   code: 'DO180',
  //   date: 'TODO',
  //   about: 'TODO',
  //   img: publicImage('<DO180-certificate>.png'),
  //   verify: 'https://www.credly.com/badges/...'
  // },
  {
    vendor: "Red Hat",
    title: "Red Hat OpenShift Administration II: Configuring a Production Cluster (DO280) - Ver. 4.18",
    code: "DO280",
    date: "March 02, 2026",
    about: "Operating an OpenShift cluster: control-plane configuration, authentication and RBAC, workload and network administration, health checks, quotas and cluster updates.",
    img: publicImage("4. Red Hat OpenShift Administration II Configuring a Production Cluster.png"),
    verify: "https://www.credly.com/badges/9911df7c-adb5-4b7a-92bc-01d099668a6d"
  },
  {
    vendor: "Red Hat",
    title: "Red Hat OpenShift Administration III: Scaling Deployments in the Enterprise (DO380) - Ver. 4.18",
    code: "DO380",
    date: "March 23, 2026",
    about: "Scaling OpenShift in the enterprise: operators and the Operator Lifecycle Manager, GitOps delivery with Argo CD, machine configuration, monitoring and alerting, storage and multi-tenant isolation.",
    img: publicImage("5. RHOA III Scaling Deployments in the Enterprise.png"),
    verify: "https://www.credly.com/badges/3fc8d00a-cf44-4c07-ac48-b9a3db5a7b8a"
  },
  {
    vendor: "Red Hat",
    title: "Managing Virtual Machines with Red Hat OpenShift Virtualization (DO316) - Ver. 4.18",
    code: "DO316",
    date: "February 19, 2026",
    about: "Running virtual machines on OpenShift: VM templates and images, network and storage binding, live migration, snapshots and VM lifecycle management.",
    img: publicImage("6. Managing Virtual Machines with Red Hat OpenShift Virtualization.png"),
    verify: "https://www.credly.com/badges/4f132fab-3f35-49d2-a632-4bcef7c4cf18"
  },
  {
    vendor: "Linux",
    title: "New Features in Red Hat Enterprise Linux (RH304) - Ver. 10",
    code: "RH304",
    date: "February 27, 2026",
    about: "What changed in Red Hat Enterprise Linux 10: refreshed administration tooling, image mode and container-native workflows, and the security and packaging changes that affect migration.",
    img: publicImage("15. New Features in Red Hat Enterprise Linux .png"),
    verify: "https://www.credly.com/badges/d56b1b2c-f56c-4600-afe9-96e0e9859f80"
  },
  // ---- Broadcom (VMware) - Certificate of Completion ----
  {
    vendor: "Broadcom (VMware)",
    title: "vSphere Kubernetes Service: Advanced Design [V9.0]",
    code: "VKSAD9",
    date: "March 16, 2026",
    about: "Designing vSphere Kubernetes Service clusters on vSphere 9: supervisor architecture, networking and load balancing, storage and identity design for production workloads.",
    img: publicImage("8. vSphere Kubernetes Service Advanced Design.png")
  },
  {
    vendor: "Broadcom (VMware)",
    title: "vSphere Kubernetes Service: Configure and Consume [V9]",
    code: "VKSCC9",
    date: "April 01, 2026",
    about: "Day-2 operations for vSphere Kubernetes Service: supervisor namespaces, deploying and exposing workloads, storage classes and access policies.",
    img: publicImage("9. vSphere Kubernetes Service Configure and Consume.png")
  },
  {
    vendor: "Broadcom (VMware)",
    title: "vSphere Kubernetes Service: Advanced Configuration [V9.0]",
    code: "VKSAC9",
    date: "March 17, 2026",
    about: "Advanced vSphere Kubernetes Service configuration: network integration, load-balancer and certificate options, storage policies and the cluster update strategy.",
    img: publicImage("10. vSphere Kubernetes Service Advanced Configuration.png")
  },
  {
    vendor: "Broadcom (VMware)",
    title: "vSphere Kubernetes Service: Advanced Troubleshooting [V9.0]",
    date: "April 01, 2026",
    about: "Troubleshooting vSphere Kubernetes Service: control-plane and node-level diagnostics, log and support-bundle collection, storage and network faults, and cluster recovery.",
    img: publicImage("11. vSphere Kubernetes Service Advanced Troubleshooting.png")
  },
  // ---- Oracle University - Oracle Certified Professional / Associate ----
  {
    vendor: "Oracle",
    title: "Oracle Cloud Infrastructure 2025 Certified Developer Professional",
    date: "September 02, 2025",
    about: "Professional-level OCI certification for developers: designing, deploying and securing applications, serverless functions, containers and CI/CD on Oracle Cloud Infrastructure.",
    img: publicImage("12. Oracle Cloud Infrastructure 2025 Certified Developer Professional.png"),
    credential: "102287423OCID25CP"
  },
  {
    vendor: "Oracle",
    title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    date: "August 13, 2025",
    about: "Foundational OCI certification: cloud concepts, core OCI services, identity and access management, security, networking, databases and pricing models.",
    img: publicImage("13. Oracle Cloud Infrastructure 2025 Certified Foundations Associate.png"),
    credential: "102287423OCID25FNDCFA"
  },
  // ---- The Linux Foundation (LFS courses, labelled by topic) ----
  {
    vendor: "Linux",
    title: "Introduction to Linux (LFS101)",
    code: "LFS101",
    date: "December 02, 2025",
    about: "Linux foundations across distributions: command-line proficiency, the file system, users and permissions, processes, networking and package management.",
    img: publicImage("14. Introduction to Linux LFS101.png"),
    credential: "LF-ekqsx1nwk2"
  },
  {
    vendor: "Jenkins",
    title: "Introduction to Jenkins (LFS167)",
    code: "LFS167",
    date: "October 08, 2025",
    about: "Jenkins for CI/CD: installing and configuring controllers and agents, pipeline as code, and automating build, test and delivery stages.",
    img: publicImage("16. Introduction to Jenkins LFS167.png"),
    credential: "LF-x04g07rzf9"
  },
  // ---- AWS Training & Certification ----
  {
    vendor: "AWS",
    title: "AWS Technical Essentials",
    date: "October 30, 2025",
    about: "AWS foundations: core compute, storage, database and networking services, the shared responsibility model, monitoring, pricing and support plans.",
    img: publicImage("22. AWS Technical Essential.png")
  },
  {
    vendor: "AWS",
    title: "Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02 - English)",
    code: "CLF-C02",
    date: "October 30, 2025",
    about: "Official AWS practice question set for the CLF-C02 exam: exam-style questions on cloud concepts, security and compliance, cloud technology and billing. Practice material - not the certification exam itself.",
    img: publicImage("21. AWS.png")
  },
  // ---- IBM / Cognitive Class - containers & Kubernetes ----
  {
    vendor: "Kubernetes",
    title: "Containers & Kubernetes Essentials",
    date: "October 23, 2025",
    about: "Container and Kubernetes essentials from the IBM Skills Network: containerising applications, pods and deployments, services and configuration, and cluster fundamentals.",
    img: publicImage("23. kubernet essential.png"),
    verify: "https://www.credly.com/badges/d19c6a5c-879e-45cc-b1c8-489c827874ae"
  },
  {
    vendor: "Kubernetes",
    title: "Introduction to Containers, Kubernetes, and OpenShift (CC0201EN)",
    code: "CC0201EN",
    date: "October 23, 2025",
    about: "Containers, Kubernetes and OpenShift fundamentals from the IBM Developer Skills Network: images and registries, pods and deployments, services, and the OpenShift developer workflow.",
    img: publicImage("19. Kubernets.png"),
    verify: "https://courses.cognitiveclass.ai/certificates/754cf12cff614e41b3362b3d46fe2a11"
  },
  // ---- Other training providers ----
  {
    vendor: "Docker",
    title: "Docker Foundations Course",
    date: "October 22, 2025",
    about: "Docker foundations: images and Dockerfiles, containers, volumes and networks, and the container workflow used inside CI/CD pipelines.",
    img: publicImage("18. docker foundation.png"),
    credential: "M2DB221025",
    verify: "https://www.scholarhat.com/certificate/verify"
  },
  {
    vendor: "DevOps",
    title: "DevOps - Skill Up",
    about: "DevOps fundamentals from the GeeksforGeeks Nation Skill Up track: the DevOps lifecycle, version control and branching workflows, CI/CD concepts and automation practice.",
    img: publicImage("17. DevOps.png")
  },
  {
    // NOTE: the image file is still named `20. GitHub.png` but holds the GitOps (LFS169) certificate.
    vendor: "GitHub",
    title: "Introduction to GitOps (LFS169)",
    code: "LFS169",
    date: "October 09, 2025",
    about: "Declarative, Git-driven delivery: repositories as the single source of truth, reconciliation and drift correction, progressive delivery and secret management.",
    img: publicImage("20. GitHub.png"),
    credential: "LF-md1coox60e"
  },
  {
    vendor: "RMO Certificate",
    title: "Annual Employee Security Awareness Training",
    date: "September 19, 2026",
    about: "Annual employee security awareness training conducted by RMO Technology Co., Ltd. - the yearly internal security-compliance course run for all staff and issued with a verification code.",
    img: publicImage("24. rmo-technology.png"),
    credential: "pTANiQw9C0"
  },
  // ---- Soft skills ----
  {
    vendor: "RMO Certificate",
    title: "Effective Communication Skills",
    about: "Soft-skills training on workplace communication: clear speaking, active listening, and professional written and verbal interaction.",
    img: publicImage("30. Effective Communication Skills.jpg")
  },
  // ---- Java (ETEC Computer Center) ----
  {
    vendor: "Java",
    title: "Java Project Application",
    about: "Java programming ",
    img: publicImage("7. java.png")
  }
];
const certificateVendors = [
  ...new Set(certificates.map((c) => c.vendor))
];
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProfessionalCertificates",
  __ssrInlineRender: true,
  setup(__props) {
    const vendor = ref("All");
    const vendors = ["All", ...certificateVendors];
    const shown = computed(
      () => vendor.value === "All" ? certificates : certificates.filter((c) => c.vendor === vendor.value)
    );
    const active = ref(null);
    const zoomed = ref(false);
    const broken = ref({});
    watch(active, (c) => {
      (void 0).body.style.overflow = c ? "hidden" : "";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_reveal = resolveDirective("reveal");
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "section" }, _attrs))}><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "filter-bar" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><!--[-->`);
      ssrRenderList(vendors, (v) => {
        _push(`<button class="${ssrRenderClass([{ active: unref(vendor) === v }, "filter-btn"])}">${ssrInterpolate(v)}</button>`);
      });
      _push(`<!--]--></div><p class="mono" style="${ssrRenderStyle({ "color": "var(--muted)", "margin-bottom": "20px", "font-size": "13px" })}">${ssrInterpolate(unref(shown).length)} / ${ssrInterpolate(unref(certificates).length)} certificates shown - click a card or press &quot;View certificate&quot; to enlarge it. </p><div class="cert-grid"><!--[-->`);
      ssrRenderList(unref(shown), (c, i) => {
        _push(`<figure${ssrRenderAttrs(mergeProps({
          key: c.img,
          class: "cert-card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45, "up")))}><a class="cert-thumb"${ssrRenderAttr("href", c.img)}${ssrRenderAttr("aria-label", `Enlarge ${c.title}`)}>`);
        if (!unref(broken)[c.img]) {
          _push(`<img${ssrRenderAttr("src", c.img)}${ssrRenderAttr("alt", `${c.title} certificate`)} loading="lazy" decoding="async">`);
        } else {
          _push(`<span class="cert-thumb-missing">Preview unavailable</span>`);
        }
        _push(`<span class="cert-thumb-zoom" aria-hidden="true">Zoom</span></a><figcaption><span class="cert-vendor">${ssrInterpolate(c.vendor)}</span><h3>${ssrInterpolate(c.title)}</h3><p class="cert-about">${ssrInterpolate(c.about)}</p><div class="cert-meta">`);
        if (c.code) {
          _push(`<span class="cert-tag">${ssrInterpolate(c.code)}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (c.date) {
          _push(`<span>${ssrInterpolate(c.date)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="cert-actions"><button class="btn btn-primary cert-btn" type="button"><span aria-hidden="true">\u{1F50D}</span> View certificate </button></div></figcaption></figure>`);
      });
      _push(`<!--]--></div>`);
      if (unref(shown).length === 0) {
        _push(`<p style="${ssrRenderStyle({ "margin-top": "30px", "color": "var(--muted)" })}"> No certificates for this issuer yet. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(active)) {
          _push2(`<div class="cert-lightbox" role="dialog" aria-modal="true"${ssrRenderAttr("aria-label", unref(active).title)}><div class="cert-lightbox-inner"><div class="cert-lightbox-tools"><button class="cert-tool" type="button"${ssrRenderAttr("aria-pressed", unref(zoomed))}>${ssrInterpolate(unref(zoomed) ? "Fit to screen" : "Zoom in")}</button><a class="cert-tool"${ssrRenderAttr("href", unref(active).img)} target="_blank" rel="noopener noreferrer">Open original</a><button class="cert-lightbox-close" type="button" aria-label="Close"> \u2715 </button></div><div class="${ssrRenderClass([{ "is-zoomed": unref(zoomed) }, "cert-lightbox-stage"])}"><img${ssrRenderAttr("src", unref(active).img)}${ssrRenderAttr("alt", `${unref(active).title} certificate`)}${ssrRenderAttr("title", unref(zoomed) ? "Click to fit on screen" : "Click to view at full size")}></div><div class="cert-lightbox-meta"><div class="cert-lightbox-info"><span class="cert-vendor">${ssrInterpolate(unref(active).vendor)}</span><h3>${ssrInterpolate(unref(active).title)}</h3><p class="cert-about">${ssrInterpolate(unref(active).about)}</p><div class="cert-meta">`);
          if (unref(active).code) {
            _push2(`<span class="cert-tag">${ssrInterpolate(unref(active).code)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          if (unref(active).date) {
            _push2(`<span>${ssrInterpolate(unref(active).date)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          if (unref(active).credential) {
            _push2(`<span>ID ${ssrInterpolate(unref(active).credential)}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</div></div></div></div></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProfessionalCertificates.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "certifications",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Certifications" });
    const sevFilter = ref("All");
    const hostFilter = ref("All");
    computed(() => ["All", ...new Set(findings.map((f) => f.host))]);
    computed(() => {
      return findings.filter((f) => {
        const okSev = sevFilter.value === "All" || f.severity === sevFilter.value;
        const okHost = hostFilter.value === "All" || f.host === hostFilter.value;
        return okSev && okHost;
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_CertificateGallery = _sfc_main$2;
      const _component_ProfessionalCertificates = _sfc_main$1;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Certificates \xB7 ${ssrInterpolate(unref(certificates$1).length)} certificates</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Certificates &amp; Training</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> High school, language and additional training - Saint Francis High School, the Industrial Technical Institute (ITI), ETEC Computer Center and more. Every card says what the certificate is about, with the course code and date - press &quot;View certificate&quot; to enlarge it, then zoom in for the full-size document. </p></div></section>`);
      _push(ssrRenderComponent(_component_CertificateGallery, null, null, _parent));
      _push(`<section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Professional Certificates \xB7 ${ssrInterpolate(unref(certificates).length)}</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Professional Certificates &amp; Training</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> Red Hat, Broadcom (VMware), Oracle University, The Linux Foundation, AWS, IBM and more. Every card says what the certificate is about, with the course code and date - press &quot;View certificate&quot; to enlarge it, then zoom in for the full-size document. </p></div></section>`);
      _push(ssrRenderComponent(_component_ProfessionalCertificates, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/certifications.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=certifications-BvWR-aSt.mjs.map
