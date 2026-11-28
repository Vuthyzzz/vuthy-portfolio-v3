// ============================================================================
// plugins/scroll-effects.ts
// Dependency-free scroll & pointer effects (no animation library needed):
//
//   v-reveal                 → entrance animation when the element scrolls in
//       v-reveal:up | down | left | right | zoom | blur | flip | tilt
//       v-reveal:up="120"    → optional stagger delay in milliseconds
//   v-tilt3d                 → interactive 3D tilt + glare that follows the
//                              pointer (disabled on touch devices)
//   .scroll-progress         → thin reading-progress bar pinned to the viewport
//
// Efficiency notes:
//  * entrance animation is driven by IntersectionObserver — no per-element
//    scroll handlers, and each element is unobserved after it reveals once;
//  * only compositor-friendly properties animate (opacity / translate / scale /
//    transform / filter), so there is no layout thrashing;
//  * the pointer tilt writes CSS custom properties and reads no layout beyond
//    one getBoundingClientRect() per pointer move;
//  * everything is skipped for `prefers-reduced-motion` and the CSS is inert
//    without JavaScript (content stays readable).
// ============================================================================

import type { DirectiveBinding } from 'vue'

const IS_SERVER = import.meta.server

const REVEAL_VARIANTS = new Set(['up', 'down', 'left', 'right', 'zoom', 'blur', 'flip', 'tilt'])

const TILT = {
  maxRotateX: 12, // degrees
  maxRotateY: 14, // degrees
  lift: 18 // px of translateZ while hovering
}

type TiltElement = HTMLElement & { __tilt3dCleanup?: () => void }

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isTouchPointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

/** Enabled only on the client, when IntersectionObserver exists and no reduced-motion preference is set. */
const effectsEnabled =
  !IS_SERVER && typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion()

let io: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          io?.unobserve(entry.target)
        }
      },
      // Fire as soon as the element edge is ~40px inside the viewport.
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    )
  }
  return io
}

function delayFrom(value: DirectiveBinding['value']): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (value && typeof value === 'object' && typeof (value as { delay?: unknown }).delay === 'number') {
    return (value as { delay: number }).delay
  }
  return 0
}

function revealClasses(binding: DirectiveBinding): string[] {
  const variant = typeof binding.arg === 'string' && REVEAL_VARIANTS.has(binding.arg) ? binding.arg : 'up'
  return ['reveal', `reveal-${variant}`]
}

function initScrollProgress() {
  if (document.querySelector('.scroll-progress')) return

  const bar = document.createElement('div')
  bar.className = 'scroll-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.documentElement.appendChild(bar)

  let queued = false
  const update = () => {
    queued = false
    const max = document.documentElement.scrollHeight - window.innerHeight
    const scrolled = window.scrollY || document.documentElement.scrollTop || 0
    const progress = max > 0 ? Math.min(1, Math.max(0, scrolled / max)) : 0
    bar.style.width = `${(progress * 100).toFixed(2)}%`
  }
  const requestUpdate = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }

  window.addEventListener('scroll', requestUpdate, { passive: true })
  window.addEventListener('resize', requestUpdate, { passive: true })
  update()
}

function initTilt(el: TiltElement) {
  const write = (rx: number, ry: number, rz: number, x: number, y: number) => {
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    el.style.setProperty('--rz', `${rz.toFixed(2)}px`)
    el.style.setProperty('--mx', `${x.toFixed(1)}%`)
    el.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  const onMove = (event: PointerEvent) => {
    const rect = el.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.classList.add('tilt3d-hover')
    write((0.5 - y) * TILT.maxRotateX, (x - 0.5) * TILT.maxRotateY, TILT.lift, x * 100, y * 100)
  }

  const onLeave = () => {
    el.classList.remove('tilt3d-hover')
    write(0, 0, 0, 50, 50)
  }

  el.classList.add('tilt3d')
  el.addEventListener('pointerenter', onMove, { passive: true })
  el.addEventListener('pointermove', onMove, { passive: true })
  el.addEventListener('pointerleave', onLeave, { passive: true })

  el.__tilt3dCleanup = () => {
    el.removeEventListener('pointerenter', onMove)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerleave', onLeave)
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  // Gate every hidden-until-revealed style behind this class, so the page can
  // never be left blank when JavaScript is unavailable.
  if (effectsEnabled) {
    document.documentElement.classList.add('js-anim')
    initScrollProgress()
  }

  nuxtApp.vueApp.directive('reveal', {
    // Keep the initial (hidden) state in the server-rendered markup so the
    // animation starts as soon as JavaScript boots — no flash of content.
    getSSRProps(binding: DirectiveBinding) {
      const delay = delayFrom(binding.value)
      return {
        class: revealClasses(binding),
        style: delay > 0 ? { transitionDelay: `${delay}ms` } : undefined
      }
    },
    beforeMount(el: HTMLElement, binding: DirectiveBinding) {
      if (!effectsEnabled) return
      el.classList.add(...revealClasses(binding))
      const delay = delayFrom(binding.value)
      if (delay > 0) el.style.transitionDelay = `${delay}ms`
      getObserver().observe(el)
    },
    unmounted(el: HTMLElement) {
      io?.unobserve(el)
    }
  })

  nuxtApp.vueApp.directive('tilt3d', {
    mounted(el: TiltElement) {
      if (!effectsEnabled || isTouchPointer()) return
      initTilt(el)
    },
    unmounted(el: TiltElement) {
      el.__tilt3dCleanup?.()
    }
  })
})
