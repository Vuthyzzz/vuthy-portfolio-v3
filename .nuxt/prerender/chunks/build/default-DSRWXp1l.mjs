import { _ as __nuxt_component_0 } from './nuxt-link-CUapNnRZ.mjs';
import { defineComponent, ref, watch, mergeProps, withCtx, createVNode, unref, createTextVNode, toDisplayString, resolveDirective, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderSlot, ssrGetDirectiveProps, ssrRenderAttr } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { n as navLinks, s as site, e as standards } from './site-Cn1tj2xr.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import { d as useRoute } from './server.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/ufo/dist/index.mjs';
import '../_/renderer.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/h3/dist/index.mjs';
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
import 'file://E:/1.%20Information%202026/portfolio/node_modules/unctx/dist/index.mjs';
import 'file://E:/1.%20Information%202026/portfolio/node_modules/vue-router/vue-router.node.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const socials = [
      { label: "LinkedIn", url: site.socials.linkedin },
      { label: "GitHub", url: site.socials.github },
      { label: "Burp Suite", url: site.socials.burp }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "site-footer" }, _attrs))}><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "footer-grid" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><div class="footer-col">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "brand",
        "aria-label": "DevThyOps home"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="logo"${_scopeId}>\u0394</span><span${_scopeId}>DevThyOps</span>`);
          } else {
            return [
              createVNode("span", { class: "logo" }, "\u0394"),
              createVNode("span", null, "DevThyOps")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p class="footer-tagline"> IT Developer \xB7 DevOps Engineer \xB7 Cybersecurity Researcher \u2014 building, automating and securing web platforms and APIs. </p><div class="footer-socials"><!--[-->`);
      ssrRenderList(socials, (s) => {
        _push(`<a${ssrRenderAttr("href", s.url)} target="_blank" rel="noopener noreferrer" class="social-chip">\u2197 ${ssrInterpolate(s.label)}</a>`);
      });
      _push(`<!--]--></div></div><div class="footer-col"><h4>Navigate</h4><ul class="footer-links"><!--[-->`);
      ssrRenderList(unref(navLinks), (l) => {
        _push(`<li>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: l.to
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(l.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(l.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="footer-col"><h4>Contact</h4><ul class="footer-contact"><li><span class="at">EMAIL</span><a${ssrRenderAttr("href", `mailto:${unref(site).email}`)}>${ssrInterpolate(unref(site).email)}</a></li><li><span class="at">LOCATION</span><span>${ssrInterpolate(unref(site).location)}</span></li><li><span class="at">SCOPE</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/contact" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Request an assessment \u2192`);
          } else {
            return [
              createTextVNode("Request an assessment \u2192")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></div><div class="footer-col"><h4>Standards</h4><div class="footer-chips"><!--[-->`);
      ssrRenderList(unref(standards), (s) => {
        _push(`<span class="footer-chip">${ssrInterpolate(s)}</span>`);
      });
      _push(`<!--]--></div></div></div></div><div${ssrRenderAttrs(mergeProps({ class: "container footer-bottom" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}><p>\xA9 ${ssrInterpolate(unref(year))} ${ssrInterpolate(unref(site).brand)} \xB7 Security Research &amp; VAPT Portfolio \u2014 All rights reserved.</p><button type="button" class="footer-top" aria-label="Back to top">Back to top \u2191</button></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SiteFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const navOpen = ref(false);
    const links = navLinks;
    useHead({
      titleTemplate: (s) => s ? `${s} \u2014 Portfolio` : "Portfolio"
    });
    watch(() => useRoute().fullPath, () => {
      navOpen.value = false;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_SiteFooter = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "site-shell" }, _attrs))}><header class="site-header"><div class="container">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "brand"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="logo"${_scopeId}>\u0394</span><span${_scopeId}> DevThyOps </span>`);
          } else {
            return [
              createVNode("span", { class: "logo" }, "\u0394"),
              createVNode("span", null, " DevThyOps ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button class="nav-toggle" aria-label="Toggle navigation">${ssrInterpolate(unref(navOpen) ? "\u2715" : "\u2630")}</button><nav class="${ssrRenderClass([{ open: unref(navOpen) }, "nav"])}"><!--[-->`);
      ssrRenderList(unref(links), (l) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: l.to,
          to: l.to
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(l.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(l.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav></div></header><main>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_SiteFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-DSRWXp1l.mjs.map
