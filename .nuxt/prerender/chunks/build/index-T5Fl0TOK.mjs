import { p as publicAssetsURL, a as buildAssetsURL } from '../_/renderer.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { _ as _sfc_main$1 } from './SeverityBadge-2TiIfKN1.mjs';
import { defineComponent, resolveDirective, mergeProps, unref, withCtx, createTextVNode, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrGetDirectiveProps, ssrRenderComponent } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { s as site, t as terminalLines, a as stats, g as gallery, b as services, c as skills, d as tools } from './site-Cn1tj2xr.mjs';
import { f as findings, a as findingSlug } from './findings-DmHS2FR5.mjs';
import { t as targetSummary } from './engagement-CZ1Opy_K.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import '../_/nitro.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/destr/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/hookable/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ofetch/dist/node.mjs';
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
import './server.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unctx/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-router/vue-router.node.mjs';

const _imports_0 = publicAssetsURL("/assets/images/vuthydevops.png");
const _imports_1 = "" + buildAssetsURL("vuthy.CFQG9U1J.jpg");
const _imports_2 = "" + buildAssetsURL("coding.bbjoU-HC.jpg");
const codeIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>';
const secIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
const devopsIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M21 12a9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9 9 9 0 0 0 9-9z"></circle><path d="M12 12v3"></path></svg>';
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Home" });
    const heroProcesses = [
      /* icons only */
      { type: "code", kind: "icon", icon: codeIcon, top: "10%", left: "8%", tx: "360px", ty: "-35px", dur: "11s", delay: "0s" },
      { type: "sec", kind: "icon", icon: secIcon, top: "18%", left: "78%", tx: "-260px", ty: "28px", dur: "10s", delay: "1.5s" },
      { type: "devops", kind: "icon", icon: devopsIcon, top: "26%", left: "14%", tx: "420px", ty: "-25px", dur: "13s", delay: "3s" },
      /* text only */
      { type: "code", kind: "text", text: "git push origin main", top: "34%", left: "60%", tx: "-240px", ty: "32px", dur: "9s", delay: "4.5s" },
      { type: "sec", kind: "text", text: "nmap -sV -T4 target", top: "44%", left: "10%", tx: "380px", ty: "-20px", dur: "12s", delay: "6s" },
      { type: "devops", kind: "text", text: "\u2192 CI \xB7 build \u2192 test \u2192 deploy", top: "54%", left: "72%", tx: "-300px", ty: "40px", dur: "11s", delay: "2s" },
      /* icon + text */
      { type: "code", kind: "both", icon: codeIcon, text: "docker build -t app .", top: "64%", left: "16%", tx: "400px", ty: "-18px", dur: "10s", delay: "5.5s" },
      { type: "sec", kind: "both", icon: secIcon, text: "\u{1F6E1} WAF \xB7 rule blocked", top: "74%", left: "80%", tx: "-320px", ty: "36px", dur: "14s", delay: "7s" },
      { type: "devops", kind: "both", icon: devopsIcon, text: "kubectl apply -f k8s/", top: "84%", left: "20%", tx: "440px", ty: "-22px", dur: "12s", delay: "1s" },
      /* image (from assets) */
      { type: "devops", kind: "img", src: "/assets/images/coding.jpg", alt: "coding", top: "90%", left: "70%", tx: "-280px", ty: "30px", dur: "10s", delay: "3.5s" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_SeverityBadge = _sfc_main$1;
      const _directive_reveal = resolveDirective("reveal");
      const _directive_tilt3d = resolveDirective("tilt3d");
      let _temp0, _temp1;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="hero"><div class="container"><div class="hero-bg" aria-hidden="true"><!--[-->`);
      ssrRenderList(heroProcesses, (p, i) => {
        var _a2;
        _push(`<span class="${ssrRenderClass([[`proc-${p.type}`, `proc-${p.kind}`], "proc"])}" style="${ssrRenderStyle({
          top: p.top,
          left: p.left,
          "--tx": p.tx,
          "--ty": p.ty,
          "animation-duration": p.dur,
          "animation-delay": p.delay
        })}">`);
        if (p.icon) {
          _push(`<span class="proc-icon">${(_a2 = p.icon) != null ? _a2 : ""}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (p.src) {
          _push(`<img class="proc-img"${ssrRenderAttr("src", p.src)}${ssrRenderAttr("alt", p.alt || "")} loading="lazy">`);
        } else {
          _push(`<!---->`);
        }
        if (p.text) {
          _push(`<span class="proc-text">${ssrInterpolate(p.text)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span>`);
      });
      _push(`<!--]--></div><div class="hero-grid"><div><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Portfolio</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 90, "down"))}>NOP VUTHY</h1><p${ssrRenderAttrs(mergeProps({ class: "hero-role" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}> IT Developer &amp; <span class="accent">DevOps Engineer</span> \xB7 Cybersecurity <br> AI Engineer is Cooming soon </p><p${ssrRenderAttrs(mergeProps({ class: "sub" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 170, "up")))}>${ssrInterpolate(unref(site).tagline)}</p><div class="hero-cta">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/aboutme",
        class: "btn btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`View Executive Report \u2192`);
          } else {
            return [
              createTextVNode("View Executive Report \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/project",
        class: "btn btn-outline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Browse Findings`);
          } else {
            return [
              createTextVNode("Browse Findings")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div><div${ssrRenderAttrs(mergeProps({ class: "me-box" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "right"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><img${ssrRenderAttr("src", _imports_0)} alt="Nop Vuthy (Xi Yong)" loading="lazy"></div></div></div></div></section><section class="section"><div class="container"><div class="hero-grid"><div${ssrRenderAttrs(mergeProps({
        class: "section-head",
        style: { "margin-bottom": "0" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left")))}><div class="kicker">What I do</div><h2>IT Developer, DevOps Engineer &amp; Cybersecurity</h2></div><div${ssrRenderAttrs(mergeProps({
        class: "terminal",
        "aria-label": "Simulated scanner output"
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "right"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><div class="terminal-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="title">kali@sysadm: ~/informations</span></div><div class="terminal-body"><!--[-->`);
      ssrRenderList(unref(terminalLines), (line, i) => {
        _push(`<div class="ln"><span class="no">${ssrInterpolate(i + 1)}</span><span class="${ssrRenderClass(line.cls)}">${ssrInterpolate(line.text)}</span></div>`);
      });
      _push(`<!--]--><div class="ln"><span class="no">12</span><span class="c-ok">$</span><span class="blink c-dim">\u258C</span></div></div></div></div><div class="stats-strip"><!--[-->`);
      ssrRenderList(unref(stats), (s, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: s.lbl,
          class: "stat"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70, "up")))}><div class="num">${ssrInterpolate(s.num)}</div><div class="lbl">${ssrInterpolate(s.lbl)}</div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">About Me</div><h2>ABOUT &amp; ME</h2><p> My name is Vuthy, everyone can call me (Xi Yong). Nowadays I am an IT Developer and DevOps Engineer at a company. I use my life to learn and practice IT Development and DevOps with 1.5+ years of experience. My plan is to keep improving my skills more and more. I like to learn Information Technology. </p></div><div class="grid grid-2"><div${ssrRenderAttrs(mergeProps({ class: "card" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><span class="ref mono" style="${ssrRenderStyle({ "color": "var(--muted)", "font-size": "12px" })}">My Background</span><ul class="check-list" style="${ssrRenderStyle({ "margin-top": "8px" })}"><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">IT Developer \u2014 Developing web applications, APIs, and software solutions.</code></li><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">DevOps Engineer \u2014 Automating application deployment, CI/CD pipelines, infrastructure provisioning, containerization, monitoring, system operations, and reliable software delivery.</code></li><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">Windows Server Administrator \u2014 Managing Windows Server, Active Directory, DNS, DHCP, IIS, and system services.</code></li><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">Linux Server Administrator \u2014 Managing Linux servers, networking, services, security, Docker, and system administration.</code></li><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">VMware &amp; Virtualization Administrator \u2014 Managing VMware virtual environments, virtual machines, vCenter Server, ESXi hosts, virtual networking, storage, snapshots, and resource allocation.</code></li><li><code style="${ssrRenderStyle({ "color": "var(--blue)" })}">Cyber Security \u2014 Applying security practices to identify vulnerabilities and protect infrastructure, applications, systems, and data.</code></li></ul></div><div${ssrRenderAttrs(mergeProps({ class: "card" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><span class="ref mono" style="${ssrRenderStyle({ "color": "var(--muted)", "font-size": "12px" })}">Outcome</span><ul class="check-list" style="${ssrRenderStyle({ "margin-top": "8px" })}"><li>Building Web Applications \u2014 Developing reliable, scalable, and user-friendly web applications and APIs.</li><li>Automating Deployment &amp; Infrastructure \u2014 Building CI/CD pipelines, automating application deployment and infrastructure provisioning, managing containers and environments, and improving the reliability, consistency, and efficiency of software delivery.</li><li>Ensuring Reliability &amp; Scalability \u2014 Designing systems with monitoring, high availability, load balancing, and scalable infrastructure.</li><li>Implementing Security Best Practices \u2014 Applying secure development, server hardening, vulnerability assessment, and DevSecOps practices.</li><li>Managing Virtual Infrastructure \u2014 Deploying, configuring, and maintaining VMware vCenter Server and ESXi environments, including virtual machines, virtual networking, storage, snapshots, resource allocation, and infrastructure management.</li><li>Protecting Systems &amp; Data \u2014 Identifying threats, reducing security risks, and protecting applications, infrastructure, and sensitive data.</li></ul></div></div><div class="hero-cta" style="${ssrRenderStyle({ "margin-top": "28px" })}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/aboutme",
        class: "btn btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Full Report \u2192`);
          } else {
            return [
              createTextVNode("Full Report \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/methodology",
        class: "btn btn-outline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Methodology`);
          } else {
            return [
              createTextVNode("Methodology")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">At a Glance</div><h2>Educational Background</h2></div><div${ssrRenderAttrs(mergeProps({ class: "table-wrap" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "tilt")))}><table><thead><tr><th>Target</th><th>Year</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(unref(targetSummary), (t) => {
        _push(`<tr style="${ssrRenderStyle({ "font-weight": "600" })}"><td><b>${ssrInterpolate(t.target)}</b></td><td>${ssrInterpolate(t.year)} - ${ssrInterpolate(t.to)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div class="grid grid-2" style="${ssrRenderStyle({ "margin-top": "38px" })}"><div${ssrRenderAttrs(mergeProps({ class: "card-form" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left")))}><p> This picture is from 2025, when I work as an IT Developer and DevOps Engineer at RMO Technology. It is a good time for me to grow and learn, because everything is new for me. I really enjoy my life like this. </p></div><div class="card-form" style="${ssrRenderStyle({ "display": "flex", "justify-content": "center", "align-items": "center" })}"><img${ssrRenderAttrs(_temp0 = mergeProps({
        src: _imports_1,
        alt: "Nop Vuthy at RMO Technology",
        style: { "width": "100%", "max-width": "320px", "border-radius": "8px", "box-shadow": "var(--shadow)" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "zoom"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}>${"textContent" in _temp0 ? ssrInterpolate(_temp0.textContent) : (_a = _temp0.innerHTML) != null ? _a : ""}</div></div><div class="grid grid-2" style="${ssrRenderStyle({ "margin-top": "38px" })}"><div class="card-form" style="${ssrRenderStyle({ "display": "flex", "justify-content": "center", "align-items": "center" })}"><img${ssrRenderAttrs(_temp1 = mergeProps({
        src: _imports_2,
        alt: "Coding at the desk",
        style: { "width": "100%", "max-width": "420px", "border-radius": "8px", "box-shadow": "var(--shadow)" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "zoom"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}>${"textContent" in _temp1 ? ssrInterpolate(_temp1.textContent) : (_b = _temp1.innerHTML) != null ? _b : ""}</div><div${ssrRenderAttrs(mergeProps({ class: "card-form" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right")))}><p> From development to deployment and security, I keep improving every single day \u2014 building web applications and APIs, automating delivery with CI/CD, and applying cybersecurity best practices across the systems I manage. </p></div></div><div class="grid grid-3" style="${ssrRenderStyle({ "margin-top": "38px" })}"><!--[-->`);
      ssrRenderList(unref(findings), (f, i) => {
        _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
          key: f.title,
          to: `/findings/${unref(findingSlug)(f)}`,
          class: "card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div style="${ssrRenderStyle({ "display": "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "10px" })}"${_scopeId}>`);
              if (f.ref) {
                _push2(`<span class="ref mono" style="${ssrRenderStyle({ "font-size": "12px", "color": "var(--muted)" })}"${_scopeId}>#${ssrInterpolate(f.ref)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_component_SeverityBadge, {
                severity: f.severity
              }, null, _parent2, _scopeId));
              _push2(`</div><b style="${ssrRenderStyle({ "font-size": "14.5px", "line-height": "1.45" })}"${_scopeId}>${ssrInterpolate(f.title)}</b>`);
            } else {
              return [
                createVNode("div", { style: { "display": "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "10px" } }, [
                  f.ref ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "ref mono",
                    style: { "font-size": "12px", "color": "var(--muted)" }
                  }, "#" + toDisplayString(f.ref), 1)) : createCommentVNode("", true),
                  createVNode(_component_SeverityBadge, {
                    severity: f.severity
                  }, null, 8, ["severity"])
                ]),
                createVNode("b", { style: { "font-size": "14.5px", "line-height": "1.45" } }, toDisplayString(f.title), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section><section class="section section-alt"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Gallery</div><h2>My Gallery</h2><p>My journey as an IT Developer &amp; DevOps Engineer, shown in four images with text.</p></div><div class="grid grid-4"><!--[-->`);
      ssrRenderList(unref(gallery), (g, i) => {
        _push(`<figure${ssrRenderAttrs(mergeProps({
          key: g.src,
          class: "image-card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 90, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><img${ssrRenderAttr("src", g.src)}${ssrRenderAttr("alt", g.alt)} loading="lazy"><figcaption><h3>${ssrInterpolate(g.title)}</h3><p>${ssrInterpolate(g.desc)}</p></figcaption></figure>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "section-head" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Expertise</div><h2>Top 3 Areas of Expertise</h2></div><div class="grid grid-3"><!--[-->`);
      ssrRenderList(unref(services), (s, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: s.title,
          class: "card"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 90, "up"), ssrGetDirectiveProps(_ctx, _directive_tilt3d)))}><h3>\u{1F6E1} ${ssrInterpolate(s.title)}</h3><p>${ssrInterpolate(s.desc)}</p><ul class="check-list"><!--[-->`);
        ssrRenderList(s.items, (item) => {
          _push(`<li>${ssrInterpolate(item)}</li>`);
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section section-alt"><div class="container"><div class="grid grid-2" style="${ssrRenderStyle({ "align-items": "start" })}"><div><div${ssrRenderAttrs(mergeProps({
        class: "section-head",
        style: { "margin-bottom": "20px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Craft</div><h2>Skills</h2></div><!--[-->`);
      ssrRenderList(unref(skills), (sk, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: sk.name,
          style: { "margin-bottom": "16px" }
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45, "left")))}><div style="${ssrRenderStyle({ "display": "flex", "justify-content": "space-between", "font-size": "13.5px", "margin-bottom": "6px" })}"><span>${ssrInterpolate(sk.name)}</span><span class="mono" style="${ssrRenderStyle({ "color": "var(--green)" })}">${ssrInterpolate(sk.value)}%</span></div><div style="${ssrRenderStyle({ "height": "6px", "background": "var(--border)", "border-radius": "999px", "overflow": "hidden" })}"><div style="${ssrRenderStyle({ width: sk.value + "%", height: "100%", background: "linear-gradient(90deg, var(--green-dim), var(--green))", borderRadius: "999px" })}"></div></div></div>`);
      });
      _push(`<!--]--></div><div><div${ssrRenderAttrs(mergeProps({
        class: "section-head",
        style: { "margin-bottom": "20px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="kicker">Arsenal</div><h2>Tools &amp; Standards</h2></div><div><!--[-->`);
      ssrRenderList(unref(tools), (t, i) => {
        _push(`<span${ssrRenderAttrs(mergeProps({
          key: t,
          class: "tool-chip"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 25, "zoom")))}>${ssrInterpolate(t)}</span>`);
      });
      _push(`<!--]--></div></div></div></div></section><section class="section"><div class="container"><div${ssrRenderAttrs(mergeProps({
        class: "card",
        style: { "text-align": "center", "border-color": "var(--border-strong)", "padding": "48px 24px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "flip")))}><h2 style="${ssrRenderStyle({ "font-size": "clamp(24px, 3vw, 34px)", "margin-bottom": "12px" })}">Need a security assessment?</h2><p style="${ssrRenderStyle({ "max-width": "520px", "margin": "0 auto 24px", "color": "var(--text-soft)" })}"> Let&#39;s harden your web application and API estate \u2014 external or internal, with evidence-backed reporting your stakeholders can act on. </p><a${ssrRenderAttr("href", `mailto:${unref(site).email}`)} class="btn btn-primary">Get in touch \u2192</a></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-T5Fl0TOK.mjs.map
