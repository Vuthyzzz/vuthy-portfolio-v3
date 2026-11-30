import { defineComponent, withAsyncContext, computed, ref, resolveDirective, mergeProps, unref, toValue, reactive, watch, getCurrentInstance, onServerPrefetch, shallowRef, nextTick, toRef, createElementBlock, provide, cloneVNode, h, useSSRContext } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderStyle, ssrRenderClass, ssrRenderList, ssrRenderAttr } from 'file://E:/1.%20Information%202026/portfolio/node_modules/vue/server-renderer/index.mjs';
import { u as useHead } from './v3-CEaZA-0L.mjs';
import { hash } from 'file://E:/1.%20Information%202026/portfolio/node_modules/ohash/dist/index.mjs';
import { isPlainObject } from 'file://E:/1.%20Information%202026/portfolio/node_modules/@vue/shared/dist/shared.cjs.prod.js';
import { f as fetchDefaults, u as useNuxtApp, a as asyncDataDefaults, b as useRequestFetch, c as createError, s as sanitizeTag } from './server.mjs';
import { debounce } from 'file://E:/1.%20Information%202026/portfolio/node_modules/perfect-debounce/dist/index.mjs';
import '../_/renderer.mjs';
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

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      var _a;
      if (mounted.value) {
        const vnodes = (_a = slots.default) == null ? void 0 : _a.call(slots);
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const isDefer = (dedupe) => dedupe === "defer" || dedupe === false;
function useAsyncData(...args) {
  var _a, _b, _c, _d, _e, _f, _g;
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (_isAutoKeyNeeded(args[0], args[1])) {
    args.unshift(autoKey);
  }
  let [_key, _handler, options = {}] = args;
  const key = computed(() => toValue(_key));
  if (typeof key.value !== "string") {
    throw new TypeError("[nuxt] [useAsyncData] key must be a string.");
  }
  if (typeof _handler !== "function") {
    throw new TypeError("[nuxt] [useAsyncData] handler must be a function.");
  }
  const nuxtApp = useNuxtApp();
  (_a = options.server) != null ? _a : options.server = true;
  (_b = options.default) != null ? _b : options.default = getDefault;
  (_c = options.getCachedData) != null ? _c : options.getCachedData = getDefaultCachedData;
  (_d = options.lazy) != null ? _d : options.lazy = false;
  (_e = options.immediate) != null ? _e : options.immediate = true;
  (_f = options.deep) != null ? _f : options.deep = asyncDataDefaults.deep;
  (_g = options.dedupe) != null ? _g : options.dedupe = "cancel";
  options._functionName || "useAsyncData";
  nuxtApp._asyncData[key.value];
  function createInitialFetch() {
    var _a2;
    const initialFetchOptions = { cause: "initial", dedupe: options.dedupe };
    if (!((_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2._init)) {
      initialFetchOptions.cachedData = options.getCachedData(key.value, nuxtApp, { cause: "initial" });
      nuxtApp._asyncData[key.value] = createAsyncData(nuxtApp, key.value, _handler, options, initialFetchOptions.cachedData);
    }
    return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
  }
  const initialFetch = createInitialFetch();
  const asyncData = nuxtApp._asyncData[key.value];
  asyncData._deps++;
  const fetchOnServer = options.server !== false && nuxtApp.payload.serverRendered;
  if (fetchOnServer && options.immediate) {
    const promise = initialFetch();
    if (getCurrentInstance()) {
      onServerPrefetch(() => promise);
    } else {
      nuxtApp.hook("app:created", async () => {
        await promise;
      });
    }
  }
  const asyncReturn = {
    data: writableComputedRef(() => {
      var _a2;
      return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.data;
    }),
    pending: writableComputedRef(() => {
      var _a2;
      return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.pending;
    }),
    status: writableComputedRef(() => {
      var _a2;
      return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.status;
    }),
    error: writableComputedRef(() => {
      var _a2;
      return (_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2.error;
    }),
    refresh: (...args2) => {
      var _a2;
      if (!((_a2 = nuxtApp._asyncData[key.value]) == null ? void 0 : _a2._init)) {
        const initialFetch2 = createInitialFetch();
        return initialFetch2();
      }
      return nuxtApp._asyncData[key.value].execute(...args2);
    },
    execute: (...args2) => asyncReturn.refresh(...args2),
    clear: () => {
      const entry = nuxtApp._asyncData[key.value];
      if (entry == null ? void 0 : entry._abortController) {
        try {
          entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
        } finally {
          entry._abortController = void 0;
        }
      }
      clearNuxtDataByKey(nuxtApp, key.value);
    }
  };
  const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
  Object.assign(asyncDataPromise, asyncReturn);
  Object.defineProperties(asyncDataPromise, {
    then: { enumerable: true, value: asyncDataPromise.then.bind(asyncDataPromise) },
    catch: { enumerable: true, value: asyncDataPromise.catch.bind(asyncDataPromise) },
    finally: { enumerable: true, value: asyncDataPromise.finally.bind(asyncDataPromise) }
  });
  return asyncDataPromise;
}
function writableComputedRef(getter) {
  return computed({
    get() {
      var _a;
      return (_a = getter()) == null ? void 0 : _a.value;
    },
    set(value) {
      const ref2 = getter();
      if (ref2) {
        ref2.value = value;
      }
    }
  });
}
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
  if (typeof keyOrFetcher === "string") {
    return false;
  }
  if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) {
    return false;
  }
  if (typeof keyOrFetcher === "function" && typeof fetcher === "function") {
    return false;
  }
  return true;
}
function clearNuxtDataByKey(nuxtApp, key) {
  if (key in nuxtApp.payload.data) {
    nuxtApp.payload.data[key] = void 0;
  }
  if (key in nuxtApp.payload._errors) {
    nuxtApp.payload._errors[key] = asyncDataDefaults.errorValue;
  }
  if (nuxtApp._asyncData[key]) {
    nuxtApp._asyncData[key].data.value = void 0;
    nuxtApp._asyncData[key].error.value = asyncDataDefaults.errorValue;
    {
      nuxtApp._asyncData[key].pending.value = false;
    }
    nuxtApp._asyncData[key].status.value = "idle";
  }
  if (key in nuxtApp._asyncDataPromises) {
    nuxtApp._asyncDataPromises[key] = void 0;
  }
}
function pick(obj, keys) {
  const newObj = {};
  for (const key of keys) {
    newObj[key] = obj[key];
  }
  return newObj;
}
function createAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
  var _a, _b, _c;
  (_b = (_a = nuxtApp.payload._errors)[key]) != null ? _b : _a[key] = asyncDataDefaults.errorValue;
  const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
  const handler = !((_c = nuxtApp.ssrContext) == null ? void 0 : _c["~sharedPrerenderCache"]) ? _handler : (nuxtApp2, options2) => {
    const value = nuxtApp2.ssrContext["~sharedPrerenderCache"].get(key);
    if (value) {
      return value;
    }
    const promise = Promise.resolve().then(() => nuxtApp2.runWithContext(() => _handler(nuxtApp2, options2)));
    nuxtApp2.ssrContext["~sharedPrerenderCache"].set(key, promise);
    return promise;
  };
  const _ref = options.deep ? ref : shallowRef;
  const hasCachedData = initialCachedData != null;
  const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
    if (!keys || keys.includes(key)) {
      await asyncData.execute({ cause: "refresh:hook" });
    }
  });
  const asyncData = {
    data: _ref(hasCachedData ? initialCachedData : options.default()),
    pending: shallowRef(!hasCachedData),
    error: toRef(nuxtApp.payload._errors, key),
    status: shallowRef("idle"),
    execute: (...args) => {
      var _a2, _b2;
      const [_opts, newValue = void 0] = args;
      const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
      if (nuxtApp._asyncDataPromises[key]) {
        if (isDefer((_a2 = opts.dedupe) != null ? _a2 : options.dedupe)) {
          return nuxtApp._asyncDataPromises[key];
        }
      }
      if (opts.cause === "initial" || nuxtApp.isHydrating) {
        const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: (_b2 = opts.cause) != null ? _b2 : "refresh:manual" });
        if (cachedData != null) {
          nuxtApp.payload.data[key] = asyncData.data.value = cachedData;
          asyncData.error.value = asyncDataDefaults.errorValue;
          asyncData.status.value = "success";
          return Promise.resolve(cachedData);
        }
      }
      {
        asyncData.pending.value = true;
      }
      if (asyncData._abortController) {
        asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
      }
      asyncData._abortController = new AbortController();
      asyncData.status.value = "pending";
      const cleanupController = new AbortController();
      const promise = new Promise(
        (resolve, reject) => {
          var _a3, _b3;
          try {
            const timeout = (_a3 = opts.timeout) != null ? _a3 : options.timeout;
            const mergedSignal = mergeAbortSignals([(_b3 = asyncData._abortController) == null ? void 0 : _b3.signal, opts == null ? void 0 : opts.signal], cleanupController.signal, timeout);
            if (mergedSignal.aborted) {
              const reason = mergedSignal.reason;
              reject(reason instanceof Error ? reason : new DOMException(String(reason != null ? reason : "Aborted"), "AbortError"));
              return;
            }
            mergedSignal.addEventListener("abort", () => {
              const reason = mergedSignal.reason;
              reject(reason instanceof Error ? reason : new DOMException(String(reason != null ? reason : "Aborted"), "AbortError"));
            }, { once: true, signal: cleanupController.signal });
            return Promise.resolve(handler(nuxtApp, { signal: mergedSignal })).then(resolve, reject);
          } catch (err) {
            reject(err);
          }
        }
      ).then(async (_result) => {
        if (nuxtApp._asyncDataPromises[key] !== promise) {
          return;
        }
        let result = _result;
        if (options.transform) {
          result = await options.transform(_result);
        }
        if (options.pick) {
          result = pick(result, options.pick);
        }
        nuxtApp.payload.data[key] = result;
        asyncData.data.value = result;
        asyncData.error.value = asyncDataDefaults.errorValue;
        asyncData.status.value = "success";
      }).catch((error) => {
        var _a3;
        if (nuxtApp._asyncDataPromises[key] !== promise) {
          return nuxtApp._asyncDataPromises[key];
        }
        if ((_a3 = asyncData._abortController) == null ? void 0 : _a3.signal.aborted) {
          return nuxtApp._asyncDataPromises[key];
        }
        if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
          asyncData.status.value = "idle";
          return nuxtApp._asyncDataPromises[key];
        }
        asyncData.error.value = createError(error);
        asyncData.data.value = unref(options.default());
        asyncData.status.value = "error";
      }).finally(() => {
        cleanupController.abort();
        if (nuxtApp._asyncDataPromises[key] === promise) {
          {
            asyncData.pending.value = false;
          }
          delete nuxtApp._asyncDataPromises[key];
        }
      });
      nuxtApp._asyncDataPromises[key] = promise;
      return nuxtApp._asyncDataPromises[key];
    },
    _execute: debounce((...args) => asyncData.execute(...args), 0, { leading: true }),
    _default: options.default,
    _deps: 0,
    _init: true,
    _hash: void 0,
    _off: () => {
      var _a2, _b2;
      unsubRefreshAsyncData();
      if ((_a2 = nuxtApp._asyncData[key]) == null ? void 0 : _a2._init) {
        nuxtApp._asyncData[key]._init = false;
      }
      if (nuxtApp._asyncDataPromises[key]) {
        (_b2 = asyncData._abortController) == null ? void 0 : _b2.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
        delete nuxtApp._asyncDataPromises[key];
        if (asyncData.status.value === "pending") {
          asyncData.status.value = "idle";
        }
        {
          asyncData.pending.value = false;
        }
      }
      if (!hasCustomGetCachedData) {
        nextTick(() => {
          var _a3;
          if (!((_a3 = nuxtApp._asyncData[key]) == null ? void 0 : _a3._init)) {
            clearNuxtDataByKey(nuxtApp, key);
            asyncData.execute = () => Promise.resolve();
            asyncData.data.value = asyncDataDefaults.value;
          }
        });
      }
    }
  };
  return asyncData;
}
const getDefault = () => asyncDataDefaults.value;
const getDefaultCachedData = (key, nuxtApp, ctx) => {
  if (nuxtApp.isHydrating) {
    return nuxtApp.payload.data[key];
  }
  if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") {
    return nuxtApp.static.data[key];
  }
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
  var _a, _b, _c;
  const list = signals.filter((s) => !!s);
  if (typeof timeout === "number" && timeout >= 0) {
    const timeoutSignal = (_a = AbortSignal.timeout) == null ? void 0 : _a.call(AbortSignal, timeout);
    if (timeoutSignal) {
      list.push(timeoutSignal);
    }
  }
  if (AbortSignal.any) {
    return AbortSignal.any(list);
  }
  const controller = new AbortController();
  for (const sig of list) {
    if (sig.aborted) {
      const reason = (_b = sig.reason) != null ? _b : new DOMException("Aborted", "AbortError");
      try {
        controller.abort(reason);
      } catch {
        controller.abort();
      }
      return controller.signal;
    }
  }
  const onAbort = () => {
    var _a2;
    const abortedSignal = list.find((s) => s.aborted);
    const reason = (_a2 = abortedSignal == null ? void 0 : abortedSignal.reason) != null ? _a2 : new DOMException("Aborted", "AbortError");
    try {
      controller.abort(reason);
    } catch {
      controller.abort();
    }
  };
  for (const sig of list) {
    (_c = sig.addEventListener) == null ? void 0 : _c.call(sig, "abort", onAbort, { once: true, signal: cleanupSignal });
  }
  return controller.signal;
}
function useFetch(request, arg1, arg2) {
  const [opts = {}, autoKey] = typeof arg1 === "string" ? [{}, arg1] : [arg1, arg2];
  const _request = computed(() => toValue(request));
  const key = computed(() => toValue(opts.key) || "$f" + hash([autoKey, typeof _request.value === "string" ? _request.value : "", ...generateOptionSegments(opts)]));
  if (!opts.baseURL && typeof _request.value === "string" && (_request.value[0] === "/" && _request.value[1] === "/")) {
    throw new Error('[nuxt] [useFetch] the request URL must not start with "//".');
  }
  const {
    server,
    lazy,
    default: defaultFn,
    transform,
    pick: pick2,
    watch: watchSources,
    immediate,
    getCachedData,
    deep,
    dedupe,
    timeout,
    ...fetchOptions
  } = opts;
  const _fetchOptions = reactive({
    ...fetchDefaults,
    ...fetchOptions,
    cache: typeof opts.cache === "boolean" ? void 0 : opts.cache
  });
  const _asyncDataOptions = {
    server,
    lazy,
    default: defaultFn,
    transform,
    pick: pick2,
    immediate,
    getCachedData,
    deep,
    dedupe,
    timeout,
    watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
  };
  if (!immediate) {
    let setImmediate = function() {
      _asyncDataOptions.immediate = true;
    };
    watch(key, setImmediate, { flush: "sync", once: true });
    watch([...watchSources || [], _fetchOptions], setImmediate, { flush: "sync", once: true });
  }
  const asyncData = useAsyncData(watchSources === false ? key.value : key, (_, { signal }) => {
    let _$fetch = opts.$fetch || globalThis.$fetch;
    if (!opts.$fetch) {
      const isLocalFetch = typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(opts.baseURL) || toValue(opts.baseURL)[0] === "/");
      if (isLocalFetch) {
        _$fetch = useRequestFetch();
      }
    }
    const resolvedOptions = { signal, ..._fetchOptions };
    for (const key2 of MAYBE_REF_OR_GETTER_OPTION_KEYS) {
      if (typeof resolvedOptions[key2] === "function") {
        resolvedOptions[key2] = toValue(resolvedOptions[key2]);
      }
    }
    return _$fetch(_request.value, resolvedOptions);
  }, _asyncDataOptions);
  return asyncData;
}
const MAYBE_REF_OR_GETTER_OPTION_KEYS = ["method", "baseURL", "query", "params", "body", "headers"];
function generateOptionSegments(opts) {
  var _a;
  const segments = [
    ((_a = toValue(opts.method)) == null ? void 0 : _a.toUpperCase()) || "GET",
    toValue(opts.baseURL)
  ];
  for (const _obj of [opts.query || opts.params]) {
    const obj = toValue(_obj);
    if (!obj) {
      continue;
    }
    const unwrapped = {};
    for (const [key, value] of Object.entries(obj)) {
      unwrapped[toValue(key)] = toValue(value);
    }
    segments.push(unwrapped);
  }
  if (opts.body) {
    const value = toValue(opts.body);
    if (!value) {
      segments.push(hash(value));
    } else if (value instanceof ArrayBuffer) {
      segments.push(hash(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
    } else if (value instanceof FormData) {
      const entries = [];
      for (const entry of value.entries()) {
        const [key, val] = entry;
        entries.push([key, val instanceof File ? `${val.name}:${val.size}:${val.lastModified}` : val]);
      }
      segments.push(hash(entries));
    } else if (isPlainObject(value)) {
      segments.push(hash(reactive(value)));
    } else {
      try {
        segments.push(hash(value));
      } catch {
        console.warn("[useFetch] Failed to hash body", value);
      }
    }
  }
  return segments;
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "visitors",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useHead({ title: "Visitors" });
    const { data, pending, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/stats",
      {
        server: false,
        lazy: true
      },
      "$YvvlqPaDm-"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const stats = computed(() => {
      var _a;
      return (_a = data.value) == null ? void 0 : _a.data;
    });
    const maxDay = computed(() => {
      var _a, _b;
      return Math.max(1, ...((_b = (_a = stats.value) == null ? void 0 : _a.daily) != null ? _b : []).map((d) => d.count));
    });
    const excluded = ref(false);
    const deviceIcon = {
      desktop: "\u{1F5A5}\uFE0F",
      mobile: "\u{1F4F1}",
      tablet: "\u{1F4DF}",
      bot: "\u{1F916}",
      unknown: "\u2753"
    };
    function fmt(ts) {
      if (!ts) return "\u2014";
      const d = new Date(ts);
      return isNaN(d.getTime()) ? ts : d.toLocaleString();
    }
    function fmtDay(iso) {
      const d = /* @__PURE__ */ new Date(iso + "T00:00:00");
      return isNaN(d.getTime()) ? iso : d.toLocaleDateString(void 0, { day: "2-digit", month: "short" });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="page-hero"><div class="container"><div${ssrRenderAttrs(mergeProps({ class: "kicker" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "down")))}>Analytics \xB7 live</div><h1${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 80, "down"))}>Visitors &amp; Device Access</h1><p${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 160, "up"))}> Anonymous, cookie-free visit statistics \u2014 how many people opened the site, which devices, operating systems and browsers they used, and which pages are read most. No personal data is stored. </p><div${ssrRenderAttrs(mergeProps({
        class: "hero-cta",
        style: { "margin-top": "20px" }
      }, ssrGetDirectiveProps(_ctx, _directive_reveal, 220, "up")))}><button class="btn btn-primary"${ssrIncludeBooleanAttr(unref(pending)) ? " disabled" : ""}>${ssrInterpolate(unref(pending) ? "Refreshing\u2026" : "\u21BB Refresh")}</button></div></div></section><section class="section"><div class="container">`);
      if (unref(error)) {
        _push(`<p class="an-empty">Could not load statistics: ${ssrInterpolate(unref(error).message)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(stats)) {
        _push(`<!--[--><div class="an-stats"><div${ssrRenderAttrs(mergeProps({ class: "an-stat" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><span class="an-num">${ssrInterpolate(unref(stats).totalViews.toLocaleString())}</span><span class="an-lbl">Total page views</span></div><div${ssrRenderAttrs(mergeProps({ class: "an-stat" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 60, "up")))}><span class="an-num">${ssrInterpolate(unref(stats).uniqueVisitors.toLocaleString())}</span><span class="an-lbl">Unique visitors</span></div><div${ssrRenderAttrs(mergeProps({ class: "an-stat" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120, "up")))}><span class="an-num">${ssrInterpolate(unref(stats).today.toLocaleString())}</span><span class="an-lbl">Views today</span></div><div${ssrRenderAttrs(mergeProps({ class: "an-stat" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 180, "up")))}><span class="an-num">${ssrInterpolate(unref(stats).devices.length)}</span><span class="an-lbl">Device types seen</span></div></div><div${ssrRenderAttrs(mergeProps({
          class: "an-panel an-owner",
          style: { "margin-bottom": "20px" }
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><h3>Your device \u2014 catch only other devices</h3><p class="an-empty" style="${ssrRenderStyle({ "margin-bottom": "14px" })}"> Any device can exclude itself so its own visits are never counted. This device is currently <span class="${ssrRenderClass(unref(excluded) ? "an-badge-ok" : "an-badge-warn")}">${ssrInterpolate(unref(excluded) ? "excluded \u2014 not counted" : "counted")}</span>. </p><div style="${ssrRenderStyle({ "display": "flex", "gap": "12px", "flex-wrap": "wrap" })}"><button class="${ssrRenderClass([unref(excluded) ? "btn-outline" : "btn-primary", "btn"])}"${ssrIncludeBooleanAttr(unref(excluded)) ? " disabled" : ""}> \u{1F6AB} Exclude this device </button><button class="${ssrRenderClass([unref(excluded) ? "btn-primary" : "btn-outline", "btn"])}"${ssrIncludeBooleanAttr(!unref(excluded)) ? " disabled" : ""}> \u2713 Count this device </button></div><p class="an-empty" style="${ssrRenderStyle({ "margin-top": "12px" })}"> Or open any page with <a href="?devthyops=exclude"><code class="mono">?devthyops=exclude</code></a> to opt out, and <a href="?devthyops=include"><code class="mono">?devthyops=include</code></a> to opt back in. </p></div><div class="grid grid-2"><div${ssrRenderAttrs(mergeProps({ class: "an-panel" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left")))}><h3>Devices</h3><div class="an-rows"><!--[-->`);
        ssrRenderList(unref(stats).devices, (d) => {
          _push(`<div class="an-row"><span class="an-key">${ssrInterpolate(deviceIcon[d.label] || "\u2753")} ${ssrInterpolate(d.label)}</span><span class="an-bar"><span style="${ssrRenderStyle({ width: d.pct + "%" })}"></span></span><span class="an-val">${ssrInterpolate(d.value)} \xB7 ${ssrInterpolate(d.pct)}%</span></div>`);
        });
        _push(`<!--]-->`);
        if (!unref(stats).devices.length) {
          _push(`<p class="an-empty">No visits recorded yet.</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "an-panel" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right")))}><h3>Operating systems</h3><div class="an-rows"><!--[-->`);
        ssrRenderList(unref(stats).oses, (o) => {
          _push(`<div class="an-row"><span class="an-key">${ssrInterpolate(o.label)}</span><span class="an-bar"><span style="${ssrRenderStyle({ width: o.pct + "%" })}"></span></span><span class="an-val">${ssrInterpolate(o.value)} \xB7 ${ssrInterpolate(o.pct)}%</span></div>`);
        });
        _push(`<!--]-->`);
        if (!unref(stats).oses.length) {
          _push(`<p class="an-empty">No visits recorded yet.</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "an-panel" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "left")))}><h3>Browsers</h3><div class="an-rows"><!--[-->`);
        ssrRenderList(unref(stats).browsers, (b) => {
          _push(`<div class="an-row"><span class="an-key">${ssrInterpolate(b.label)}</span><span class="an-bar"><span style="${ssrRenderStyle({ width: b.pct + "%" })}"></span></span><span class="an-val">${ssrInterpolate(b.value)} \xB7 ${ssrInterpolate(b.pct)}%</span></div>`);
        });
        _push(`<!--]-->`);
        if (!unref(stats).browsers.length) {
          _push(`<p class="an-empty">No visits recorded yet.</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "an-panel" }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "right")))}><h3>Top pages</h3><div class="an-rows"><!--[-->`);
        ssrRenderList(unref(stats).pages, (p) => {
          _push(`<div class="an-row"><span class="an-key mono">${ssrInterpolate(p.label)}</span><span class="an-bar"><span style="${ssrRenderStyle({ width: p.pct + "%" })}"></span></span><span class="an-val">${ssrInterpolate(p.value)}</span></div>`);
        });
        _push(`<!--]-->`);
        if (!unref(stats).pages.length) {
          _push(`<p class="an-empty">No page views yet.</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div><div${ssrRenderAttrs(mergeProps({
          class: "an-panel",
          style: { "margin-top": "20px" }
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><h3>Last 14 days</h3><div class="an-days"><!--[-->`);
        ssrRenderList(unref(stats).daily, (d) => {
          _push(`<div class="an-day"${ssrRenderAttr("title", `${d.date} \u2014 ${d.count} views`)}><div class="an-day-bar" style="${ssrRenderStyle({ height: d.count / unref(maxDay) * 100 + "%" })}"></div><span class="an-day-lbl">${ssrInterpolate(fmtDay(d.date))}</span></div>`);
        });
        _push(`<!--]--></div></div><div${ssrRenderAttrs(mergeProps({
          class: "an-panel",
          style: { "margin-top": "20px" }
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, void 0, "up")))}><h3>Recent visits</h3><div style="${ssrRenderStyle({ "overflow-x": "auto" })}"><table class="an-table"><thead><tr><th>Time</th><th>Page</th><th>Device</th><th>OS</th><th>Browser</th><th>Ref</th><th>Visitor</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(unref(stats).recent, (r, i) => {
          _push(`<tr><td class="mono">${ssrInterpolate(fmt(r.time))}</td><td class="mono">${ssrInterpolate(r.path)}</td><td>${ssrInterpolate(deviceIcon[r.device] || "")} ${ssrInterpolate(r.device)}</td><td>${ssrInterpolate(r.os)}</td><td>${ssrInterpolate(r.browser)}</td><td>${ssrInterpolate(r.ref)}</td><td class="mono">${ssrInterpolate(r.visitor)}</td></tr>`);
        });
        _push(`<!--]-->`);
        if (!unref(stats).recent.length) {
          _push(`<tr><td colspan="7" class="an-empty">No visits recorded yet \u2014 open any page of the site and it appears here.</td></tr>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</tbody></table></div></div><p class="an-empty" style="${ssrRenderStyle({ "margin-top": "18px" })}"> Counting since ${ssrInterpolate(fmt(unref(stats).startedAt))} \xB7 last updated ${ssrInterpolate(fmt(unref(stats).updatedAt))} \xB7 bots are filtered out. </p><!--]-->`);
      } else if (unref(pending)) {
        _push(`<p class="an-empty">Loading statistics\u2026</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/visitors.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=visitors-CWCLmna6.mjs.map
