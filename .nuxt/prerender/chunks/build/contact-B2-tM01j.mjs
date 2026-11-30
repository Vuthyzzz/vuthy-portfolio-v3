import { defineComponent, reactive, ref, resolveDirective, mergeProps, unref, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrIncludeBooleanAttr } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { s as site } from './site-Cn1tj2xr.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "Contact Me" });
    const form = reactive({ name: "", email: "", subject: "", message: "", company: "" });
    const errors = reactive({});
    const status = ref("idle");
    const feedback = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Get in touch</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Contact Me</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> Have a project, a role, or a security question? Send a message with the form below and I will get back to you. You can also reach me directly by email or on LinkedIn / GitHub. </p></div></section><section class="section"><div class="container"><div class="contact-grid"><form${ssrRenderAttrs(mergeProps({
        class: "form",
        novalidate: ""
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left")))}><div class="form-row"><div class="${ssrRenderClass([{ invalid: unref(errors).name }, "field"])}"><label for="c-name">Name *</label><input id="c-name"${ssrRenderAttr("value", unref(form).name)} type="text" autocomplete="name" placeholder="Your name">`);
      if (unref(errors).name) {
        _push(`<span class="err">${ssrInterpolate(unref(errors).name)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="${ssrRenderClass([{ invalid: unref(errors).email }, "field"])}"><label for="c-email">Email *</label><input id="c-email"${ssrRenderAttr("value", unref(form).email)} type="email" autocomplete="email" placeholder="you@example.com">`);
      if (unref(errors).email) {
        _push(`<span class="err">${ssrInterpolate(unref(errors).email)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="field"><label for="c-subject">Subject</label><input id="c-subject"${ssrRenderAttr("value", unref(form).subject)} type="text" placeholder="What is this about?"></div><div class="${ssrRenderClass([{ invalid: unref(errors).message }, "field"])}"><label for="c-message">Message *</label><textarea id="c-message" placeholder="Tell me about your project, role or question\u2026">${ssrInterpolate(unref(form).message)}</textarea>`);
      if (unref(errors).message) {
        _push(`<span class="err">${ssrInterpolate(unref(errors).message)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="form-hp" aria-hidden="true"><label for="c-company">Company</label><input id="c-company"${ssrRenderAttr("value", unref(form).company)} type="text" tabindex="-1" autocomplete="off"></div>`);
      if (unref(feedback)) {
        _push(`<p class="${ssrRenderClass([unref(status) === "ok" ? "ok" : "err", "form-status"])}" role="status">${ssrInterpolate(unref(feedback))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div style="${ssrRenderStyle({ "display": "flex", "gap": "12px", "align-items": "center", "flex-wrap": "wrap" })}"><button class="btn btn-primary" type="submit"${ssrIncludeBooleanAttr(unref(status) === "sending") ? " disabled" : ""}>${ssrInterpolate(unref(status) === "sending" ? "Sending\u2026" : "Send message")}</button><span class="form-note">No spam \u2014 your details are only used to reply.</span></div></form><aside${ssrRenderAttrs(mergeProps({ class: "contact-info" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right")))}><div class="card"><div class="kv"><span class="at">Email</span><a${ssrRenderAttr("href", `mailto:${unref(site).email}`)}>${ssrInterpolate(unref(site).email)}</a></div><div class="kv"><span class="at">Location</span><span>${ssrInterpolate(unref(site).location)}</span></div><div class="kv"><span class="at">Response time</span><span>Usually within 1\u20132 days</span></div></div><div class="card"><div class="kv"><span class="at">Elsewhere</span><div class="footer-socials" style="${ssrRenderStyle({ "margin-top": "10px" })}"><a class="social-chip"${ssrRenderAttr("href", unref(site).socials.linkedin)} target="_blank" rel="noopener noreferrer">\u2197 LinkedIn</a><a class="social-chip"${ssrRenderAttr("href", unref(site).socials.github)} target="_blank" rel="noopener noreferrer">\u2197 GitHub</a><a class="social-chip"${ssrRenderAttr("href", unref(site).socials.burp)} target="_blank" rel="noopener noreferrer">\u2197 Burp Suite</a></div></div></div></aside></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=contact-B2-tM01j.mjs.map
