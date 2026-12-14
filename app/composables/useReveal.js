import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Scroll effects, opted into with data attributes (design-system.md §6).
// Markup is complete without them, so reduced motion simply skips the setup.
//   data-reveal  rises 24px and fades in, 80ms apart
//   data-wipe    image uncovered left to right
//   data-drape   frame whose image pans slowly (640px and up)
//   data-words   words light up as the page scrolls
//   data-arch    section opens from an arch to full width
//   data-marquee row that slides sideways with the scroll
//   data-hero    hero that narrows as it leaves (640px and up)
//   data-pin     pinned steps, one lit at a time (1024px and up)
export function useReveal(root) {
  let media
  let left = false
  onMounted(async () => {
    // The layout creates the smooth scroller in its own onMounted, which must come first.
    await nextTick()
    if (left || !root.value) return
    gsap.registerPlugin(ScrollTrigger)
    media = gsap.matchMedia(root.value)
    const all = (selector) => gsap.utils.toArray(root.value.querySelectorAll(selector))

    media.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 640px)', desk: '(min-width: 1024px) and (min-height: 700px)' }, ({ conditions }) => {
      if (!conditions.motion) return
      const scrub = (trigger, start = 'top bottom', end = 'bottom top') => ({ trigger, start, end, scrub: true })

      // Pinning comes first: it adds height that the triggers below it must measure.
      if (conditions.desk) {
        for (const section of all('[data-pin]')) {
          const steps = section.querySelectorAll('[data-step]')
          const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: `+=${steps.length * 60}%`, pin: true, scrub: true } })
          steps.forEach((step, i) => {
            if (i) timeline.fromTo(step, { opacity: 0.2 }, { opacity: 1 }, i - 0.5)
            if (i < steps.length - 1) timeline.to(step, { opacity: 0.2 }, i + 0.5)
          })
        }
      }

      const reveals = all('[data-reveal]')
      if (reveals.length) {
        gsap.set(reveals, { y: 24, opacity: 0 })
        ScrollTrigger.batch(reveals, { start: 'top 90%', once: true, onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.08 }) })
      }
      for (const el of all('[data-wipe]')) {
        gsap.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      }
      for (const el of all('[data-words]')) {
        gsap.fromTo(el.children, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: scrub(el, 'top 85%', 'bottom 45%') })
      }
      for (const el of all('[data-arch]')) {
        gsap.fromTo(el, { clipPath: 'inset(0% 18% 0% 18% round 32vw 32vw 0vw 0vw)' }, { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', ease: 'none', scrollTrigger: scrub(el, 'top bottom', 'top 10%') })
      }
      for (const el of all('[data-marquee]')) {
        gsap.fromTo(el, { xPercent: 0 }, { xPercent: -33, ease: 'none', scrollTrigger: scrub(el) })
      }

      if (!conditions.wide) return
      for (const frame of all('[data-drape]')) {
        gsap.fromTo(frame.querySelector('img'), { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: scrub(frame) })
      }
      for (const hero of all('[data-hero]')) {
        gsap.fromTo(hero, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 4% 0% 4% round 24px)', ease: 'none', scrollTrigger: scrub(hero, () => `top ${hero.offsetTop}px`) })
      }
    })
  })
  onUnmounted(() => {
    left = true
    media?.revert()
  })
}
