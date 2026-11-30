import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "SeverityBadge",
  __ssrInlineRender: true,
  props: {
    severity: {}
  },
  setup(__props) {
    const props = __props;
    const cls = computed(() => `badge sev-${props.severity.toLowerCase()}`);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: unref(cls) }, _attrs))}>${ssrInterpolate(__props.severity)}</span>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SeverityBadge.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=SeverityBadge-2TiIfKN1.mjs.map
